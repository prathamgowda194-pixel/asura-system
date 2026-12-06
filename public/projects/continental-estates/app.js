/**
 * ============================================================================
 * CONTINENTAL ESTATES — V3 REFERENCE VIDEO 1 (AURORA ROASTERS) APPLICATION ENGINE
 * ============================================================================
 * 1. Opus 5.5 60fps Dual-Tier WebP Canvas Scroll Scrubbers (4 Cinema Chapters)
 * 2. Section 4: Floating Overhead Circular Medallion Carousel + Live Order Card
 * 3. Section 6: Compact 3-Column Dark Estate Catalog + Category Tabs & Search
 * 4. Section 8: 5-Card 3D Perspective Coverflow Showcase
 * 5. Section 9: Pinned Sticky Narrative Stepper + 4-Estate Tasting Box
 * 6. Full Shopify Cart, Promo ESTATE10, Multi-Rail Checkout & Order Thermal Receipts
 */

import { initCinemaCanvasScrubbers } from './canvasScrubber.js';

const PRODUCTS = [
  {
    id: 'ce-cf-01',
    category: 'coffee',
    signature: true,
    bestseller: true,
    name: 'Coorg Single-Estate Arabica',
    origin: 'Chikmagalur, 1,420m',
    notes: 'Dark cacao, toasted hazelnut, palm jaggery finish',
    medallion: 'assets/medallions/med_coffee.webp',
    cardImg: 'assets/editorial/exp_bean.webp',
    fallbackImg: 'assets/hero_coffee.jpg',
    variants: [
      { label: '250g Tin', price: 680 },
      { label: '500g Pouch', price: 1190 },
      { label: '1kg Reserve', price: 2180 }
    ]
  },
  {
    id: 'ce-te-01',
    category: 'tea',
    signature: true,
    bestseller: true,
    name: 'Nilgiri Frost-Flush Oolong',
    origin: 'Coonoor Ridge, 2,100m',
    notes: 'Wild orchid, crisp muscatel, bright amber liquor',
    medallion: 'assets/medallions/med_tea.webp',
    cardImg: 'assets/editorial/exp_leaf.webp',
    fallbackImg: 'assets/cat_tea.jpg',
    variants: [
      { label: '150g Caddy', price: 620 },
      { label: '300g Refill', price: 1090 }
    ]
  },
  {
    id: 'ce-hn-01',
    category: 'honey',
    signature: true,
    bestseller: true,
    name: 'Western Ghats Raw Honey',
    origin: 'Kodagu Reserve, 1,150m',
    notes: 'Wild forest blossoms, warm beeswax, unheated nectar',
    medallion: 'assets/medallions/med_honey.webp',
    cardImg: 'assets/editorial/exp_hive.webp',
    fallbackImg: 'assets/hero_honey.jpg',
    variants: [
      { label: '350g Hex Jar', price: 740 },
      { label: '700g Estate Jar', price: 1360 }
    ]
  },
  {
    id: 'ce-sn-01',
    category: 'snacks',
    signature: true,
    bestseller: true,
    name: 'Malabar Pepper Cashews',
    origin: 'Tellicherry Belt, 680m',
    notes: 'Jumbo W180 cashews, cracked pepper, slow kiln roast',
    medallion: 'assets/medallions/med_cashew.webp',
    cardImg: 'assets/cat_snacks.jpg',
    fallbackImg: 'assets/cat_snacks.jpg',
    variants: [
      { label: '200g Craft Tin', price: 540 },
      { label: '400g Estate Tin', price: 990 }
    ]
  },
  {
    id: 'ce-cf-02',
    category: 'coffee',
    signature: true,
    bestseller: false,
    name: 'Bababudangiri Espresso',
    origin: 'Bababudangiri, 1,580m',
    notes: 'Smoked cedar, dark chocolate, syrupy crema body',
    medallion: 'assets/medallions/med_espresso.webp',
    cardImg: 'assets/sku_coffee_espresso.jpg',
    fallbackImg: 'assets/hero_coffee.jpg',
    variants: [
      { label: '250g Tin', price: 640 },
      { label: '500g Pouch', price: 1120 },
      { label: 'Filter 500g', price: 1150 }
    ]
  },
  {
    id: 'ce-sn-02',
    category: 'snacks',
    signature: true,
    bestseller: false,
    name: 'Smoked Almonds & Seeds',
    origin: 'Highland Pantry, 920m',
    notes: 'Hickory smoke, toasted pumpkin seeds, roasted cumin',
    medallion: 'assets/medallions/med_nuts.webp',
    cardImg: 'assets/editorial/exp_roast.webp',
    fallbackImg: 'assets/sku_snacks_nuts.jpg',
    variants: [
      { label: '220g Craft Tin', price: 520 },
      { label: '440g Estate Tin', price: 960 }
    ]
  },
  {
    id: 'ce-cf-03',
    category: 'coffee',
    signature: false,
    bestseller: false,
    name: 'Peaberry Micro-Lot Beans',
    origin: 'Biligirirangana, 1,650m',
    notes: 'Blood orange zest, toasted almond, bright clarity',
    medallion: 'assets/medallions/med_beans.webp',
    cardImg: 'assets/sku_coffee_beans.jpg',
    fallbackImg: 'assets/hero_coffee.jpg',
    variants: [
      { label: '250g Whole', price: 790 },
      { label: '500g Whole', price: 1420 }
    ]
  },
  {
    id: 'ce-te-02',
    category: 'tea',
    signature: false,
    bestseller: false,
    name: 'Upper Assam Golden Tippy',
    origin: 'Dibrugarh Valley, 180m',
    notes: 'Malted honey, baked fig, brisk copper infusion',
    medallion: 'assets/medallions/med_tea.webp',
    cardImg: 'assets/sku_tea_amber.jpg',
    fallbackImg: 'assets/cat_tea.jpg',
    variants: [
      { label: '200g Caddy', price: 580 },
      { label: '400g Tin', price: 1040 }
    ]
  },
  {
    id: 'ce-te-03',
    category: 'tea',
    signature: false,
    bestseller: false,
    name: 'Malabar Cardamom Chai',
    origin: 'Wayanad & Assam',
    notes: 'Crushed green cardamom, dry ginger, true cinnamon',
    medallion: 'assets/medallions/med_tea.webp',
    cardImg: 'assets/cat_tea.jpg',
    fallbackImg: 'assets/cat_tea.jpg',
    variants: [
      { label: '200g Caddy', price: 520 },
      { label: '500g Family Tin', price: 1120 }
    ]
  },
  {
    id: 'ce-hn-02',
    category: 'honey',
    signature: false,
    bestseller: false,
    name: 'Coffee Blossom Honey',
    origin: 'Coorg Estates, 1,380m',
    notes: 'Jasmine blossom, light caramel, silky spring pour',
    medallion: 'assets/medallions/med_honey.webp',
    cardImg: 'assets/sku_honey_pour.jpg',
    fallbackImg: 'assets/hero_honey.jpg',
    variants: [
      { label: '350g Hex Jar', price: 790 },
      { label: '700g Estate Jar', price: 1450 }
    ]
  },
  {
    id: 'ce-hn-03',
    category: 'honey',
    signature: false,
    bestseller: true,
    name: 'Raw Multiflora Honeycomb',
    origin: 'Nilgiri Foothills, 1,240m',
    notes: 'Hand-cut golden beeswax comb in cold-extracted honey',
    medallion: 'assets/medallions/med_comb.webp',
    cardImg: 'assets/sku_honey_comb.jpg',
    fallbackImg: 'assets/hero_honey.jpg',
    variants: [
      { label: '300g Comb Jar', price: 890 },
      { label: '550g Gift Jar', price: 1580 }
    ]
  },
  {
    id: 'ce-sn-03',
    category: 'snacks',
    signature: false,
    bestseller: false,
    name: 'Ancient-Grain Ragi Crisps',
    origin: 'Deccan Plateau, 760m',
    notes: 'Stone-ground finger millet, flaxseed, toasted sesame',
    medallion: 'assets/medallions/med_cashew.webp',
    cardImg: 'assets/sku_snacks_crisps.jpg',
    fallbackImg: 'assets/cat_snacks.jpg',
    variants: [
      { label: '180g Pantry Box', price: 360 },
      { label: '360g Twin Pack', price: 660 }
    ]
  }
];

