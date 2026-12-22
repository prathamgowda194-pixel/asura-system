import {
  CAFE,
  HERO_CLASSICS,
  DECK_ITEMS,
  OCCASIONS,
  FEAST_TIERS,
  GALLERY_RIBBON,
  MENU_BOOK_SPREADS
} from './tiffin-data.js';

// ==================== STATE ====================
const state = {
  heroIdx: 0,
  deckCat: 'All Dishes',
  flavourIdx: 0,
  guestCount: 16,
  bookIdx: -1, // -1 = closed cocoa/saffron hardcover; 0..3 = open 2-page spreads
  spotItemIdx: 0, // Active dish spotlighted large on Left Page of open 3D Menu Book!
  orderMode: 'Dine-In',
  cart: loadCart()
};

const BLOB_SHAPES = [
  '0 58% 52% 0 / 0 46% 54% 0',
  '0 48% 60% 0 / 0 56% 44% 0',
  '0 62% 46% 0 / 0 42% 58% 0',
  '0 52% 58% 0 / 0 52% 48% 0',
  '0 60% 50% 0 / 0 44% 56% 0',
  '0 46% 56% 0 / 0 58% 42% 0'
];

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem('shree_ram_tiffin_cart_v1') || '[]');
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem('shree_ram_tiffin_cart_v1', JSON.stringify(state.cart));
  } catch {}
}

// ==================== LENIS + GSAP SCROLL CHOREOGRAPHY ====================
function initSmoothMotion() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && typeof window.Lenis === 'function') {
    const lenis = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    lenis.on('scroll', () => {
      if (window.ScrollTrigger) window.ScrollTrigger.update();
    });
    if (window.gsap) {
      window.gsap.ticker.add((t) => lenis.raf(t * 1000));
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }

  if (window.gsap && window.ScrollTrigger && !reduced) {
    window.gsap.registerPlugin(window.ScrollTrigger);

    // Act 2: Scroll-rotating Idli Plate inside Saffron-Orange Circle
    window.gsap.to('#storySpinPlate', {
      rotation: 95,
      ease: 'none',
      scrollTrigger: {
        trigger: '#about',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.7
      }
    });

    // Act 3: 3D Fanning Card Deck entrance (matches Zawadi f_013 -> f_016!)
    animateDeckFan();
  }
}

function animateDeckFan() {
  if (!window.gsap || !window.ScrollTrigger) return;
  const cards = document.querySelectorAll('#deckGrid .deck-card');
  if (!cards.length) return;
  window.gsap.fromTo(
    cards,
    {
      y: 52,
      scale: 0.88,
      rotateZ: (i) => (i % 4 - 1.5) * -5,
      opacity: 0
    },
    {
      y: 0,
      scale: 1,
      rotateZ: 0,
      opacity: 1,
      duration: 0.72,
      stagger: 0.07,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: '#deckGrid',
        start: 'top 86%',
        once: true
      }
    }
  );
}

// ==================== ACT 1: COLOR-MORPHING ORGANIC-BLOB HERO ====================
function renderHeroSwatches() {
  const wrap = document.getElementById('heroSwatches');
  if (!wrap) return;
  wrap.innerHTML = HERO_CLASSICS.map((c, idx) => `
    <button
      class="swatch-btn ${idx === state.heroIdx ? 'active' : ''}"
      data-hero-idx="${idx}"
      aria-label="Showcase ${c.shortName}"
      title="${c.shortName}"
    >
      <img src="${c.image}" alt="${c.shortName}" />
    </button>
  `).join('');

  wrap.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-hero-idx]');
    if (!btn) return;
    setHeroTheme(Number(btn.dataset.heroIdx), true);
  });
}

