/**
 * ============================================================================
 * TRENDING STREAMS — INTERACTIVE E-COMMERCE ENGINE (EXACT aa.mp4 REPLICA)
 * ============================================================================
 * - 15 Authentic SKUs strictly across Coffee (5), Tea (5), and Snacks (5)
 * - Parabolic Bezier Fly-to-Cart thumbnail flight + Header Cart Spring Bounce
 * - Morphing Inline "+" -> "(-) 1 (+)" Orange Quantity Pill synced everywhere
 * - Featured Deal Live Countdown, 4-Angle Gallery Switcher & Pack Variant Picker
 * - Staggered Weekly Best Sellers Tab Cascade + Live Multi-Filter All-Category View
 * - Full Cart Drawer, Promo Codes, Multi-Rail UPI/Card/NetBanking/COD Checkout & Order Tracker
 */

const PRODUCTS = [
  // --- 5 COFFEE PRODUCTS ---
  {
    id: 'ts_01', sku: 'TS-CF-1420', category: 'coffee', sub: 'single-origin',
    name: 'Chikmagalur Single-Estate Arabica', origin: 'Chikmagalur · 1,420m',
    weight: '250g', weightTier: 'medium', price: 540, mrp: 675, rating: 4.9, reviews: 148,
    badge: 'Coffee', featured: true, mostSelling: true, justForYou: false,
    img: '/projects/trending-streams/assets/products/ts_01.webp',
    notes: 'Dark cacao, toasted hazelnut, smooth caramel finish. Small-batch roasted weekly.',
    variants: [
      { label: '250g Pouch', price: 540, mrp: 675 },
      { label: '500g Estate Pack', price: 990, mrp: 1240 },
      { label: '1kg Roaster Tin', price: 1850, mrp: 2290 }
    ]
  },
  {
    id: 'ts_02', sku: 'TS-CF-8020', category: 'coffee', sub: 'filter',
    name: 'Coorg 80:20 Filter Coffee Blend', origin: 'Kodagu · Western Ghats',
    weight: '500g', weightTier: 'large', price: 480, mrp: 580, rating: 4.9, reviews: 214,
    badge: 'Coffee', featured: true, mostSelling: true, justForYou: false,
    img: '/projects/trending-streams/assets/products/ts_02.webp',
    notes: 'Traditional 80% estate Arabica and 20% roasted chicory ground fine for rich brass decoction.',
    variants: [
      { label: '500g Fine Roast', price: 480, mrp: 580 },
      { label: '1kg Family Pack', price: 890, mrp: 1080 }
    ]
  },
  {
    id: 'ts_03', sku: 'TS-CF-228C', category: 'coffee', sub: 'single-origin',
    name: 'Bababudangiri Dark Espresso Roast', origin: 'Bababudangiri · 1,580m',
    weight: '250g', weightTier: 'medium', price: 590, mrp: 690, rating: 4.8, reviews: 96,
    badge: 'Coffee', featured: true, mostSelling: false, justForYou: true,
    img: '/projects/trending-streams/assets/products/ts_03.webp',
    notes: 'Smoked cedar, bittersweet chocolate, syrupy golden crema engineered for espresso & moka.',
    variants: [
      { label: '250g Whole Bean', price: 590, mrp: 690 },
      { label: '500g Whole Bean', price: 1090, mrp: 1280 }
    ]
  },
  {
    id: 'ts_04', sku: 'TS-CF-CBR6', category: 'coffee', sub: 'filter',
    name: 'Hazelnut Cold Brew Steep Packs', origin: 'Coorg Medium Roast',
    weight: '180g', weightTier: 'small', price: 420, mrp: 495, rating: 4.8, reviews: 112,
    badge: 'Coffee', featured: true, mostSelling: false, justForYou: true,
    img: '/projects/trending-streams/assets/products/ts_04.webp',
    notes: 'Six effortless overnight cold-brew bags with natural roasted hazelnut sweetness.',
    variants: [
      { label: '6 Steep Bags (180g)', price: 420, mrp: 495 },
      { label: '12 Steep Bags (360g)', price: 780, mrp: 940 }
    ]
  },
  {
    id: 'ts_05', sku: 'TS-CF-1650', category: 'coffee', sub: 'single-origin',
    name: 'Peaberry Micro-Lot Pour-Over', origin: 'BR Hills · 1,650m',
    weight: '250g', weightTier: 'medium', price: 680, mrp: 790, rating: 5.0, reviews: 64,
    badge: 'Coffee', featured: false, mostSelling: false, justForYou: true,
    img: '/projects/trending-streams/assets/products/ts_05.webp',
    notes: 'Hand-sorted rare peaberry lot with bright blood-orange acidity and honeyed finish.',
    variants: [
      { label: '250g Pour-Over', price: 680, mrp: 790 },
      { label: '500g Reserve', price: 1260, mrp: 1490 }
    ]
  },

  // --- 5 TEA PRODUCTS ---
  {
    id: 'ts_06', sku: 'TS-TE-2100', category: 'tea', sub: 'highland',
    name: 'Nilgiri First-Flush Oolong Caddy', origin: 'Coonoor · 2,100m',
    weight: '150g', weightTier: 'small', price: 520, mrp: 650, rating: 4.9, reviews: 132,
    badge: 'Tea', featured: true, mostSelling: true, justForYou: false,
    img: '/projects/trending-streams/assets/products/ts_06.webp',
    notes: 'Frost-plucked whole leaves brewing a crystal amber liquor with orchid and muscatel notes.',
    variants: [
      { label: '150g Gold Caddy', price: 520, mrp: 650 },
      { label: '300g Estate Tin', price: 960, mrp: 1190 }
    ]
  },
  {
    id: 'ts_07', sku: 'TS-TE-ASM7', category: 'tea', sub: 'highland',
    name: 'Upper Assam Golden Tippy CTC', origin: 'Dibrugarh Valley',
    weight: '250g', weightTier: 'medium', price: 390, mrp: 470, rating: 4.8, reviews: 185,
    badge: 'Tea', featured: true, mostSelling: true, justForYou: false,
    img: '/projects/trending-streams/assets/products/ts_07.webp',
    notes: 'Full-bodied malted Assam second-flush pearls crafted for strong morning chai.',
    variants: [
      { label: '250g Caddy', price: 390, mrp: 470 },
      { label: '500g Family Tin', price: 720, mrp: 860 }
    ]
  },
  {
    id: 'ts_08', sku: 'TS-TE-MLB8', category: 'tea', sub: 'spiced',
    name: 'Malabar Cardamom Masala Chai', origin: 'Wayanad & Assam',
    weight: '250g', weightTier: 'medium', price: 360, mrp: 430, rating: 4.9, reviews: 173,
    badge: 'Tea', featured: true, mostSelling: false, justForYou: true,
    img: '/projects/trending-streams/assets/products/ts_08.webp',
    notes: 'Bold Assam leaf blended with freshly crushed Malabar green cardamom, ginger, and clove.',
    variants: [
      { label: '250g Caddy', price: 360, mrp: 430 },
      { label: '500g Refill', price: 660, mrp: 790 }
    ]
  },
  {
    id: 'ts_09', sku: 'TS-TE-DRJ9', category: 'tea', sub: 'highland',
    name: 'Darjeeling Castleton Green Tea', origin: 'Kurseong · 1,750m',
    weight: '100g', weightTier: 'small', price: 640, mrp: 760, rating: 4.9, reviews: 88,
    badge: 'Tea', featured: false, mostSelling: false, justForYou: false,
    img: '/projects/trending-streams/assets/products/ts_09.webp',
    notes: 'Delicate spring-bud whole green leaves with sweet floral aroma and zero astringency.',
    variants: [
      { label: '100g Loose Leaf', price: 640, mrp: 760 },
      { label: '200g Reserve Caddy', price: 1180, mrp: 1420 }
    ]
  },
  {
    id: 'ts_10', sku: 'TS-TE-KSH0', category: 'tea', sub: 'spiced',
    name: 'Kashmiri Saffron Almond Kahwa', origin: 'Pampore Saffron',
    weight: '150g', weightTier: 'small', price: 580, mrp: 690, rating: 4.8, reviews: 79,
    badge: 'Tea', featured: false, mostSelling: false, justForYou: true,
    img: '/projects/trending-streams/assets/products/ts_10.webp',
    notes: 'Aromatic green tea infused with Pampore saffron strands, true cinnamon, and toasted almonds.',
    variants: [
      { label: '150g Infusion Tin', price: 580, mrp: 690 },
      { label: '300g Gift Caddy', price: 1080, mrp: 1290 }
    ]
  },

  // --- 5 SNACKS PRODUCTS ---
  {
    id: 'ts_11', sku: 'TS-SN-W180', category: 'snacks', sub: 'nuts',
    name: 'Malabar Pepper Kiln Cashews', origin: 'Tellicherry Belt',
    weight: '200g', weightTier: 'medium', price: 460, mrp: 560, rating: 4.9, reviews: 164,
    badge: 'Snacks', featured: true, mostSelling: true, justForYou: false,
    img: '/projects/trending-streams/assets/products/ts_11.webp',
    notes: 'Jumbo W180 Malabar cashews slow kiln-roasted without oil and tossed in cracked black pepper.',
    variants: [
      { label: '200g Glass Jar', price: 460, mrp: 560 },
      { label: '400g Estate Jar', price: 850, mrp: 1040 }
    ]
  },
  {
    id: 'ts_12', sku: 'TS-SN-AL12', category: 'snacks', sub: 'nuts',
    name: 'Smoked Hickory Mamra Almonds', origin: 'Highland Pantry',
    weight: '200g', weightTier: 'medium', price: 490, mrp: 590, rating: 4.9, reviews: 129,
    badge: 'Snacks', featured: true, mostSelling: false, justForYou: false,
    img: '/projects/trending-streams/assets/products/ts_12.webp',
    notes: 'Crunchy high-oil Mamra almonds lightly smoked over hickory wood with roasted cumin sea salt.',
    variants: [
      { label: '200g Glass Jar', price: 490, mrp: 590 },
      { label: '400g Estate Jar', price: 910, mrp: 1090 }
    ]
  },
  {
    id: 'ts_13', sku: 'TS-SN-MK13', category: 'snacks', sub: 'crisps',
    name: 'Peri-Peri Roasted Makhana', origin: 'Mithila Harvest',
    weight: '120g', weightTier: 'small', price: 240, mrp: 295, rating: 4.8, reviews: 141,
    badge: 'Snacks', featured: true, mostSelling: false, justForYou: false,
    img: '/projects/trending-streams/assets/products/ts_13.webp',
    notes: 'Slow-popped fox nuts dusted with smoky paprika, roasted cumin, and tangy lime zest.',
    variants: [
      { label: '120g Jar', price: 240, mrp: 295 },
      { label: '240g Twin Pack', price: 440, mrp: 550 }
    ]
  },
  {
    id: 'ts_14', sku: 'TS-SN-RG14', category: 'snacks', sub: 'crisps',
    name: 'Ancient-Grain Ragi Sesame Crisps', origin: 'Deccan Plateau',
    weight: '180g', weightTier: 'small', price: 220, mrp: 270, rating: 4.8, reviews: 92,
    badge: 'Snacks', featured: false, mostSelling: false, justForYou: false,
    img: '/projects/trending-streams/assets/products/ts_14.webp',
    notes: 'Oven-baked stone-ground finger millet crackers studded with roasted sesame and flaxseed.',
    variants: [
      { label: '180g Jar', price: 220, mrp: 270 },
      { label: '360g Pantry Pack', price: 410, mrp: 500 }
    ]
  },
  {
    id: 'ts_15', sku: 'TS-SN-TM15', category: 'snacks', sub: 'nuts',
    name: 'Spiced Pistachio & Berry Trail Mix', origin: 'Estate Reserve',
    weight: '250g', weightTier: 'medium', price: 440, mrp: 530, rating: 4.9, reviews: 118,
    badge: 'Snacks', featured: false, mostSelling: false, justForYou: false,
    img: '/projects/trending-streams/assets/products/ts_15.webp',
    notes: 'Roasted green pistachios, toasted pumpkin seeds, and tart dried cranberries — ideal tea companion.',
    variants: [
      { label: '250g Glass Jar', price: 440, mrp: 530 },
      { label: '500g Family Jar', price: 820, mrp: 990 }
    ]
  }
];