const SIGNATURE_ITEMS = PRODUCTS.filter((p) => p.signature);
const BEST_SELLERS = PRODUCTS.filter((p) => p.bestseller);
const ORDER_STAGES = ['Order placed', 'Packed at estate', 'Dispatched', 'Delivered'];
const FREE_SHIPPING_THRESHOLD = 1499;
const STORAGE_CART_KEY = 'ce_v3_cart';
const STORAGE_ORDERS_KEY = 'ce_v3_orders';

const variantChoice = {};
PRODUCTS.forEach((p) => { variantChoice[p.id] = 0; });

let activeSigId = SIGNATURE_ITEMS[0].id;
let sigQty = 1;
let activeFilter = 'all';
let searchTerm = '';
let showAllCatalog = false;
let cfActiveIndex = 0;
let promoApplied = false;
let selectedPayment = 'upi';
let toastTimer = null;

function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore private mode storage limits
  }
}

function formatINR(num) {
  return '₹' + Math.round(num).toLocaleString('en-IN');
}

function getProduct(id) {
  return PRODUCTS.find((p) => p.id === id);
}

let cart = loadStorage(STORAGE_CART_KEY, [
  {
    key: 'ce-cf-01__0',
    id: 'ce-cf-01',
    name: 'Coorg Single-Estate Arabica',
    variant: '250g Tin',
    price: 680,
    img: 'assets/medallions/med_coffee.webp',
    qty: 1
  }
]);