function setHeroTheme(idx, animate = true) {
  state.heroIdx = idx;
  const item = HERO_CLASSICS[idx];
  const root = document.documentElement;
  root.style.setProperty('--accent', item.blobColor);
  root.style.setProperty('--accent-light', item.lightBlob);

  const blobL = document.getElementById('heroBlobLeft');
  const heroStage = document.getElementById('hero');
  if (blobL) blobL.style.borderRadius = BLOB_SHAPES[idx % BLOB_SHAPES.length];
  if (heroStage) heroStage.style.background = item.pageTint;

  document.getElementById('heroEyebrow').textContent = item.eyebrow;
  document.getElementById('heroPrefix').textContent = item.line1Prefix;
  document.getElementById('heroSuffix').textContent = item.line1Suffix;
  document.getElementById('heroMiniO').src = item.image;
  document.getElementById('heroLine2').textContent = item.line2;
  document.getElementById('heroDesc').textContent = item.desc;
  document.getElementById('heroPrice').textContent = `₹${item.price}`;
  document.getElementById('heroUnit').textContent = `/ ${item.unit}`;
  document.getElementById('heroCounter').textContent = `0${idx + 1} / 0${HERO_CLASSICS.length}`;

  const plate = document.getElementById('heroPlateImg');
  if (animate && plate) {
    plate.classList.add('swapping');
    setTimeout(() => {
      plate.src = item.image;
      plate.alt = item.shortName;
      plate.classList.remove('swapping');
    }, 240);
  } else if (plate) {
    plate.src = item.image;
    plate.alt = item.shortName;
  }

  document.querySelectorAll('#heroSwatches .swatch-btn').forEach((b) => {
    b.classList.toggle('active', Number(b.dataset.heroIdx) === idx);
  });
}