const PROMOS = {
  TREND10:   { label: 'TREND10 (10% off order)', type: 'pct', val: 10 },
  COFFEE250: { label: 'COFFEE250 (₹250 off ₹900+)', type: 'flat', val: 250, min: 900 },
  TEA20:     { label: 'TEA20 (20% off)', type: 'pct', val: 20 },
  SNACKS30:  { label: 'SNACKS30 (15% off)', type: 'pct', val: 15 },
  FREESHIP:  { label: 'FREESHIP (Free Delivery)', type: 'ship', val: 0 }
};

const FREE_SHIP_AT = 999;
const CART_KEY = 'ts_store_cart_v1';
const ORDERS_KEY = 'ts_store_orders_v1';

let cart = loadJSON(CART_KEY, []);
let orders = loadJSON(ORDERS_KEY, [
  {
    id: 'TS-2026-8419',
    date: '08 Dec 2026 · 14:20 IST',
    customer: 'Madhusudhan Rao',
    city: 'Bengaluru 560038',
    payment: 'UPI Instant Pay',
    stage: 2,
    total: 1520,
    items: [
      { name: 'Chikmagalur Single-Estate Arabica', variant: '250g Pouch', qty: 1, price: 540 },
      { name: 'Nilgiri First-Flush Oolong Caddy', variant: '150g Gold Caddy', qty: 1, price: 520 },
      { name: 'Malabar Pepper Kiln Cashews', variant: '200g Glass Jar', qty: 1, price: 460 }
    ]
  }
]);