let orders = loadStorage(STORAGE_ORDERS_KEY, [
  {
    orderId: 'CE-2026-4812',
    date: '06 Dec 2026, 11:18 IST',
    customer: 'Madhusudhan (Trending Streams)',
    city: 'Bengaluru 560001',
    payment: 'UPI Instant Pay',
    stageIndex: 1,
    subtotal: 2580,
    discount: 387,
    shipping: 0,
    tax: 110,
    total: 2303,
    items: [
      { name: 'Coorg Single-Estate Arabica', variant: '250g Tin', qty: 1, price: 680 },
      { name: 'Nilgiri Frost-Flush Oolong', variant: '150g Caddy', qty: 1, price: 620 },
      { name: 'Western Ghats Raw Honey', variant: '350g Hex Jar', qty: 1, price: 740 },
      { name: 'Malabar Pepper Cashews', variant: '200g Craft Tin', qty: 1, price: 540 }
    ]
  }
]);

function showToast(msg) {
  const el = document.getElementById('ceToast');
  const txt = document.getElementById('ceToastMsg');
  if (!el || !txt) return;
  txt.textContent = msg;
  el.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2500);
}

/* ============================================================================
   PRELOADER SYNCED TO HERO FIRST FRAME
   ============================================================================ */
function runPreloader(readyPromise) {
  const loader = document.getElementById('ceLoader');
  const fill = document.getElementById('ceLoaderFill');
  const pct = document.getElementById('ceLoaderPct');
  if (!loader) return;

  let progress = 0;
  let frameReady = false;
  readyPromise.then(() => { frameReady = true; });

  const tick = () => {
    const cap = frameReady ? 100 : 88;
    progress = Math.min(cap, progress + (frameReady ? 16 : 9));
    if (fill) fill.style.transform = `scaleX(${progress / 100})`;
    if (pct) pct.textContent = String(progress).padStart(3, '0');
    if (progress < 100) {
      requestAnimationFrame(tick);
    } else {
      setTimeout(() => loader.classList.add('is-done'), 120);
    }
  };
  requestAnimationFrame(tick);
}

/* ============================================================================
   SECTION 4 — FLOATING OVERHEAD MEDALLIONS + LIVE SLIDING ORDER CARD
   ============================================================================ */
function renderSignatureCollection() {
  const shelf = document.getElementById('signatureShelf');
  if (!shelf) return;

  shelf.innerHTML = SIGNATURE_ITEMS.map((item) => {
    const active = item.id === activeSigId;
    const v = item.variants[variantChoice[item.id] || 0];
    return `
      <button type="button" class="ce-medallion-item ${active ? 'is-active' : ''}" data-sig-id="${item.id}" role="tab" aria-selected="${active}">
        <div class="ce-medallion-disc">
          <img src="${item.medallion}" alt="${item.name}" loading="lazy" onerror="this.onerror=null; this.src='${item.fallbackImg}';" />
          <span class="ce-medallion-badge" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><polyline points="20 6 9 17 4 12"></polyline></svg>
          </span>
        </div>
        <div class="ce-medallion-name">${item.name}</div>
        <div class="ce-medallion-note">${item.origin}</div>
        <div class="ce-medallion-price">${formatINR(v.price)}</div>
      </button>
    `;
  }).join('');

  shelf.querySelectorAll('[data-sig-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSigId = btn.dataset.sigId;
      sigQty = 1;
      renderSignatureCollection();
      renderSignatureOrderCard();
    });
  });

  renderSignatureOrderCard();
}

function renderSignatureOrderCard() {
  const item = getProduct(activeSigId) || SIGNATURE_ITEMS[0];
  const vIdx = variantChoice[item.id] || 0;
  const activeVar = item.variants[vIdx];

  const img = document.getElementById('sigPreviewImg');
  const origin = document.getElementById('sigOrigin');
  const title = document.getElementById('sigTitle');
  const desc = document.getElementById('sigDesc');
  const varsEl = document.getElementById('sigVariants');
  const priceEl = document.getElementById('sigPrice');
  const qtyEl = document.getElementById('sigQtyVal');

  if (img) img.src = item.medallion;
  if (origin) origin.textContent = item.origin;
  if (title) title.textContent = item.name;
  if (desc) desc.textContent = item.notes;
  if (priceEl) priceEl.textContent = formatINR(activeVar.price * sigQty);
  if (qtyEl) qtyEl.textContent = String(sigQty);

  if (varsEl) {
    varsEl.innerHTML = item.variants.map((v, idx) => `
      <button type="button" class="ce-var-text ${idx === vIdx ? 'is-active' : ''}" style="font-size:12px;" data-sig-var="${idx}">${v.label}</button>
    `).join('');
    varsEl.querySelectorAll('[data-sig-var]').forEach((btn) => {
      btn.addEventListener('click', () => {
        variantChoice[item.id] = Number(btn.dataset.sigVar);
        renderSignatureCollection();
        renderCatalog();
      });
    });
  }
}

