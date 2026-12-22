import { CAFE, WATCH_REELS, MUST_TRY, MENU_SPREADS } from './src-data.js';

const PAGES = ['home', 'about', 'menu', 'book', 'contact'];
let currentPage = 'home';
let bookOpen = false;
let currentSpread = 0;
let cart = [];

try {
  const saved = localStorage.getItem('shree_ram_cafe_cart_v1');
  if (saved) cart = JSON.parse(saved);
} catch {}

// Build flat item lookup map for instant Add-to-Order anywhere on the site
const ALL_ITEMS = new Map();
MUST_TRY.forEach((m) => ALL_ITEMS.set(m.id, { id: m.id, name: m.name, price: m.price }));
MENU_SPREADS.forEach((sp) => {
  ALL_ITEMS.set(sp.left.itemId, { id: sp.left.itemId, name: sp.left.title, price: sp.left.price });
  sp.right.items.forEach((it) => ALL_ITEMS.set(it.id, it));
});

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

let toastTimer = null;
function showToast(msg) {
  const t = $('#toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
}

// ==================== ROUTING ====================
function navigateTo(page, pushHash = true) {
  if (!PAGES.includes(page)) page = 'home';
  currentPage = page;

  $$('.page-view').forEach((v) => v.classList.toggle('active', v.dataset.page === page));
  $$('[data-nav]').forEach((b) => b.classList.toggle('active', b.dataset.nav === page));
  $('#mobileDrawer')?.classList.remove('open');

  if (pushHash && location.hash !== '#' + page) {
    history.replaceState(null, '', '#' + page);
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (page === 'home') {
    requestAnimationFrame(updateFloatingDosa);
  }
}

// ==================== SCROLL-CHOREOGRAPHED FLOATING DOSA ====================
function updateFloatingDosa() {
  if (currentPage !== 'home' || window.innerWidth <= 820) return;
  const stage = $('#homeHeroStage');
  const dosa = $('#floatingDosa');
  const a1 = $('#heroDosaAnchor');
  const a2 = $('#storyDosaAnchor');
  if (!stage || !dosa || !a1 || !a2) return;

  const sRect = stage.getBoundingClientRect();
  const r1 = a1.getBoundingClientRect();
  const r2 = a2.getBoundingClientRect();

  // Anchor coordinates relative to stage
  const dW = dosa.offsetWidth || 460;
  const dH = dosa.offsetHeight || 390;

  const startX = (r1.left - sRect.left) + (r1.width - dW) / 2;
  const startY = (r1.top - sRect.top) + (r1.height - dH) / 2;
  const endX = (r2.left - sRect.left) + (r2.width - dW) / 2;
  const endY = (r2.top - sRect.top) + (r2.height - dH) / 2;

  // Compute smooth scroll progress between hero top and story section center
  const heroScrollSpan = Math.max(360, endY - startY);
  const raw = Math.max(0, Math.min(1, window.scrollY / heroScrollSpan));
  // Smoothstep easing for buttery editorial motion
  const t = raw * raw * (3 - 2 * raw);

  const curX = startX + (endX - startX) * t;
  const curY = startY + (endY - startY) * t;
  const rot = -6 * Math.sin(t * Math.PI) + t * 8;
  const scale = 1.02 - 0.06 * Math.sin(t * Math.PI);

  dosa.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
}

// ==================== RENDER DYNAMIC SECTIONS ====================
function renderHomeSections() {
  const watchGrid = $('#watchGrid');
  if (watchGrid) {
    watchGrid.innerHTML = WATCH_REELS.map((r) => `
      <article class="reel-card" data-reel-id="${r.id}" tabindex="0" role="button" aria-label="Watch ${r.title}">
        <img src="${r.image}" alt="${r.title}" loading="lazy" />
        <div class="reel-overlay">
          <div class="reel-top">
            <span class="reel-pill">${r.tag}</span>
            <span class="reel-play-icon">&#9654;</span>
          </div>
          <div class="reel-caption">
            <h3>${r.title}</h3>
            <span>${CAFE.handle}</span>
          </div>
        </div>
      </article>
    `).join('');
  }

  const mustGrid = $('#mustTryGrid');
  if (mustGrid) {
    mustGrid.innerHTML = MUST_TRY.map((d) => `
      <article class="dish-card">
        <img class="dish-plate" src="${d.image}" alt="${d.name}" loading="lazy" />
        <div class="dish-price">&#8377; ${d.price}</div>
        <h3 class="dish-name">${d.name}</h3>
        <div class="dish-tag">${d.tag}</div>
        <p class="dish-desc">${d.desc}</p>
        <button class="btn-outline-gold" data-add-item="${d.id}">Add to Order</button>
      </article>
    `).join('');
  }
}

// ==================== INTERACTIVE 3D MENU BOOK ====================
function renderMenuBook(animateFlip = false) {
  const stage = $('#menuStage');
  const book = $('#book3d');
  const leftEl = $('#bookPageLeft');
  const rightEl = $('#bookPageRight');
  const dotsEl = $('#bookPagination');
  const prevBtn = $('#bookPrev');
  const nextBtn = $('#bookNext');

  if (!stage || !book || !leftEl || !rightEl) return;
  stage.classList.toggle('book-open', bookOpen);
  book.classList.toggle('is-open', bookOpen);

  const sp = MENU_SPREADS[currentSpread];

  leftEl.innerHTML = `
    <div class="page-left-content">
      <div>
        <span class="eyebrow">${sp.left.badge}</span>
        <h3 class="page-dish-title">${sp.left.title}</h3>
        <p class="page-dish-sub">${sp.left.subtitle}</p>
      </div>
      <img class="page-dish-img" src="${sp.left.image}" alt="${sp.left.title}" />
      <button class="page-price-cta" data-add-item="${sp.left.itemId}">
        <span>&#8377; ${sp.left.price}</span>
        <span>+ ADD TO ORDER</span>
      </button>
    </div>
  `;

  rightEl.innerHTML = `
    <div class="page-right-content">
      <h3 class="page-cat-heading">${sp.right.heading}</h3>
      <p class="page-cat-note">${sp.right.note}</p>
      <div class="menu-list">
        ${sp.right.items.map((it) => `
          <div class="menu-row">
            <span class="menu-item-name">${it.name}</span>
            <div class="menu-item-right">
              <span class="menu-price-tag">&#8377;${it.price}</span>
              <button class="menu-add-mini" data-add-item="${it.id}" title="Add ${it.name}">+</button>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="page-right-thumb">
        <img src="${sp.right.image}" alt="${sp.right.heading}" />
      </div>
    </div>
  `;

  if (animateFlip) {
    leftEl.classList.remove('flip-anim');
    rightEl.classList.remove('flip-anim');
    void leftEl.offsetWidth;
    leftEl.classList.add('flip-anim');
    rightEl.classList.add('flip-anim');
  }

  if (prevBtn) prevBtn.disabled = !bookOpen;
  if (nextBtn) nextBtn.disabled = bookOpen && currentSpread >= MENU_SPREADS.length - 1;

  if (dotsEl) {
    const coverBtn = `<button class="page-dot ${!bookOpen ? 'active' : ''}" data-spread="-1">Cover</button>`;
    const spreadBtns = MENU_SPREADS.map((s, i) => `
      <button class="page-dot ${bookOpen && currentSpread === i ? 'active' : ''}" data-spread="${i}">${s.right.heading}</button>
    `).join('');
    dotsEl.innerHTML = coverBtn + spreadBtns;
  }
}

function flipNext() {
  if (!bookOpen) {
    bookOpen = true;
    currentSpread = 0;
    renderMenuBook(true);
  } else if (currentSpread < MENU_SPREADS.length - 1) {
    currentSpread++;
    renderMenuBook(true);
  }
}

function flipPrev() {
  if (!bookOpen) return;
  if (currentSpread === 0) {
    bookOpen = false;
    renderMenuBook(false);
  } else {
    currentSpread--;
    renderMenuBook(true);
  }
}

// ==================== ORDER CART ====================
function persistCart() {
  try {
    localStorage.setItem('shree_ram_cafe_cart_v1', JSON.stringify(cart));
  } catch {}
}

function addToCart(itemId) {
  const item = ALL_ITEMS.get(itemId);
  if (!item) return;
  const existing = cart.find((c) => c.id === itemId);
  if (existing) existing.qty += 1;
  else cart.push({ ...item, qty: 1 });
  persistCart();
  renderCart();
  showToast(`Added ${item.name} (₹${item.price}) to order`);
}

function changeQty(itemId, delta) {
  const idx = cart.findIndex((c) => c.id === itemId);
  if (idx < 0) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  persistCart();
  renderCart();
}

function renderCart() {
  const count = cart.reduce((acc, c) => acc + c.qty, 0);
  const total = cart.reduce((acc, c) => acc + c.qty * c.price, 0);
  const badge = $('#cartCount');
  if (badge) badge.textContent = String(count);

  const list = $('#cartItems');
  const totalEl = $('#cartTotal');
  if (totalEl) totalEl.textContent = `₹${total}`;
  if (!list) return;

  if (cart.length === 0) {
    list.innerHTML = `<p style="color:var(--muted);font-size:14px;text-align:center;padding:34px 10px;">Your Shree Ram Cafe order bag is empty. Pick a crispy Ghee Masala Dosa or Filter Coffee from Must Try or The Menu!</p>`;
    return;
  }

  list.innerHTML = cart.map((c) => `
    <div class="cart-row">
      <div>
        <div style="font-weight:700;font-size:14px;">${c.name}</div>
        <div style="font-size:12px;color:var(--gold);">₹${c.price} × ${c.qty} = ₹${c.price * c.qty}</div>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" data-qty-id="${c.id}" data-qty-delta="-1">-</button>
        <span style="font-weight:800;min-width:18px;text-align:center;">${c.qty}</span>
        <button class="qty-btn" data-qty-id="${c.id}" data-qty-delta="1">+</button>
      </div>
    </div>
  `).join('');
}

function openCart(open) {
  $('#cartDrawer')?.classList.toggle('open', open);
  $('#drawerBackdrop')?.classList.toggle('open', open);
}

// ==================== REEL PREVIEW MODAL ====================
function openReelModal(reelId) {
  const r = WATCH_REELS.find((x) => x.id === reelId);
  if (!r) return;
  $('#reelModalImg').src = r.image;
  $('#reelModalTag').textContent = r.tag;
  $('#reelModalTitle').textContent = r.title;
  $('#reelModalDesc').textContent = r.caption;
  $('#reelModalLink').href = r.url;
  $('#reelModal').classList.add('open');
}

function closeReelModal() {
  $('#reelModal')?.classList.remove('open');
}

// ==================== EVENT WIRING ====================
function bindEvents() {
  document.addEventListener('click', (e) => {
    const navBtn = e.target.closest('[data-nav]');
    if (navBtn) {
      e.preventDefault();
      navigateTo(navBtn.dataset.nav);
      return;
    }

    const addBtn = e.target.closest('[data-add-item]');
    if (addBtn) {
      e.stopPropagation();
      addToCart(addBtn.dataset.addItem);
      return;
    }

    const qtyBtn = e.target.closest('[data-qty-id]');
    if (qtyBtn) {
      changeQty(qtyBtn.dataset.qtyId, Number(qtyBtn.dataset.qtyDelta));
      return;
    }

    const spreadBtn = e.target.closest('[data-spread]');
    if (spreadBtn) {
      const idx = Number(spreadBtn.dataset.spread);
      if (idx < 0) {
        bookOpen = false;
        renderMenuBook(false);
      } else {
        bookOpen = true;
        currentSpread = idx;
        renderMenuBook(true);
      }
      return;
    }

    const reelCard = e.target.closest('[data-reel-id]');
    if (reelCard) {
      openReelModal(reelCard.dataset.reelId);
    }
  });

  $('#mobileMenuBtn')?.addEventListener('click', () => {
    $('#mobileDrawer')?.classList.toggle('open');
  });

  $('#openCartBtn')?.addEventListener('click', () => openCart(true));
  $('#closeCartBtn')?.addEventListener('click', () => openCart(false));
  $('#drawerBackdrop')?.addEventListener('click', () => openCart(false));

  $('#placeOrderBtn')?.addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('Add a dish first to place an order!');
      return;
    }
    const orderCode = 'SRC-' + Math.floor(1000 + Math.random() * 9000);
    const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
    cart = [];
    persistCart();
    renderCart();
    openCart(false);
    showToast(`Order ${orderCode} confirmed (₹${total})! Ready fresh at Vijayanagar counter.`);
  });

  $('#bookCover')?.addEventListener('click', () => {
    bookOpen = true;
    currentSpread = 0;
    renderMenuBook(true);
  });
  $('#openBookCta')?.addEventListener('click', () => {
    bookOpen = true;
    currentSpread = 0;
    renderMenuBook(true);
  });
  $('#bookNext')?.addEventListener('click', flipNext);
  $('#bookPrev')?.addEventListener('click', flipPrev);

  $('#closeReelModal')?.addEventListener('click', closeReelModal);
  $('#reelModal')?.addEventListener('click', (e) => {
    if (e.target === $('#reelModal')) closeReelModal();
  });

  // Table Booking Form
  $('#bookForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#bkName').value.trim();
    const phone = $('#bkPhone').value.trim();
    const date = $('#bkDate').value;
    const time = $('#bkTime').value;
    const guests = $('#bkGuests').value;
    const ref = 'TBL-' + Math.floor(1000 + Math.random() * 9000);
    const box = $('#bookingSuccess');
    if (box) {
      box.hidden = false;
      box.innerHTML = `
        <strong>Reservation Confirmed (${ref}) · ಜೈ ಶ್ರೀ ರಾಮ್!</strong><br/>
        We look forward to welcoming <strong>${name}</strong> (${guests}) on <strong>${date}</strong> at <strong>${time}</strong>.<br/>
        Location: ${CAFE.addressLine1}, ${CAFE.addressLine2}. Contact noted: ${phone}.
      `;
    }
    showToast(`Table reserved (${ref}) at Shree Ram Cafe!`);
    e.target.reset();
  });

  // Contact Message Form
  $('#contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#ctName').value.trim();
    const box = $('#contactSuccess');
    if (box) {
      box.hidden = false;
      box.innerHTML = `<strong>Thank you, ${name}!</strong> Your message has been received by the Shree Ram Cafe team in Vijayanagar. We reply swiftly during cafe hours (6:30 AM – 10:30 PM).`;
    }
    showToast('Message sent to Shree Ram Cafe!');
    e.target.reset();
  });

  // Footer Newsletter
  $('#newsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = $('#newsletterEmail');
    if (inp) inp.value = '';
    showToast('Subscribed to Shree Ram Cafe morning combo alerts!');
  });

  window.addEventListener('scroll', () => requestAnimationFrame(updateFloatingDosa), { passive: true });
  window.addEventListener('resize', () => requestAnimationFrame(updateFloatingDosa));
  window.addEventListener('hashchange', () => {
    const h = (location.hash || '#home').replace('#', '');
    navigateTo(h, false);
  });
}

function init() {
  renderHomeSections();
  renderMenuBook(false);
  renderCart();
  bindEvents();

  // Set default booking date to today
  const dateInp = $('#bkDate');
  if (dateInp) {
    const now = new Date();
    dateInp.value = now.toISOString().split('T')[0];
  }

  const initial = (location.hash || '#home').replace('#', '');
  navigateTo(PAGES.includes(initial) ? initial : 'home', false);
  requestAnimationFrame(updateFloatingDosa);
}

init();