let activePromo = null;
let selectedWeeklyTab = 'all';
let selectedPayMethod = 'upi';
let selectedBank = 'HDFC Bank';
let spotVariantIdx = 0;
const wishlist = new Set();

function loadJSON(key, fb) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fb;
  } catch { return fb; }
}

function saveJSON(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}

function getProd(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function getQty(id) {
  return cart.filter((c) => c.id === id).reduce((s, c) => s + c.qty, 0);
}

function formatINR(n) {
  return '₹' + Math.round(n).toLocaleString('en-IN');
}

function showToast(msg) {
  const el = document.getElementById('tsToast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('is-visible');
  clearTimeout(window.__tsToastTimer);
  window.__tsToastTimer = setTimeout(() => el.classList.remove('is-visible'), 2600);
}

/* ============================================================================
   SIGNATURE aa.mp4 PARABOLIC FLY-TO-CART ANIMATION (#07 -> #08 -> #09)
   ============================================================================ */
function launchFlyToCart(sourceEl) {
  const cartBtn = document.getElementById('headerCartBtn');
  if (!sourceEl || !cartBtn) return;

  const srcRect = sourceEl.getBoundingClientRect();
  const dstRect = cartBtn.getBoundingClientRect();
  if (!srcRect.width || !dstRect.width) return;

  const ghost = document.createElement('img');
  ghost.src = sourceEl.src;
  ghost.className = 'ts-fly-ghost';
  ghost.style.left = `${srcRect.left + srcRect.width * 0.5 - 36}px`;
  ghost.style.top = `${srcRect.top + srcRect.height * 0.5 - 36}px`;
  document.body.appendChild(ghost);

  const sx = srcRect.left + srcRect.width * 0.5 - 36;
  const sy = srcRect.top + srcRect.height * 0.5 - 36;
  const ex = dstRect.left + dstRect.width * 0.5 - 36;
  const ey = dstRect.top + dstRect.height * 0.5 - 36;
  // High parabolic arc apex matching aa.mp4 #08!
  const cx = (sx + ex) * 0.5;
  const cy = Math.min(sy, ey) - Math.min(180, Math.abs(sy - ey) * 0.35 + 70);

  const start = performance.now();
  const dur = 580;

  function step(now) {
    const t = Math.min(1, (now - start) / dur);
    const e = 1 - Math.pow(1 - t, 3);
    const inv = 1 - e;
    const x = inv * inv * sx + 2 * inv * e * cx + e * e * ex;
    const y = inv * inv * sy + 2 * inv * e * cy + e * e * ey;
    const scale = 1.08 - e * 0.78;
    const rot = e * 22;

    ghost.style.transform = `translate3d(${(x - sx).toFixed(1)}px, ${(y - sy).toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotate(${rot.toFixed(1)}deg)`;
    ghost.style.opacity = t > 0.82 ? String(Math.max(0, 1 - (t - 0.82) / 0.18)) : '1';

    if (t < 1) {
      requestAnimationFrame(step);
    } else {
      ghost.remove();
      cartBtn.classList.remove('is-bouncing');
      void cartBtn.offsetWidth;
      cartBtn.classList.add('is-bouncing');
    }
  }
  requestAnimationFrame(step);
}

/* ============================================================================
   CART OPERATIONS & LIVE SYNCHRONIZATION ACROSS ALL GRIDS
   ============================================================================ */
function addItem(id, vIdx = 0, flyFromEl = null, silent = false) {
  const p = getProd(id);
  if (!p) return;
  const v = p.variants[vIdx] || p.variants[0];
  const key = `${id}__${vIdx}`;
  const ex = cart.find((c) => c.key === key);
  if (ex) ex.qty += 1;
  else cart.push({ key, id, name: p.name, variant: v.label, price: v.price, img: p.img, qty: 1 });

  saveJSON(CART_KEY, cart);
  if (flyFromEl) launchFlyToCart(flyFromEl);
  syncAllQtyUI();
  renderCart();
  if (!silent) showToast(`${p.name} added to basket`);
}

function deltaProduct(id, delta, flyFromEl = null) {
  // Prefer adjusting the primary variant or latest added entry for this product
  const idx = cart.findIndex((c) => c.id === id);
  if (idx === -1) {
    if (delta > 0) addItem(id, 0, flyFromEl);
    return;
  }
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  else if (delta > 0 && flyFromEl) launchFlyToCart(flyFromEl);

  saveJSON(CART_KEY, cart);
  syncAllQtyUI();
  renderCart();
}

function deltaCartKey(key, delta) {
  const idx = cart.findIndex((c) => c.key === key);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  saveJSON(CART_KEY, cart);
  syncAllQtyUI();
  renderCart();
}

function calcTotals() {
  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  let discount = 0;
  let freeShipOverride = false;

  if (activePromo && PROMOS[activePromo]) {
    const pr = PROMOS[activePromo];
    if (pr.type === 'pct') discount = Math.round(subtotal * (pr.val / 100));
    else if (pr.type === 'flat' && subtotal >= (pr.min || 0)) discount = pr.val;
    else if (pr.type === 'ship') freeShipOverride = true;
  }

  const net = Math.max(0, subtotal - discount);
  const shipping = net === 0 || net >= FREE_SHIP_AT || freeShipOverride ? 0 : 79;
  const gst = Math.round(net * 0.05);
  const total = net + shipping + gst;
  return { subtotal, discount, shipping, gst, total };
}

/* ============================================================================
   PRODUCT CARD TEMPLATE & MORPHING "+" <-> "(-) 1 (+)" PILL RENDERER
   ============================================================================ */
function qtyControlHTML(id) {
  const q = getQty(id);
  if (q <= 0) {
    return `
      <button type="button" class="ts-add-pill" data-card-add="${id}" aria-label="Add to basket">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
      </button>
    `;
  }
  return `
    <div class="ts-stepper-pill">
      <button type="button" class="ts-step-btn" data-card-dec="${id}" aria-label="Decrease quantity">&minus;</button>
      <span class="ts-step-val">${q}</span>
      <button type="button" class="ts-step-btn" data-card-inc="${id}" aria-label="Increase quantity">+</button>
    </div>
  `;
}

function productCardHTML(p, staggerIdx = -1) {
  const delayStyle = staggerIdx >= 0 ? `style="animation-delay:${staggerIdx * 55}ms"` : '';
  const staggerCls = staggerIdx >= 0 ? 'is-stagger-in' : '';
  return `
    <article class="ts-prod-card ${staggerCls}" data-prod-id="${p.id}" ${delayStyle}>
      <span class="ts-prod-cat-dot">${p.badge}</span>
      <button type="button" class="ts-prod-img-btn" data-open-pdp="${p.id}" aria-label="View ${p.name}">
        <img src="${p.img}" alt="${p.name}" class="ts-prod-img" loading="lazy" />
      </button>
      <button type="button" class="ts-prod-name-btn" data-open-pdp="${p.id}">${p.name}</button>
      <div class="ts-prod-weight">${p.weight} · ${p.origin.split('·')[0].trim()}</div>
      <div class="ts-prod-price">₹${p.price}<sup>.00</sup></div>
      <div class="ts-qty-slot" data-qty-slot="${p.id}">
        ${qtyControlHTML(p.id)}
      </div>
    </article>
  `;
}

function wireProductGrid(container) {
  if (!container) return;
  container.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-card-add]');
    if (addBtn) {
      const id = addBtn.dataset.cardAdd;
      const card = addBtn.closest('.ts-prod-card');
      const img = card ? card.querySelector('.ts-prod-img') : null;
      addItem(id, 0, img);
      return;
    }

    const incBtn = e.target.closest('[data-card-inc]');
    if (incBtn) {
      const id = incBtn.dataset.cardInc;
      const card = incBtn.closest('.ts-prod-card');
      const img = card ? card.querySelector('.ts-prod-img') : null;
      deltaProduct(id, 1, img);
      return;
    }

    const decBtn = e.target.closest('[data-card-dec]');
    if (decBtn) {
      deltaProduct(decBtn.dataset.cardDec, -1);
      return;
    }

    const pdpTrigger = e.target.closest('[data-open-pdp]');
    if (pdpTrigger) {
      openPdpModal(pdpTrigger.dataset.openPdp);
    }
  });
}