function initSignatureWiring() {
  renderSignatureCollection();

  const shelf = document.getElementById('signatureShelf');
  const prevBtn = document.getElementById('sigPrevBtn');
  const nextBtn = document.getElementById('sigNextBtn');
  if (prevBtn && shelf) {
    prevBtn.addEventListener('click', () => {
      const idx = SIGNATURE_ITEMS.findIndex((x) => x.id === activeSigId);
      const next = (idx - 1 + SIGNATURE_ITEMS.length) % SIGNATURE_ITEMS.length;
      activeSigId = SIGNATURE_ITEMS[next].id;
      sigQty = 1;
      renderSignatureCollection();
      shelf.scrollBy({ left: -200, behavior: 'smooth' });
    });
  }
  if (nextBtn && shelf) {
    nextBtn.addEventListener('click', () => {
      const idx = SIGNATURE_ITEMS.findIndex((x) => x.id === activeSigId);
      const next = (idx + 1) % SIGNATURE_ITEMS.length;
      activeSigId = SIGNATURE_ITEMS[next].id;
      sigQty = 1;
      renderSignatureCollection();
      shelf.scrollBy({ left: 200, behavior: 'smooth' });
    });
  }

  const dec = document.getElementById('sigQtyDec');
  const inc = document.getElementById('sigQtyInc');
  if (dec) dec.addEventListener('click', () => { sigQty = Math.max(1, sigQty - 1); renderSignatureOrderCard(); });
  if (inc) inc.addEventListener('click', () => { sigQty = Math.min(10, sigQty + 1); renderSignatureOrderCard(); });

  const orderNow = document.getElementById('sigOrderNowBtn');
  if (orderNow) {
    orderNow.addEventListener('click', () => {
      addToCart(activeSigId, variantChoice[activeSigId] || 0, false, sigQty);
      openOverlay('cartDrawer');
    });
  }
}

/* ============================================================================
   SECTION 6 — COMPACT 3-COLUMN DARK ESTATE CATALOG (EXACT 1.mp4 MENU)
   ============================================================================ */