// ==================== ACT 3: COCOA-BROWN 3D FANNING MENU DECK + SPICE BURST ====================
function spawnSpiceBurst(x, y, colors) {
  const layer = document.getElementById('burstLayer');
  if (!layer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const palette = colors && colors.length ? colors : ['#E28D0B', '#F5C518', '#DF0F46', '#7BB31A'];
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('span');
    p.className = 'spice-particle';
    const size = 6 + Math.random() * 7;
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    p.style.background = palette[i % palette.length];
    p.style.borderRadius = i % 3 === 0 ? '2px' : '50%';
    layer.appendChild(p);

    const angle = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.4;
    const dist = 48 + Math.random() * 74;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist - 18;
    const dur = 520 + Math.random() * 240;

    p.animate(
      [
        { transform: 'translate(0, 0) scale(1) rotate(0deg)', opacity: 1 },
        { transform: `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(0.3) rotate(${(Math.random() * 260).toFixed(0)}deg)`, opacity: 0 }
      ],
      { duration: dur, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
    ).onfinish = () => p.remove();
  }
}

function renderDeck() {
  const filtersEl = document.getElementById('deckFilters');
  const gridEl = document.getElementById('deckGrid');
  if (!filtersEl || !gridEl) return;

  const cats = ['All Dishes', 'Dosa & Idli', 'Combos & Rice', 'Snacks & Kaapi'];
  filtersEl.innerHTML = cats.map((c) => `
    <button class="deck-filter-btn ${state.deckCat === c ? 'active' : ''}" data-deck-cat="${c}">${c}</button>
  `).join('');

  const items = state.deckCat === 'All Dishes'
    ? DECK_ITEMS
    : DECK_ITEMS.filter((it) => it.cat === state.deckCat);

  gridEl.innerHTML = items.map((it) => `
    <article class="deck-card" style="background:${it.tint};">
      <span class="dc-badge" style="background:${it.badgeColor};">${it.badge}</span>
      <div class="dc-plate-box">
        <img src="${it.image}" alt="${it.name}" loading="lazy" />
      </div>
      <h3 class="dc-name">${it.name}</h3>
      <p class="dc-desc">${it.desc}</p>
      <div class="dc-foot">
        <span class="dc-price">₹${it.price}</span>
        <button
          class="dc-plus-btn"
          style="background:${it.badgeColor};"
          data-add-id="${it.id}"
          data-add-name="${it.name}"
          data-add-price="${it.price}"
          data-burst='${JSON.stringify(it.burstColors)}'
          aria-label="Add ${it.name} to cart"
        >+</button>
      </div>
    </article>
  `).join('');
}

// ==================== ACT 4: HORIZONTAL OCCASIONS STRIP ====================
function renderOccasions() {
  const rail = document.getElementById('occasionsRail');
  if (!rail) return;
  rail.innerHTML = OCCASIONS.map((oc) => `
    <article class="occ-card">
      <img src="${oc.image}" alt="${oc.title}" loading="lazy" />
      <div class="occ-overlay">
        <span class="occ-mini-pill">
          <img src="${oc.pillImg}" alt="" />
          ${oc.pill}
        </span>
        <h3>${oc.title}</h3>
        <p>${oc.desc}</p>
      </div>
    </article>
  `).join('');

  document.getElementById('occPrev')?.addEventListener('click', () => {
    rail.scrollBy({ left: -320, behavior: 'smooth' });
  });
  document.getElementById('occNext')?.addEventListener('click', () => {
    rail.scrollBy({ left: 320, behavior: 'smooth' });
  });
}

// ==================== ACT 5: COLOR-MORPHING INGREDIENT EXPLORER ====================
function renderFlavourTabs() {
  const wrap = document.getElementById('flavourTabs');
  if (!wrap) return;
  wrap.innerHTML = HERO_CLASSICS.map((c, idx) => `
    <button
      class="flavour-tab-btn ${idx === state.flavourIdx ? 'active' : ''}"
      data-flavour-idx="${idx}"
      style="${idx === state.flavourIdx ? `background:${c.btnColor};` : ''}"
    >
      <img src="${c.image}" alt="" />
      <span>${c.shortName}</span>
    </button>
  `).join('');
}

function setFlavourExplorer(idx, animate = true) {
  state.flavourIdx = idx;
  const c = HERO_CLASSICS[idx];
  const sec = document.getElementById('flavours');
  if (sec) sec.style.background = c.pageTint;

  renderFlavourTabs();

  const img = document.getElementById('flavourImg');
  if (animate && img) {
    img.classList.add('spin');
    setTimeout(() => {
      img.src = c.image;
      img.alt = c.shortName;
      img.classList.remove('spin');
    }, 180);
  } else if (img) {
    img.src = c.image;
    img.alt = c.shortName;
  }

  const kn = document.getElementById('flavourKn');
  kn.textContent = c.kannada;
  kn.style.color = c.btnColor;

  document.getElementById('flavourName').textContent = c.shortName;
  document.getElementById('flavourDesc').textContent = c.desc;
  document.getElementById('fbBase').textContent = c.specs.base;
  document.getElementById('fbCraft').textContent = c.specs.craft;
  document.getElementById('fbSides').textContent = c.specs.sides;
  document.getElementById('fbSourced').textContent = c.specs.sourced;

  const priceEl = document.getElementById('flavourPrice');
  priceEl.textContent = `${c.unit} · ₹${c.price}`;
  priceEl.style.color = c.btnColor;

  const addBtn = document.getElementById('flavourAddBtn');
  addBtn.style.background = c.btnColor;
}

// ==================== ACT 6: INTERACTIVE GUEST-COUNT FEAST SLIDER ====================
function renderFeastPlanner() {
  const grid = document.getElementById('feastGrid');
  if (!grid) return;

  const activeTier = FEAST_TIERS.find((t) => state.guestCount >= t.min && state.guestCount <= t.max) || FEAST_TIERS[FEAST_TIERS.length - 1];
  document.getElementById('guestCountBadge').textContent = String(state.guestCount);
  document.getElementById('guestHintText').textContent = `Recommended: ${activeTier.title} (${activeTier.serves})`;

  grid.innerHTML = FEAST_TIERS.map((t) => `
    <article class="feast-card ${t.id === activeTier.id ? 'our-pick' : ''}" data-tier-id="${t.id}">
      <span class="feast-pick-badge">OUR PICK</span>
      <img src="${t.image}" alt="${t.title}" loading="lazy" />
      <h3>${t.title}</h3>
      <div class="feast-sub">${t.sub}</div>
      <div class="feast-serves">${t.serves}</div>
      <div class="feast-price">from ₹${t.price.toLocaleString('en-IN')}</div>
    </article>
  `).join('');
}

// ==================== ACT 7: PASTEL RIBBON GALLERY ====================
function renderGalleryRibbon() {
  const track = document.getElementById('galleryTrack');
  if (!track) return;
  const doubled = [...GALLERY_RIBBON, ...GALLERY_RIBBON];
  track.innerHTML = doubled.map((g) => `
    <div class="gal-tile ${g.isPlate ? 'is-plate' : ''}" style="background:${g.bg};" title="${g.label}">
      <img src="${g.img}" alt="${g.label}" loading="lazy" />
    </div>
  `).join('');
}

// ==================== ACT 9 (LAST BEFORE FINAL PAGE): 3D INTERACTIVE MENU BOOK ====================
function renderMenuBook3d(animate = false) {
  const stage = document.getElementById('book3dStage');
  const book = document.getElementById('menuBook3d');
  const leftEl = document.getElementById('bookPageLeft');
  const rightEl = document.getElementById('bookPageRight');
  const prevBtn = document.getElementById('bookPrevBtn');
  const nextBtn = document.getElementById('bookNextBtn');
  const pag = document.getElementById('bookPagination');

  const isOpen = state.bookIdx >= 0;
  stage.classList.toggle('book-open', isOpen);
  book.classList.toggle('is-open', isOpen);
  prevBtn.disabled = state.bookIdx < 0;
  nextBtn.disabled = state.bookIdx >= MENU_BOOK_SPREADS.length - 1;
  const quickBtn = document.getElementById('bookQuickOpenBtn');
  if (quickBtn) quickBtn.textContent = isOpen ? 'Close Book Cover' : 'Open 3D Menu Book →';

  if (isOpen) {
    const sp = MENU_BOOK_SPREADS[state.bookIdx];
    const spotIdx = Math.min(state.spotItemIdx, sp.items.length - 1);
    const spot = sp.items[spotIdx];

    leftEl.innerHTML = `
      <div class="bp-left-wrap">
        <div>
          <span class="bp-badge">${spot.badge}</span>
          <h3 class="bp-hero-title">${spot.name}</h3>
          <p class="bp-hero-desc">${spot.desc}</p>
        </div>
        <img class="bp-hero-photo" src="${spot.image}" alt="${spot.name}" />
        <button class="bp-hero-cta" data-add-id="${spot.id}" data-add-name="${spot.name}" data-add-price="${spot.price}">
          ₹${spot.price} · + ADD TO CART
        </button>
      </div>
    `;

    rightEl.innerHTML = `
      <div class="bp-right-wrap">
        <h3 class="bp-cat-title">${sp.heading}</h3>
        <div class="bp-cat-note">${sp.note}</div>
        <div class="bp-rows">
          ${sp.items.map((it, rIdx) => `
            <div class="bp-row ${rIdx === spotIdx ? 'active-spot' : ''}" data-spot-row="${rIdx}">
              <div class="bp-row-left">
                <img class="bp-row-thumb" src="${it.image}" alt="${it.name}" />
                <span class="bp-row-name">${it.name}</span>
              </div>
              <div class="bp-row-right">
                <span class="bp-row-price">₹${it.price}</span>
                <button class="bp-row-add" data-add-id="${it.id}" data-add-name="${it.name}" data-add-price="${it.price}" aria-label="Add ${it.name}">+</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    if (animate) {
      leftEl.classList.remove('flip-anim');
      rightEl.classList.remove('flip-anim');
      void leftEl.offsetWidth;
      leftEl.classList.add('flip-anim');
      rightEl.classList.add('flip-anim');
    }
  }

  const tabs = ['Cover', ...MENU_BOOK_SPREADS.map((s) => s.tab)];
  pag.innerHTML = tabs.map((lbl, i) => `
    <button class="bp-dot ${state.bookIdx === i - 1 ? 'active' : ''}" data-book-tab="${i - 1}">${lbl}</button>
  `).join('');
}

// ==================== CART & TOAST ====================
let toastTimer = null;
function showToast(msg) {
  const t = document.getElementById('toastPill');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

function addToCart(item, eventEl = null, burstColors = null) {
  const ex = state.cart.find((c) => c.id === item.id);
  if (ex) ex.qty += 1;
  else state.cart.push({ ...item, qty: 1 });
  saveCart();
  renderCart();

  if (eventEl) {
    const r = eventEl.getBoundingClientRect();
    spawnSpiceBurst(r.left + r.width / 2, r.top + r.height / 2, burstColors);
  }
  showToast(`${item.name} added to your cart`);
}

function updateCartQty(id, delta) {
  const idx = state.cart.findIndex((c) => c.id === id);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  saveCart();
  renderCart();
}

function renderCart() {
  const count = state.cart.reduce((s, c) => s + c.qty, 0);
  const total = state.cart.reduce((s, c) => s + c.qty * c.price, 0);
  document.getElementById('cartBadge').textContent = String(count);
  document.getElementById('cartTotal').textContent = `₹${total}`;

  const list = document.getElementById('cartList');
  if (!state.cart.length) {
    list.innerHTML = `<p style="color:var(--ink-muted);text-align:center;margin-top:46px;font-size:14px;">Your tiffin cart is empty.<br />Add crispy Ghee Masala Dosa, Morning Combo, or Filter Kaapi.</p>`;
    return;
  }

  list.innerHTML = state.cart.map((c) => `
    <div class="cart-item-row">
      <div>
        <div style="font-weight:800;font-size:14px;">${c.name}</div>
        <div style="font-size:12px;color:var(--cocoa);font-weight:700;">₹${c.price} × ${c.qty} = ₹${c.price * c.qty}</div>
      </div>
      <div class="cart-qty-grp">
        <button class="cart-qty-btn" data-qty-id="${c.id}" data-qty-d="-1">−</button>
        <strong style="min-width:18px;text-align:center;">${c.qty}</strong>
        <button class="cart-qty-btn" data-qty-id="${c.id}" data-qty-d="1">+</button>
      </div>
    </div>
  `).join('');
}

function openCart() {
  document.getElementById('drawerBackdrop').classList.add('open');
  document.getElementById('cartDrawer').classList.add('open');
}

function closeCart() {
  document.getElementById('drawerBackdrop').classList.remove('open');
  document.getElementById('cartDrawer').classList.remove('open');
}

// ==================== BOOTSTRAP & EVENTS ====================
function init() {
  renderHeroSwatches();
  setHeroTheme(0, false);
  renderDeck();
  renderOccasions();
  setFlavourExplorer(0, false);
  renderFeastPlanner();
  renderGalleryRibbon();
  renderMenuBook3d(false);
  renderCart();

  // Hero Add to Cart
  document.getElementById('heroAddBtn').addEventListener('click', (e) => {
    const c = HERO_CLASSICS[state.heroIdx];
    addToCart({ id: c.id, name: c.shortName, price: c.price }, e.currentTarget, [c.blobColor, '#F5C518', '#FFFFFF']);
  });

  // Deck Filter & Add-to-Cart with Spice Burst
  document.getElementById('deckFilters').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-deck-cat]');
    if (!btn) return;
    state.deckCat = btn.dataset.deckCat;
    renderDeck();
  });

  document.getElementById('deckGrid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add-id]');
    if (!btn) return;
    let colors = null;
    try { colors = JSON.parse(btn.dataset.burst || 'null'); } catch {}
    addToCart({
      id: btn.dataset.addId,
      name: btn.dataset.addName,
      price: Number(btn.dataset.addPrice)
    }, btn, colors);
  });

  // Flavour Explorer Tabs & Add
  document.getElementById('flavourTabs').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-flavour-idx]');
    if (!btn) return;
    setFlavourExplorer(Number(btn.dataset.flavourIdx), true);
  });

  document.getElementById('flavourAddBtn').addEventListener('click', (e) => {
    const c = HERO_CLASSICS[state.flavourIdx];
    addToCart({ id: c.id, name: c.shortName, price: c.price }, e.currentTarget, [c.blobColor, '#F5C518']);
  });

  // Guest-Count Feast Slider & Card Click
  const slider = document.getElementById('guestSlider');
  slider.addEventListener('input', (e) => {
    state.guestCount = Number(e.target.value);
    renderFeastPlanner();
  });

  document.getElementById('feastGrid').addEventListener('click', (e) => {
    const card = e.target.closest('[data-tier-id]');
    if (!card) return;
    const tier = FEAST_TIERS.find((t) => t.id === card.dataset.tierId);
    if (tier) {
      state.guestCount = Math.round((tier.min + tier.max) / 2);
      slider.value = String(state.guestCount);
      renderFeastPlanner();
    }
  });

  // Crimson Offer Banner CTA
  document.getElementById('offerComboBtn').addEventListener('click', (e) => {
    addToCart({ id: 'morning-combo', name: 'Shree Ram Morning Combo', price: 140 }, e.currentTarget, ['#DF0F46', '#F5C518', '#7BB31A']);
  });

  // 3D Menu Book Interactions (including click-any-row to spotlight large crisp dish photo!)
  const openBook = () => {
    state.bookIdx = 0;
    state.spotItemIdx = 0;
    renderMenuBook3d(true);
  };

  document.getElementById('bookCoverPanel').addEventListener('click', openBook);
  document.getElementById('bookCoverPanel').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openBook(); }
  });
  document.getElementById('asideOpenBookBtn').addEventListener('click', openBook);
  document.getElementById('bookQuickOpenBtn').addEventListener('click', () => {
    if (state.bookIdx < 0) openBook();
    else { state.bookIdx = -1; renderMenuBook3d(false); }
  });

  document.getElementById('bookPrevBtn').addEventListener('click', () => {
    if (state.bookIdx >= 0) {
      state.bookIdx -= 1;
      state.spotItemIdx = 0;
      renderMenuBook3d(true);
    }
  });

  document.getElementById('bookNextBtn').addEventListener('click', () => {
    if (state.bookIdx < MENU_BOOK_SPREADS.length - 1) {
      state.bookIdx += 1;
      state.spotItemIdx = 0;
      renderMenuBook3d(true);
    }
  });

  document.getElementById('bookPagination').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-book-tab]');
    if (!btn) return;
    state.bookIdx = Number(btn.dataset.bookTab);
    state.spotItemIdx = 0;
    renderMenuBook3d(true);
  });

  document.getElementById('bookSpread3d').addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add-id]');
    if (addBtn) {
      e.stopPropagation();
      addToCart({
        id: addBtn.dataset.addId,
        name: addBtn.dataset.addName,
        price: Number(addBtn.dataset.addPrice)
      }, addBtn);
      return;
    }
    const row = e.target.closest('[data-spot-row]');
    if (row) {
      state.spotItemIdx = Number(row.dataset.spotRow);
      renderMenuBook3d(false);
    }
  });

  // Cart Drawer & Checkout
  document.getElementById('cartTrigger').addEventListener('click', openCart);
  document.getElementById('closeCartBtn').addEventListener('click', closeCart);
  document.getElementById('drawerBackdrop').addEventListener('click', closeCart);

  document.querySelectorAll('[data-order-mode]').forEach((b) => {
    b.addEventListener('click', () => {
      state.orderMode = b.dataset.orderMode;
      document.querySelectorAll('[data-order-mode]').forEach((x) => {
        x.classList.toggle('active', x.dataset.orderMode === state.orderMode);
      });
    });
  });

  document.getElementById('cartList').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-qty-id]');
    if (!btn) return;
    updateCartQty(btn.dataset.qtyId, Number(btn.dataset.qtyD));
  });

  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (!state.cart.length) { showToast('Add a dish first to place your cafe order.'); return; }
    const token = `SRC-${Math.floor(1000 + Math.random() * 9000)}`;
    const total = state.cart.reduce((s, c) => s + c.qty * c.price, 0);
    state.cart = [];
    saveCart();
    renderCart();
    closeCart();
    showToast(`${state.orderMode} Order ${token} confirmed (₹${total}) · ಜೈ ಶ್ರೀ ರಾಮ್!`);
  });

  // Booking Modal
  const bModal = document.getElementById('bookingModal');
  const resDate = document.getElementById('resDate');
  if (resDate && !resDate.value) resDate.value = new Date().toISOString().split('T')[0];

  document.getElementById('openBookingBtn').addEventListener('click', () => bModal.classList.add('open'));
  document.getElementById('closeBookingBtn').addEventListener('click', () => bModal.classList.remove('open'));
  bModal.addEventListener('click', (e) => { if (e.target === bModal) bModal.classList.remove('open'); });

  document.getElementById('reservationForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('resName').value.trim();
    const date = document.getElementById('resDate').value;
    const time = document.getElementById('resTime').value;
    const guests = document.getElementById('resGuests').value;
    const code = `TBL-${Math.floor(1000 + Math.random() * 9000)}`;
    const conf = document.getElementById('resConfirm');
    conf.hidden = false;
    conf.innerHTML = `<strong>Confirmed (${code}) · ಜೈ ಶ್ರೀ ರಾಮ್!</strong> Welcome <strong>${name}</strong> (${guests}) on <strong>${date}</strong> at <strong>${time}</strong> at ${CAFE.addressLine1}, MC Layout, Vijayanagar.`;
    showToast(`Table reserved (${code}) at Shree Ram Cafe!`);
    e.target.reset();
    if (resDate) resDate.value = new Date().toISOString().split('T')[0];
  });

  // Footer Newsletter
  document.getElementById('footerSubForm').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Subscribed to Shree Ram Cafe festive combos!');
    e.target.reset();
  });

  // Mobile Menu Sheet
  const burger = document.getElementById('mobileBurger');
  const sheet = document.getElementById('mobileNavSheet');
  burger.addEventListener('click', () => {
    const open = sheet.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
  sheet.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      sheet.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCart();
      bModal.classList.remove('open');
    }
  });

  window.addEventListener('load', () => {
    initSmoothMotion();
    // Preload all 3D Menu Book dish photos so every spread opens at 0ms crystal clarity
    const seen = new Set();
    MENU_BOOK_SPREADS.forEach((sp) => {
      sp.items.forEach((it) => {
        if (!seen.has(it.image)) {
          seen.add(it.image);
          const pre = new Image();
          pre.src = it.image;
        }
      });
    });
  });
}

init();