function syncAllQtyUI() {
  const totalCount = cart.reduce((s, c) => s + c.qty, 0);
  const badge = document.getElementById('headerCartCount');
  if (badge) badge.textContent = String(totalCount);

  document.querySelectorAll('[data-qty-slot]').forEach((slot) => {
    const id = slot.dataset.qtySlot;
    slot.innerHTML = qtyControlHTML(id);
  });
}

/* ============================================================================
   RENDER ALL STORE SECTIONS (100% COFFEE, TEA & SNACKS ONLY)
   ============================================================================ */
function renderPrimaryGrids() {
  // 1. "You might need" (10 curated Coffee, Tea & Snacks items in 5x2 grid matching aa.mp4)
  const ymnIds = ['ts_01', 'ts_06', 'ts_11', 'ts_02', 'ts_08', 'ts_12', 'ts_03', 'ts_07', 'ts_13', 'ts_04'];
  const ymn = document.getElementById('youMightNeedGrid');
  if (ymn) {
    ymn.innerHTML = ymnIds.map((id) => productCardHTML(getProd(id))).join('');
    wireProductGrid(ymn);
  }

  // 2. "Most selling products" (5 top sellers)
  const ms = document.getElementById('mostSellingGrid');
  if (ms) {
    const list = PRODUCTS.filter((p) => p.mostSelling).slice(0, 5);
    ms.innerHTML = list.map((p) => productCardHTML(p)).join('');
    wireProductGrid(ms);
  }

  // 3. "Just for you" (5 recommended blends & snacks)
  const jfy = document.getElementById('justForYouGrid');
  if (jfy) {
    const list = [getProd('ts_05'), getProd('ts_09'), getProd('ts_15'), getProd('ts_10'), getProd('ts_14')];
    jfy.innerHTML = list.map((p) => productCardHTML(p)).join('');
    wireProductGrid(jfy);
  }
}

/* ============================================================================
   WEEKLY BEST SELLING ITEMS — STAGGERED TAB CASCADE (Exact aa.mp4 #33-#37)
   ============================================================================ */
function renderWeeklyBest(tabKey) {
  selectedWeeklyTab = tabKey;
  const grid = document.getElementById('weeklyBestGrid');
  if (!grid) return;

  let list = PRODUCTS;
  if (tabKey === 'coffee' || tabKey === 'tea' || tabKey === 'snacks') {
    list = PRODUCTS.filter((p) => p.category === tabKey);
  } else if (tabKey === 'filter') {
    list = PRODUCTS.filter((p) => p.sub === 'filter' || p.category === 'coffee').slice(0, 5);
  } else if (tabKey === 'spiced') {
    list = PRODUCTS.filter((p) => p.sub === 'spiced' || p.category === 'tea').slice(0, 5);
  } else if (tabKey === 'nuts') {
    list = PRODUCTS.filter((p) => p.sub === 'nuts' || p.category === 'snacks').slice(0, 5);
  } else {
    list = [getProd('ts_02'), getProd('ts_06'), getProd('ts_11'), getProd('ts_03'), getProd('ts_12')];
  }

  grid.innerHTML = list.slice(0, 5).map((p, i) => productCardHTML(p, i)).join('');
}

function initWeeklyTabs() {
  const wrap = document.getElementById('weeklyTabs');
  const grid = document.getElementById('weeklyBestGrid');
  wireProductGrid(grid);
  renderWeeklyBest('all');

  if (!wrap) return;
  wrap.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-wtab]');
    if (!btn) return;
    wrap.querySelectorAll('[data-wtab]').forEach((b) => {
      const act = b === btn;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-selected', String(act));
    });
    renderWeeklyBest(btn.dataset.wtab);
  });
}

/* ============================================================================
   ALL CATEGORY INTERACTIVE MULTI-FILTER EXPLORER (Exact aa.mp4 #55-#61)
   ============================================================================ */