function renderCatalog() {
  const grid = document.getElementById('catalogCompactGrid');
  const viewAllWrap = document.getElementById('viewAllMenuWrap');
  const viewAllBtn = document.getElementById('viewAllMenuBtn');
  if (!grid) return;

  const q = searchTerm.trim().toLowerCase();
  const filtered = PRODUCTS.filter((p) => {
    if (activeFilter !== 'all' && p.category !== activeFilter) return false;
    if (!q) return true;
    return p.name.toLowerCase().includes(q) || p.notes.toLowerCase().includes(q) || p.origin.toLowerCase().includes(q);
  });

  const shouldSlice = activeFilter === 'all' && !q && !showAllCatalog && filtered.length > 6;
  const visible = shouldSlice ? filtered.slice(0, 6) : filtered;

  if (viewAllWrap && viewAllBtn) {
    if (activeFilter === 'all' && !q) {
      viewAllWrap.style.display = 'block';
      viewAllBtn.textContent = showAllCatalog ? 'Show signature 6' : `View all ${filtered.length} estate lots`;
    } else {
      viewAllWrap.style.display = 'none';
    }
  }

  if (!visible.length) {
    grid.innerHTML = `<p style="grid-column:1 / -1;text-align:center;color:var(--ink-muted);padding-block:2rem;">No harvests matched your search.</p>`;
    return;
  }

  grid.innerHTML = visible.map((p) => {
    const vIdx = variantChoice[p.id] || 0;
    const activeVar = p.variants[vIdx];
    const varsHtml = p.variants.map((v, idx) => `
      <button type="button" class="ce-var-text ${idx === vIdx ? 'is-active' : ''}" data-sku="${p.id}" data-vidx="${idx}">${v.label}</button>
    `).join('');

    return `
      <article class="ce-compact-card">
        <img class="ce-compact-thumb" src="${p.medallion}" alt="${p.name}" loading="lazy" onerror="this.onerror=null; this.src='${p.fallbackImg}';" />
        <div style="flex:1;min-width:0;">
          <div style="display:flex;align-items:baseline;justify-content:space-between;gap:0.5rem;">
            <h3 style="margin:0;font-size:14px;font-weight:500;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${p.name}</h3>
            <span class="font-mono-tech" style="font-size:13px;color:var(--brass);flex-shrink:0;">${formatINR(activeVar.price)}</span>
          </div>
          <div style="margin-top:0.2rem;font-size:11.5px;color:var(--ink-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${p.notes}</div>
          <div class="ce-var-row">${varsHtml}</div>
        </div>
        <button type="button" class="ce-plus-btn" data-add-sku="${p.id}" aria-label="Add ${p.name} to bag">+</button>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-vidx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      variantChoice[btn.dataset.sku] = Number(btn.dataset.vidx);
      renderCatalog();
      if (activeSigId === btn.dataset.sku) renderSignatureCollection();
    });
  });

  grid.querySelectorAll('[data-add-sku]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.addSku;
      addToCart(id, variantChoice[id] || 0);
      btn.textContent = 'Ok';
      setTimeout(() => { btn.textContent = '+'; }, 800);
    });
  });
}

function initCatalogWiring() {
  document.querySelectorAll('.ce-tab-btn[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      document.querySelectorAll('.ce-tab-btn[data-filter]').forEach((b) => {
        const isAct = b === btn;
        b.classList.toggle('is-active', isAct);
        b.setAttribute('aria-selected', String(isAct));
      });
      renderCatalog();
    });
  });

  const search = document.getElementById('catalogSearch');
  if (search) {
    search.addEventListener('input', (e) => {
      searchTerm = e.target.value;
      renderCatalog();
    });
  }

  const viewAllBtn = document.getElementById('viewAllMenuBtn');
  if (viewAllBtn) {
    viewAllBtn.addEventListener('click', () => {
      showAllCatalog = !showAllCatalog;
      renderCatalog();
    });
  }

  renderCatalog();
}

/* ============================================================================
   SECTION 8 — 5-CARD 3D PERSPECTIVE COVERFLOW (EXACT 1.mp4 BEST SELLERS)
   ============================================================================ */
function renderCoverflow() {
  const stage = document.getElementById('coverflowStage');
  const counter = document.getElementById('cfCounter');
  if (!stage) return;

  const n = BEST_SELLERS.length;
  if (counter) counter.textContent = `${String(cfActiveIndex + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;

  if (!stage.children.length) {
    stage.innerHTML = BEST_SELLERS.map((p, idx) => `
      <article class="ce-cf-card" data-cf-idx="${idx}">
        <img class="ce-cf-img" src="${p.cardImg}" alt="${p.name}" loading="lazy" onerror="this.onerror=null; this.src='${p.fallbackImg}';" />
        <div class="ce-cf-body">
          <div style="font-size:11px;color:var(--brass);">${p.origin}</div>
          <h3 class="font-display" style="margin:0.25rem 0 0;font-size:1.25rem;font-weight:400;color:var(--ink);">${p.name}</h3>
          <div style="margin-top:0.75rem;display:flex;align-items:center;justify-content:space-between;gap:0.75rem;">
            <span class="font-mono-tech" style="font-size:14px;color:var(--ink);">${formatINR(p.variants[0].price)}</span>
            <button type="button" class="btn-solid-ivory" style="padding:0.45rem 0.9rem;font-size:11.5px;" data-cf-add="${p.id}">Add to bag</button>
          </div>
        </div>
      </article>
    `).join('');

    stage.querySelectorAll('.ce-cf-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-cf-add]')) return;
        const idx = Number(card.dataset.cfIdx);
        if (idx !== cfActiveIndex) {
          cfActiveIndex = idx;
          renderCoverflow();
        }
      });
    });

    stage.querySelectorAll('[data-cf-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        addToCart(btn.dataset.cfAdd, 0);
        openOverlay('cartDrawer');
      });
    });
  }

  const cards = Array.from(stage.querySelectorAll('.ce-cf-card'));
  const compact = window.innerWidth < 720;

  cards.forEach((card, idx) => {
    let diff = idx - cfActiveIndex;
    if (diff > n / 2) diff -= n;
    if (diff < -n / 2) diff += n;

    const abs = Math.abs(diff);
    const stepX = compact ? 155 : 235;
    const tx = diff * stepX;
    const tz = -abs * (compact ? 95 : 130);
    const ry = diff * (compact ? -22 : -26);
    const scale = diff === 0 ? 1.04 : Math.max(0.72, 1 - abs * 0.14);
    const opacity = abs === 0 ? 1 : abs === 1 ? 0.62 : 0.28;

    card.classList.toggle('is-center', diff === 0);
    card.style.transform = `translate3d(${tx}px, 0, ${tz}px) rotateY(${ry}deg) scale(${scale})`;
    card.style.opacity = String(opacity);
    card.style.zIndex = String(20 - abs * 4);
  });
}

function initCoverflowWiring() {
  renderCoverflow();
  const prev = document.getElementById('cfPrevBtn');
  const next = document.getElementById('cfNextBtn');
  if (prev) prev.addEventListener('click', () => { cfActiveIndex = (cfActiveIndex - 1 + BEST_SELLERS.length) % BEST_SELLERS.length; renderCoverflow(); });
  if (next) next.addEventListener('click', () => { cfActiveIndex = (cfActiveIndex + 1) % BEST_SELLERS.length; renderCoverflow(); });
  window.addEventListener('resize', renderCoverflow, { passive: true });
}

/* ============================================================================
   SECTION 9 — THE EXPERIENCE STICKY SPLIT STEPPER + 4-ESTATE TASTING BOX
   ============================================================================ */
function initExperienceWiring() {
  const steps = Array.from(document.querySelectorAll('.ce-exp-step'));
  const img = document.getElementById('expVisualImg');
  if (!steps.length || !img) return;

  const activate = (el) => {
    steps.forEach((s) => s.classList.toggle('is-active', s === el));
    const nextSrc = el.dataset.img;
    if (nextSrc && img.getAttribute('src') !== nextSrc) {
      img.style.opacity = '0.35';
      setTimeout(() => { img.src = nextSrc; img.style.opacity = '1'; }, 140);
    }
  };

  steps.forEach((s) => s.addEventListener('click', () => activate(s)));

  if (window.gsap && window.ScrollTrigger) {
    steps.forEach((s) => {
      window.ScrollTrigger.create({
        trigger: s,
        start: 'top 56%',
        end: 'bottom 44%',
        onEnter: () => activate(s),
        onEnterBack: () => activate(s)
      });
    });
  }

  const boxBtn = document.getElementById('addTastingBoxBtn');
  if (boxBtn) {
    boxBtn.addEventListener('click', () => {
      ['ce-cf-01', 'ce-te-01', 'ce-hn-01', 'ce-sn-01'].forEach((id) => addToCart(id, 0, true, 1));
      promoApplied = true;
      renderCart();
      showToast('Four-estate tasting box added');
      openOverlay('cartDrawer');
    });
  }
}

/* ============================================================================
   SHOPIFY CART, CHECKOUT & ORDER MANAGEMENT ENGINE
   ============================================================================ */
function addToCart(skuId, vIdx = 0, silent = false, qty = 1) {
  const sku = getProduct(skuId);
  if (!sku) return;
  const v = sku.variants[vIdx] || sku.variants[0];
  const key = `${sku.id}__${vIdx}`;
  const existing = cart.find((i) => i.key === key);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ key, id: sku.id, name: sku.name, variant: v.label, price: v.price, img: sku.medallion, qty });
  }
  saveStorage(STORAGE_CART_KEY, cart);
  renderCart();
  if (!silent) showToast(`${sku.name} added to bag`);
}

function updateQty(key, delta) {
  const idx = cart.findIndex((i) => i.key === key);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  saveStorage(STORAGE_CART_KEY, cart);
  renderCart();
}

function calcTotals() {
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const net = Math.max(0, subtotal - discount);
  const shipping = net === 0 || net >= FREE_SHIPPING_THRESHOLD ? 0 : 90;
  const tax = Math.round(net * 0.05);
  const total = net + shipping + tax;
  return { subtotal, discount, shipping, tax, total };
}

function renderCart() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const navCount = document.getElementById('navBagCount');
  const subtitle = document.getElementById('cartSubtitle');
  const list = document.getElementById('cartItemsList');
  const shipMsg = document.getElementById('shippingMsg');
  const shipBar = document.getElementById('shippingBar');

  if (navCount) navCount.textContent = String(count);
  if (subtitle) subtitle.textContent = `${count} ${count === 1 ? 'item' : 'items'} selected`;

  const totals = calcTotals();
  const rem = Math.max(0, FREE_SHIPPING_THRESHOLD - (totals.subtotal - totals.discount));
  const pct = Math.min(100, Math.round(((totals.subtotal - totals.discount) / FREE_SHIPPING_THRESHOLD) * 100));

  if (shipMsg) shipMsg.textContent = rem === 0 && count > 0 ? 'Complimentary pan-India dispatch unlocked' : `Add ${formatINR(rem)} more for complimentary dispatch`;
  if (shipBar) shipBar.style.width = `${pct}%`;

  if (list) {
    if (!cart.length) {
      list.innerHTML = `<p style="color:var(--ink-muted);font-size:14px;padding-block:2rem;">Your shopping bag is currently empty.</p>`;
    } else {
      list.innerHTML = cart.map((item) => `
        <div style="display:flex;align-items:center;gap:0.9rem;padding-block:1rem;border-bottom:1px solid var(--hairline);">
          <img src="${item.img}" alt="${item.name}" style="width:48px;height:48px;border-radius:9999px;object-fit:cover;border:1px solid var(--hairline);background:#000;flex-shrink:0;" onerror="this.onerror=null; this.src='assets/hero_coffee.jpg';" />
          <div style="flex:1;min-width:0;">
            <div style="font-size:14px;color:var(--ink);font-weight:500;">${item.name}</div>
            <div style="font-size:12px;color:var(--ink-faint);margin-top:2px;">${item.variant}</div>
            <div style="display:flex;align-items:center;justify-content:space-between;margin-top:0.55rem;">
              <div class="ce-qty-box">
                <button type="button" class="ce-qty-btn" data-qty-dec="${item.key}" aria-label="Decrease quantity">-</button>
                <span class="ce-qty-val">${item.qty}</span>
                <button type="button" class="ce-qty-btn" data-qty-inc="${item.key}" aria-label="Increase quantity">+</button>
              </div>
              <span class="font-mono-tech" style="font-size:13.5px;color:var(--ink);">${formatINR(item.price * item.qty)}</span>
            </div>
          </div>
        </div>
      `).join('');

      list.querySelectorAll('[data-qty-dec]').forEach((b) => b.addEventListener('click', () => updateQty(b.dataset.qtyDec, -1)));
      list.querySelectorAll('[data-qty-inc]').forEach((b) => b.addEventListener('click', () => updateQty(b.dataset.qtyInc, 1)));
    }
  }

  const subEl = document.getElementById('cartSubtotal');
  const discRow = document.getElementById('cartDiscountRow');
  const discEl = document.getElementById('cartDiscount');
  const shipEl = document.getElementById('cartShipping');
  const taxEl = document.getElementById('cartTax');
  const totEl = document.getElementById('cartTotal');
  const payEl = document.getElementById('checkoutPayable');

  if (subEl) subEl.textContent = formatINR(totals.subtotal);
  if (discRow) discRow.style.display = totals.discount > 0 ? 'flex' : 'none';
  if (discEl) discEl.textContent = `-${formatINR(totals.discount)}`;
  if (shipEl) shipEl.textContent = totals.shipping === 0 ? 'Free' : formatINR(totals.shipping);
  if (taxEl) taxEl.textContent = formatINR(totals.tax);
  if (totEl) totEl.textContent = formatINR(totals.total);
  if (payEl) payEl.textContent = formatINR(totals.total);
}