function renderAllCategoryGrid() {
  const grid = document.getElementById('allCategoryGrid');
  const headingSpan = document.getElementById('allCatHeadingSpan');
  const countEl = document.getElementById('allCatCount');
  if (!grid) return;

  const cat = document.getElementById('filterCatSelect')?.value || 'all';
  const price = document.getElementById('filterPriceSelect')?.value || 'all';
  const rating = document.getElementById('filterRatingSelect')?.value || 'all';
  const weight = document.getElementById('filterWeightSelect')?.value || 'all';
  const sort = document.getElementById('filterSortSelect')?.value || 'featured';

  let list = PRODUCTS.filter((p) => {
    if (cat !== 'all' && p.category !== cat) return false;
    if (price === 'under400' && p.price >= 400) return false;
    if (price === '400to550' && (p.price < 400 || p.price > 550)) return false;
    if (price === 'over550' && p.price <= 550) return false;
    if (rating !== 'all' && p.rating < Number(rating)) return false;
    if (weight !== 'all' && p.weightTier !== weight) return false;
    return true;
  });

  if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
  else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
  else if (sort === 'rating') list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);

  const labelMap = { all: 'All category', coffee: 'Coffee', tea: 'Highland Tea', snacks: 'Artisan Snacks' };
  if (headingSpan) headingSpan.textContent = labelMap[cat] || 'All category';
  if (countEl) countEl.textContent = `Showing ${list.length} Coffee, Tea & Snacks ${list.length === 1 ? 'lot' : 'lots'}`;

  if (!list.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;background:#FFFFFF;border-radius:16px;padding:36px;text-align:center;color:var(--ink-muted);">No items matched those filters. Click <strong>Reset filters</strong> to browse all 15 lots.</div>`;
    return;
  }

  grid.innerHTML = list.map((p, i) => productCardHTML(p, i % 5)).join('');
}

function jumpToCategory(cat = 'all') {
  const sel = document.getElementById('filterCatSelect');
  if (sel) sel.value = cat;
  renderAllCategoryGrid();
  const target = document.getElementById('all-categories');
  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function initAllCategoryFilters() {
  const grid = document.getElementById('allCategoryGrid');
  wireProductGrid(grid);
  renderAllCategoryGrid();

  ['filterCatSelect', 'filterPriceSelect', 'filterRatingSelect', 'filterWeightSelect', 'filterSortSelect'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', renderAllCategoryGrid);
  });

  const resetBtn = document.getElementById('resetFiltersBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      document.getElementById('filterCatSelect').value = 'all';
      document.getElementById('filterPriceSelect').value = 'all';
      document.getElementById('filterRatingSelect').value = 'all';
      document.getElementById('filterWeightSelect').value = 'all';
      document.getElementById('filterSortSelect').value = 'featured';
      renderAllCategoryGrid();
    });
  }
}

/* ============================================================================
   INLINE FEATURED DEAL SHOWCASE (#21-#28: 4-Angle Switcher + Countdown + Buy)
   ============================================================================ */
function initFeaturedDealShowcase() {
  const mainImg = document.getElementById('spotMainImg');
  const thumbs = document.getElementById('spotThumbs');
  const barFill = document.getElementById('spotBarFill');
  const varsWrap = document.getElementById('spotVariants');
  const priceEl = document.getElementById('spotPrice');
  const mrpEl = document.getElementById('spotMrp');
  const addBtn = document.getElementById('spotAddBasketBtn');
  const buyBtn = document.getElementById('spotBuyNowBtn');
  const wishBtn = document.getElementById('spotWishlistBtn');
  const prod = getProd('ts_01');

  if (thumbs && mainImg) {
    thumbs.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-spot-src]');
      if (!btn) return;
      const src = btn.dataset.spotSrc;
      const idx = Number(btn.dataset.spotIdx || 0);
      thumbs.querySelectorAll('.ts-pdp-thumb').forEach((t) => {
        const act = t === btn;
        t.classList.toggle('is-active', act);
        t.setAttribute('aria-selected', String(act));
      });
      if (barFill) barFill.style.transform = `translateX(${idx * 100}%)`;
      mainImg.classList.add('is-swapping');
      setTimeout(() => {
        mainImg.src = src;
        mainImg.classList.remove('is-swapping');
      }, 150);
    });
  }

  if (varsWrap && prod) {
    varsWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-v-idx]');
      if (!btn) return;
      spotVariantIdx = Number(btn.dataset.vIdx);
      varsWrap.querySelectorAll('.ts-var-pill').forEach((b) => b.classList.toggle('is-active', b === btn));
      const v = prod.variants[spotVariantIdx];
      if (priceEl) priceEl.innerHTML = `₹${v.price}<sup>.00</sup>`;
      if (mrpEl) mrpEl.textContent = `₹${v.mrp}.00`;
    });
  }

  if (addBtn) {
    addBtn.addEventListener('click', () => addItem('ts_01', spotVariantIdx, mainImg));
  }
  if (buyBtn) {
    buyBtn.addEventListener('click', () => {
      addItem('ts_01', spotVariantIdx, null, true);
      openCheckoutModal();
    });
  }
  if (wishBtn) {
    wishBtn.addEventListener('click', () => {
      const has = wishlist.has('ts_01');
      if (has) wishlist.delete('ts_01'); else wishlist.add('ts_01');
      wishBtn.classList.toggle('is-wished', !has);
      showToast(has ? 'Removed from wishlist' : 'Saved Chikmagalur Arabica to wishlist');
    });
  }

  // Live ticking countdown clock matching aa.mp4 #21-#28
  const clockEl = document.getElementById('dealCountdown');
  if (clockEl) {
    let rem = 4 * 86400 + 18 * 3600 + 42 * 60 + 19;
    const renderClock = () => {
      const d = Math.floor(rem / 86400);
      const h = Math.floor((rem % 86400) / 3600);
      const m = Math.floor((rem % 3600) / 60);
      const s = rem % 60;
      const p2 = (n) => String(n).padStart(2, '0');
      clockEl.textContent = `${p2(d)} : ${p2(h)} : ${p2(m)} : ${p2(s)}`;
      rem = Math.max(0, rem - 1);
    };
    renderClock();
    setInterval(renderClock, 1000);
  }
}

/* ============================================================================
   DYNAMIC PRODUCT DETAIL MODAL (Click Any Card -> Full Interactive PDP)
   ============================================================================ */