function renderOrders() {
  const list = document.getElementById('ordersList');
  if (!list) return;

  list.innerHTML = orders.map((o, idx) => {
    const stagePct = Math.round(((o.stageIndex + 1) / ORDER_STAGES.length) * 100);
    const itemsLines = o.items.map((it) => `
      <div style="display:flex;justify-content:space-between;gap:0.5rem;">
        <span>${it.qty}x ${it.name} (${it.variant})</span>
        <span>${formatINR(it.price * it.qty)}</span>
      </div>
    `).join('');

    return `
      <div style="border-bottom:1px solid var(--hairline);padding-bottom:1.5rem;">
        <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:0.5rem;">
          <span class="font-mono-tech" style="font-size:13px;color:var(--ink);">${o.orderId}</span>
          <span style="font-size:12px;color:var(--brass);">${ORDER_STAGES[o.stageIndex]}</span>
        </div>
        <div class="ce-progress-track" style="margin-bottom:0.85rem;"><div class="ce-progress-fill" style="width:${stagePct}%;"></div></div>
        <div class="ce-thermal-receipt">
          <div style="text-align:center;border-bottom:1px dashed rgba(20,18,16,0.28);padding-bottom:0.6rem;margin-bottom:0.6rem;">
            <div style="font-weight:600;letter-spacing:0.12em;">CONTINENTAL ESTATES</div>
            <div style="font-size:10.5px;opacity:0.75;">TAX INVOICE · ${o.date}</div>
          </div>
          <div style="margin-bottom:0.6rem;font-size:11px;">
            <div>CONSIGNEE: ${o.customer}</div>
            <div>DESTINATION: ${o.city}</div>
            <div>PAYMENT: ${o.payment}</div>
          </div>
          <div style="border-top:1px dashed rgba(20,18,16,0.28);border-bottom:1px dashed rgba(20,18,16,0.28);padding-block:0.5rem;display:flex;flex-direction:column;gap:0.3rem;">
            ${itemsLines}
          </div>
          <div style="margin-top:0.5rem;display:flex;flex-direction:column;gap:0.2rem;">
            <div style="display:flex;justify-content:space-between;"><span>SUBTOTAL</span><span>${formatINR(o.subtotal)}</span></div>
            ${o.discount > 0 ? `<div style="display:flex;justify-content:space-between;"><span>DISCOUNT</span><span>-${formatINR(o.discount)}</span></div>` : ''}
            <div style="display:flex;justify-content:space-between;"><span>GST (5%)</span><span>${formatINR(o.tax)}</span></div>
            <div style="display:flex;justify-content:space-between;font-weight:600;margin-top:0.3rem;padding-top:0.3rem;border-top:1px solid rgba(20,18,16,0.25);">
              <span>TOTAL PAID</span><span>${formatINR(o.total)}</span>
            </div>
          </div>
        </div>
        ${o.stageIndex < ORDER_STAGES.length - 1 ? `<div style="margin-top:0.85rem;"><button type="button" class="btn-hairline" style="font-size:12px;padding:0.45rem 0.9rem;" data-advance-order="${idx}">Advance dispatch stage</button></div>` : ''}
      </div>
    `;
  }).join('');

  list.querySelectorAll('[data-advance-order]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.advanceOrder);
      if (orders[i] && orders[i].stageIndex < ORDER_STAGES.length - 1) {
        orders[i].stageIndex += 1;
        saveStorage(STORAGE_ORDERS_KEY, orders);
        renderOrders();
        showToast(`Order updated to ${ORDER_STAGES[orders[i].stageIndex]}`);
      }
    });
  });
}

function closeOverlays() {
  const backdrop = document.getElementById('ceBackdrop');
  if (backdrop) backdrop.classList.remove('is-open');
  ['cartDrawer', 'ordersDrawer', 'checkoutModal'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) { el.classList.remove('is-open'); el.setAttribute('aria-hidden', 'true'); }
  });
}

function openOverlay(id) {
  closeOverlays();
  const backdrop = document.getElementById('ceBackdrop');
  const el = document.getElementById(id);
  if (backdrop) backdrop.classList.add('is-open');
  if (el) { el.classList.add('is-open'); el.setAttribute('aria-hidden', 'false'); }
}

function initCommerceWiring() {
  const backdrop = document.getElementById('ceBackdrop');
  if (backdrop) backdrop.addEventListener('click', closeOverlays);
  document.querySelectorAll('[data-close-overlay]').forEach((b) => b.addEventListener('click', closeOverlays));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeOverlays(); });

  const navBag = document.getElementById('navBagBtn');
  const footerBag = document.getElementById('footerBagBtn');
  const navOrders = document.getElementById('navOrdersBtn');
  const footerOrders = document.getElementById('footerOrdersBtn');
  const openCheckout = document.getElementById('openCheckoutBtn');

  if (navBag) navBag.addEventListener('click', () => openOverlay('cartDrawer'));
  if (footerBag) footerBag.addEventListener('click', () => openOverlay('cartDrawer'));
  if (navOrders) navOrders.addEventListener('click', () => { renderOrders(); openOverlay('ordersDrawer'); });
  if (footerOrders) footerOrders.addEventListener('click', () => { renderOrders(); openOverlay('ordersDrawer'); });
  if (openCheckout) {
    openCheckout.addEventListener('click', () => {
      if (!cart.length) { showToast('Add a harvest lot before checkout'); return; }
      renderCart();
      openOverlay('checkoutModal');
    });
  }

  const applyPromo = document.getElementById('applyPromoBtn');
  const promoInput = document.getElementById('promoInput');
  if (applyPromo && promoInput) {
    applyPromo.addEventListener('click', () => {
      if (promoInput.value.trim().toUpperCase() === 'ESTATE10') {
        promoApplied = true;
        renderCart();
        showToast('ESTATE10 applied (10% savings)');
      } else {
        showToast('Try promo code ESTATE10');
      }
    });
  }

  document.querySelectorAll('#paymentRails .ce-payment-rail').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedPayment = btn.dataset.method;
      document.querySelectorAll('#paymentRails .ce-payment-rail').forEach((b) => b.classList.toggle('is-selected', b === btn));
    });
  });

  const checkoutForm = document.getElementById('checkoutForm');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!cart.length) return;
      const totals = calcTotals();
      const labels = { upi: 'UPI Instant Pay', card: 'Credit / Debit Card', razorpay: 'Razorpay Netbanking', cod: 'Cash on Delivery' };
      const name = document.getElementById('custName').value.trim() || 'Guest';
      const company = document.getElementById('custCompany').value.trim();
      const city = document.getElementById('custCity').value.trim() || 'India';
      const orderNum = 'CE-2026-' + String(Math.floor(1000 + Math.random() * 8999));

      orders.unshift({
        orderId: orderNum,
        date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ' IST',
        customer: company ? `${name} (${company})` : name,
        city,
        payment: labels[selectedPayment] || 'UPI Instant Pay',
        stageIndex: 0,
        subtotal: totals.subtotal,
        discount: totals.discount,
        shipping: totals.shipping,
        tax: totals.tax,
        total: totals.total,
        items: cart.map((i) => ({ name: i.name, variant: i.variant, qty: i.qty, price: i.price }))
      });

      cart = [];
      promoApplied = false;
      saveStorage(STORAGE_CART_KEY, cart);
      saveStorage(STORAGE_ORDERS_KEY, orders);
      renderCart();
      renderOrders();
      openOverlay('ordersDrawer');
      showToast(`Order ${orderNum} confirmed`);
    });
  }

  renderCart();
  renderOrders();
}

function initSmoothScroll() {
  const nav = document.getElementById('ceNav');
  const syncNav = () => { if (nav) nav.classList.toggle('is-solid', window.scrollY > window.innerHeight * 0.72); };
  window.addEventListener('scroll', syncNav, { passive: true });
  syncNav();

  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }

  if (window.Lenis) {
    const lenis = new window.Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });

    if (window.ScrollTrigger && window.gsap) {
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => lenis.raf(time * 1000));
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          e.preventDefault();
          const isCinema = target.classList.contains('ce-cinema-track');
          lenis.scrollTo(target, { offset: isCinema ? 0 : -68 });
        }
      });
    });
  }
}

function boot() {
  initSmoothScroll();
  const { onFirstReady } = initCinemaCanvasScrubbers();
  runPreloader(onFirstReady);
  initSignatureWiring();
  initCatalogWiring();
  initCoverflowWiring();
  initExperienceWiring();
  initCommerceWiring();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