function openPdpModal(id) {
  const p = getProd(id);
  const body = document.getElementById('pdpModalBody');
  if (!p || !body) return;

  let chosenV = 0;
  const render = () => {
    const v = p.variants[chosenV];
    body.innerHTML = `
      <div style="background:radial-gradient(circle at 50% 54%, #FFF5EC 0%, #FAF7F4 74%);border-radius:18px;padding:28px;display:flex;align-items:center;justify-content:center;min-height:290px;">
        <img id="modalPdpImg" src="${p.img}" alt="${p.name}" style="max-height:260px;object-fit:contain;" />
      </div>
      <div>
        <span class="ts-prod-cat-dot" style="position:static;display:inline-block;">${p.badge} · ${p.origin}</span>
        <h3 style="margin:10px 0 0;font-family:var(--font-display);font-size:1.7rem;line-height:1.15;">${p.name}</h3>
        <div class="ts-pdp-rating" style="margin-top:8px;">
          <strong style="color:var(--orange-deep);">${p.rating} ★</strong>
          <span>(${p.reviews} verified orders) · <span class="font-mono">${p.sku}</span></span>
        </div>
        <div class="ts-pdp-price-row" style="margin-top:14px;">
          <span class="ts-pdp-price font-mono">₹${v.price}<sup>.00</sup></span>
          <span class="ts-pdp-mrp font-mono">₹${v.mrp}.00</span>
        </div>
        <p style="margin:12px 0 0;font-size:13.5px;color:var(--ink-muted);line-height:1.6;">${p.notes}</p>
        <div class="ts-variant-group">
          ${p.variants.map((vr, i) => `<button type="button" class="ts-var-pill ${i === chosenV ? 'is-active' : ''}" data-mpv="${i}">${vr.label}</button>`).join('')}
        </div>
        <div class="ts-pdp-actions">
          <button type="button" class="ts-btn-outline" id="modalAddBtn">Add to basket</button>
          <button type="button" class="ts-btn-orange" id="modalBuyBtn">Buy now · Instant Pay</button>
        </div>
      </div>
    `;

    body.querySelectorAll('[data-mpv]').forEach((b) => b.addEventListener('click', () => {
      chosenV = Number(b.dataset.mpv);
      render();
    }));
    body.querySelector('#modalAddBtn')?.addEventListener('click', () => {
      addItem(p.id, chosenV, body.querySelector('#modalPdpImg'));
      closeAllOverlays();
    });
    body.querySelector('#modalBuyBtn')?.addEventListener('click', () => {
      addItem(p.id, chosenV, null, true);
      openCheckoutModal();
    });
  };
  render();
  openOverlay('pdpModal');
}

/* ============================================================================
   HEADER LIVE SEARCH DROPDOWN
   ============================================================================ */
function initSearch() {
  const input = document.getElementById('headerSearchInput');
  const form = document.getElementById('headerSearchForm');
  const drop = document.getElementById('searchDropdown');
  if (!input || !drop) return;

  function renderHits(q) {
    const clean = q.trim().toLowerCase();
    if (!clean) { drop.classList.remove('is-open'); return; }
    const hits = PRODUCTS.filter((p) =>
      p.name.toLowerCase().includes(clean) ||
      p.category.includes(clean) ||
      p.notes.toLowerCase().includes(clean) ||
      p.origin.toLowerCase().includes(clean)
    ).slice(0, 6);

    if (!hits.length) {
      drop.innerHTML = `<div style="padding:14px;font-size:13px;color:var(--ink-muted);">No Coffee, Tea, or Snacks matched "${q}"</div>`;
    } else {
      drop.innerHTML = hits.map((p) => `
        <button type="button" class="ts-search-hit" data-hit-id="${p.id}">
          <img src="${p.img}" alt="${p.name}" />
          <div style="flex:1;min-width:0;">
            <div style="font-size:13.5px;font-weight:600;">${p.name}</div>
            <div style="font-size:11.5px;color:var(--ink-muted);">${p.badge} · ${p.weight}</div>
          </div>
          <span class="font-mono" style="font-size:13px;font-weight:600;color:var(--orange-deep);">₹${p.price}</span>
        </button>
      `).join('');
    }
    drop.classList.add('is-open');
  }

  input.addEventListener('input', () => renderHits(input.value));
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    renderHits(input.value);
  });
  drop.addEventListener('click', (e) => {
    const hit = e.target.closest('[data-hit-id]');
    if (!hit) return;
    drop.classList.remove('is-open');
    input.value = '';
    openPdpModal(hit.dataset.hitId);
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.ts-search-wrap')) drop.classList.remove('is-open');
  });
}

/* ============================================================================
   CART DRAWER, MULTI-RAIL PAYMENT CHECKOUT & ORDER MANAGEMENT
   ============================================================================ */
function renderCart() {
  const list = document.getElementById('cartItemsList');
  const countLabel = document.getElementById('cartCountLabel');
  const shipMsg = document.getElementById('cartShipMsg');
  const shipFill = document.getElementById('cartShipFill');
  const promoBadge = document.getElementById('activePromoBadge');

  const count = cart.reduce((s, c) => s + c.qty, 0);
  if (countLabel) countLabel.textContent = `${count} ${count === 1 ? 'item' : 'items'}`;

  const t = calcTotals();
  const rem = Math.max(0, FREE_SHIP_AT - (t.subtotal - t.discount));
  const pct = Math.min(100, Math.round(((t.subtotal - t.discount) / FREE_SHIP_AT) * 100));

  if (shipMsg) {
    shipMsg.textContent = (count > 0 && t.shipping === 0)
      ? 'Complimentary pan-India express delivery unlocked!'
      : `Add ${formatINR(rem)} more for complimentary pan-India delivery`;
  }
  if (shipFill) shipFill.style.width = `${t.shipping === 0 && count > 0 ? 100 : pct}%`;

  if (promoBadge) {
    if (activePromo && PROMOS[activePromo]) {
      promoBadge.style.display = 'block';
      promoBadge.textContent = `Applied: ${PROMOS[activePromo].label}`;
    } else {
      promoBadge.style.display = 'none';
    }
  }

  if (list) {
    if (!cart.length) {
      list.innerHTML = `<div style="padding:36px 0;text-align:center;color:var(--ink-muted);font-size:14px;">Your Trending Streams basket is empty.<br/>Tap <strong>+</strong> on any Coffee, Tea, or Snack to start.</div>`;
    } else {
      list.innerHTML = cart.map((item) => `
        <div class="ts-cart-row">
          <img src="${item.img}" alt="${item.name}" />
          <div style="flex:1;min-width:0;">
            <div style="font-size:13.5px;font-weight:600;color:var(--ink);">${item.name}</div>
            <div style="font-size:11.5px;color:var(--ink-muted);">${item.variant}</div>
            <div style="margin-top:8px;display:flex;align-items:center;justify-content:space-between;">
              <div style="display:inline-flex;align-items:center;gap:8px;background:var(--bg-soft);border-radius:99px;padding:3px 8px;">
                <button type="button" data-cdec="${item.key}" style="border:none;background:none;font-size:15px;font-weight:700;cursor:pointer;color:var(--orange-deep);">&minus;</button>
                <span class="font-mono" style="font-size:12.5px;font-weight:600;min-width:16px;text-align:center;">${item.qty}</span>
                <button type="button" data-cinc="${item.key}" style="border:none;background:none;font-size:15px;font-weight:700;cursor:pointer;color:var(--orange-deep);">+</button>
              </div>
              <span class="font-mono" style="font-size:13.5px;font-weight:600;">${formatINR(item.price * item.qty)}</span>
            </div>
          </div>
        </div>
      `).join('');

      list.querySelectorAll('[data-cdec]').forEach((b) => b.addEventListener('click', () => deltaCartKey(b.dataset.cdec, -1)));
      list.querySelectorAll('[data-cinc]').forEach((b) => b.addEventListener('click', () => deltaCartKey(b.dataset.cinc, 1)));
    }
  }

  document.getElementById('cartSubVal').textContent = formatINR(t.subtotal);
  document.getElementById('cartDiscRow').style.display = t.discount > 0 ? 'flex' : 'none';
  document.getElementById('cartDiscVal').textContent = `-${formatINR(t.discount)}`;
  document.getElementById('cartShipVal').textContent = t.shipping === 0 ? 'Free' : formatINR(t.shipping);
  document.getElementById('cartGstVal').textContent = formatINR(t.gst);
  document.getElementById('cartTotalVal').textContent = formatINR(t.total);

  const chkCount = document.getElementById('chkItemCount');
  const chkTotal = document.getElementById('chkPayTotal');
  if (chkCount) chkCount.textContent = `${count} ${count === 1 ? 'item' : 'items'}`;
  if (chkTotal) chkTotal.textContent = formatINR(t.total);
}

function renderOrders() {
  const body = document.getElementById('ordersListBody');
  if (!body) return;

  const stages = ['Confirmed', 'Packed', 'Dispatched', 'Delivered'];
  body.innerHTML = orders.map((o) => `
    <div class="ts-order-card">
      <div style="display:flex;justify-content:space-between;align-items:baseline;">
        <span class="font-mono" style="font-weight:700;font-size:13.5px;color:var(--orange-deep);">${o.id}</span>
        <span style="font-size:11.5px;color:var(--ink-muted);">${o.date}</span>
      </div>
      <div style="font-size:12.5px;margin-top:6px;color:var(--ink);">
        <strong>${o.customer}</strong> · ${o.city}
      </div>
      <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">Payment: ${o.payment}</div>
      <div style="margin-top:10px;padding-top:8px;border-top:1px dashed var(--border);display:flex;flex-direction:column;gap:4px;font-size:12px;">
        ${o.items.map((it) => `<div style="display:flex;justify-content:space-between;"><span>${it.qty}× ${it.name} (${it.variant})</span><span class="font-mono">${formatINR(it.price * it.qty)}</span></div>`).join('')}
      </div>
      <div style="margin-top:8px;display:flex;justify-content:space-between;font-weight:700;font-size:13.5px;">
        <span>Total Paid</span>
        <span class="font-mono">${formatINR(o.total)}</span>
      </div>
      <div class="ts-order-steps">
        ${stages.map((st, idx) => `<div class="ts-order-step ${idx <= o.stage ? 'is-done' : ''}">${st}</div>`).join('')}
      </div>
    </div>
  `).join('');
}

function openOverlay(id) {
  closeAllOverlays();
  document.getElementById('tsBackdrop')?.classList.add('is-open');
  const el = document.getElementById(id);
  if (el) {
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
  }
}

function closeAllOverlays() {
  document.getElementById('tsBackdrop')?.classList.remove('is-open');
  ['navDrawer', 'cartDrawer', 'ordersDrawer', 'pdpModal', 'checkoutModal'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.classList.remove('is-open');
      el.setAttribute('aria-hidden', 'true');
    }
  });
}

function openCheckoutModal() {
  if (!cart.length) {
    showToast('Add at least one Coffee, Tea, or Snack to checkout');
    return;
  }
  renderCart();
  document.getElementById('chkErrorMsg').textContent = '';
  openOverlay('checkoutModal');
}

function initCheckoutAndOverlays() {
  document.getElementById('tsBackdrop')?.addEventListener('click', closeAllOverlays);
  document.querySelectorAll('[data-close-overlay]').forEach((b) => b.addEventListener('click', closeAllOverlays));

  document.getElementById('menuToggleBtn')?.addEventListener('click', () => openOverlay('navDrawer'));
  document.getElementById('headerCartBtn')?.addEventListener('click', () => { renderCart(); openOverlay('cartDrawer'); });
  document.getElementById('footerCartBtn')?.addEventListener('click', () => { renderCart(); openOverlay('cartDrawer'); });

  const openOrders = () => { renderOrders(); openOverlay('ordersDrawer'); };
  document.getElementById('headerOrdersBtn')?.addEventListener('click', openOrders);
  document.getElementById('footerOrdersBtn')?.addEventListener('click', openOrders);
  document.getElementById('navTrackOrderBtn')?.addEventListener('click', openOrders);
  document.getElementById('bannerTrackOrdersBtn')?.addEventListener('click', openOrders);

  document.getElementById('proceedCheckoutBtn')?.addEventListener('click', openCheckoutModal);

  // Promo form
  document.getElementById('promoForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = document.getElementById('promoInput');
    const code = (inp?.value || '').trim().toUpperCase();
    if (!code || !PROMOS[code]) {
      showToast('Try TREND10, COFFEE250, TEA20, SNACKS30, or FREESHIP');
      return;
    }
    activePromo = code;
    renderCart();
    showToast(`Promo ${code} applied!`);
  });

  // Payment method tabs
  const tabsWrap = document.getElementById('payMethodTabs');
  tabsWrap?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-pay]');
    if (!btn) return;
    selectedPayMethod = btn.dataset.pay;
    tabsWrap.querySelectorAll('[data-pay]').forEach((b) => b.classList.toggle('is-active', b === btn));
    ['upi', 'card', 'netbanking', 'cod'].forEach((k) => {
      const panel = document.getElementById(`payPanel${k[0].toUpperCase() + k.slice(1)}`);
      if (panel) panel.classList.toggle('is-active', k === selectedPayMethod);
    });
  });

  // Bank selector
  document.getElementById('bankPills')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-bank]');
    if (!btn) return;
    selectedBank = btn.dataset.bank;
    document.querySelectorAll('#bankPills .ts-bank-pill').forEach((b) => b.classList.toggle('is-active', b === btn));
  });

  // Auto-format card input
  const cardInput = document.getElementById('chkCardNum');
  cardInput?.addEventListener('input', () => {
    const digits = cardInput.value.replace(/\D/g, '').slice(0, 16);
    cardInput.value = digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  });

  // Checkout submit
  const form = document.getElementById('checkoutForm');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const errEl = document.getElementById('chkErrorMsg');
    const name = document.getElementById('chkName').value.trim();
    const phone = document.getElementById('chkPhone').value.trim();
    const email = document.getElementById('chkEmail').value.trim();
    const addr = document.getElementById('chkAddress').value.trim();
    const city = document.getElementById('chkCity').value.trim();
    const pin = document.getElementById('chkPin').value.trim();

    if (!name || !phone || !email || !addr || !city || pin.length < 6) {
      errEl.textContent = 'Please complete all delivery address fields (6-digit PIN required).';
      return;
    }

    if (selectedPayMethod === 'upi') {
      const upi = document.getElementById('chkUpiId').value.trim();
      if (!upi.includes('@')) { errEl.textContent = 'Enter a valid UPI ID (e.g. name@okhdfcbank).'; return; }
    } else if (selectedPayMethod === 'card') {
      const num = document.getElementById('chkCardNum').value.replace(/\s/g, '');
      const exp = document.getElementById('chkCardExp').value.trim();
      const cvv = document.getElementById('chkCardCvv').value.trim();
      if (num.length < 15 || !exp.includes('/') || cvv.length < 3) {
        errEl.textContent = 'Enter a valid 16-digit card number, MM/YY expiry, and CVV.';
        return;
      }
    }

    errEl.textContent = '';
    const submitBtn = document.getElementById('placeOrderSubmitBtn');
    const origText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Authorizing payment...</span>';

    setTimeout(() => {
      const t = calcTotals();
      const payLabel = selectedPayMethod === 'upi'
        ? `UPI (${document.getElementById('chkUpiId').value.trim()})`
        : selectedPayMethod === 'card'
          ? `Card •••• ${document.getElementById('chkCardNum').value.slice(-4)}`
          : selectedPayMethod === 'netbanking'
            ? `NetBanking (${selectedBank})`
            : 'Cash on Delivery';

      const newOrder = {
        id: `TS-2026-${Math.floor(1000 + Math.random() * 8999)}`,
        date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) + ' · Just now',
        customer: name,
        city: `${city} ${pin}`,
        payment: payLabel,
        stage: 0,
        total: t.total,
        items: cart.map((c) => ({ name: c.name, variant: c.variant, qty: c.qty, price: c.price }))
      };

      orders.unshift(newOrder);
      saveJSON(ORDERS_KEY, orders);
      cart = [];
      activePromo = null;
      saveJSON(CART_KEY, cart);

      submitBtn.disabled = false;
      submitBtn.innerHTML = origText;

      syncAllQtyUI();
      renderCart();
      renderOrders();
      openOverlay('ordersDrawer');
      showToast(`Order ${newOrder.id} confirmed!`);
    }, 950);
  });
}

/* ============================================================================
   GLOBAL QUICK-ACTION WIRING + LENIS & GSAP SCROLL REVEALS
   ============================================================================ */
function initGlobalActionsAndMotion() {
  // Quick category tiles & Featured houses
  document.querySelectorAll('[data-jump-cat]').forEach((el) => {
    el.addEventListener('click', () => jumpToCategory(el.dataset.jumpCat));
  });
  document.querySelectorAll('[data-open-all]').forEach((el) => {
    el.addEventListener('click', () => jumpToCategory(el.dataset.openAll));
  });
  document.querySelectorAll('[data-nav-cat]').forEach((el) => {
    el.addEventListener('click', () => { closeAllOverlays(); jumpToCategory(el.dataset.navCat); });
  });
  document.getElementById('seeAllTileBtn')?.addEventListener('click', () => jumpToCategory('all'));
  document.getElementById('heroExploreBtn')?.addEventListener('click', () => jumpToCategory('all'));

  // Promo cards auto-apply promo + jump to category
  document.querySelectorAll('[data-apply-promo]').forEach((el) => {
    el.addEventListener('click', () => {
      const code = el.dataset.applyPromo;
      activePromo = code;
      renderCart();
      showToast(`Promo ${code} unlocked in your basket!`);
      jumpToCategory(el.dataset.promoCat || 'all');
    });
  });

  // Wide banner 3-Category Tasting Box quick-add (1 Coffee + 1 Tea + 1 Snack!)
  document.getElementById('bannerQuickBundleBtn')?.addEventListener('click', () => {
    addItem('ts_01', 0, null, true);
    addItem('ts_06', 0, null, true);
    addItem('ts_11', 0, null, true);
    activePromo = 'TREND10';
    renderCart();
    openOverlay('cartDrawer');
    showToast('Coffee, Tea & Snacks Tasting Box added with TREND10!');
  });

  document.getElementById('footerWholesaleBtn')?.addEventListener('click', () => {
    showToast('Wholesale & B2B desk: orders@trendingstreams.in · Min 25kg lots');
  });
  document.getElementById('footerHelpBtn')?.addEventListener('click', () => {
    showToast('Support desk live Mon–Sat 9am–8pm IST · Instant order tracking enabled');
  });

  // Smooth Lenis + GSAP ScrollTrigger choreography (matching aa.mp4 buttery scroll glide!)
  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);

    document.querySelectorAll('.ts-section, .ts-perks-band').forEach((sec) => {
      window.gsap.from(sec, {
        y: 26,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: sec, start: 'top 88%', once: true }
      });
    });

    // Subtle parallax on Hero Tote Bag
    const bag = document.querySelector('.ts-hero-bag-img');
    if (bag) {
      window.gsap.to(bag, {
        yPercent: 7,
        ease: 'none',
        scrollTrigger: { trigger: '.ts-hero-card', start: 'top top', end: 'bottom top', scrub: true }
      });
    }
  }

  if (window.Lenis) {
    const lenis = new window.Lenis({ duration: 1.05, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    if (window.gsap && window.ScrollTrigger) {
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add((t) => lenis.raf(t * 1000));
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }
}

function boot() {
  renderPrimaryGrids();
  initWeeklyTabs();
  initAllCategoryFilters();
  initFeaturedDealShowcase();
  initSearch();
  initCheckoutAndOverlays();
  initGlobalActionsAndMotion();
  syncAllQtyUI();
  renderCart();
  renderOrders();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
