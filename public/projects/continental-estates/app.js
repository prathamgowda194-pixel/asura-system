/**
 * ============================================================================
 * CONTINENTAL ESTATES — SHOPIFY-READY E-COMMERCE APPLICATION ENGINE
 * ============================================================================
 * Full client-side commerce showcase for Trending Streams / Continental Estates:
 *   - 4 Hero Interactive Harvest Presets synced with Three.js 3D Vessel Stage
 *   - 12 Curated Estate SKUs (Coffee, Tea, Honey, Snacks) with weight variants
 *   - Instant category filtering, live search, sorting & Quick-View modal
 *   - Interactive 4-Piece Estate Hamper Builder (15% automatic bundle discount)
 *   - Persistent localStorage Shopping Cart Drawer (free shipping bar, promo ESTATE10)
 *   - Multi-Rail Online Payment Checkout Modal (UPI, Cards, Razorpay, COD)
 *   - Live Order Management & Tracking Drawer with Xevrion-style Thermal Receipt
 *   - Lenis smooth scroll + GSAP ScrollTrigger + Saltmere pointer border-flashlight
 */

import { initEstateHero3D } from './hero3d.js';

const HERO_HARVESTS = {
  coffee: {
    key: 'coffee',
    skuId: 'ce-cf-01',
    name: 'Coorg Single-Estate Arabica',
    origin: '1,420m · Chikmagalur',
    notes: 'Dark Cacao · Roasted Hazelnut · Jaggery Crema',
    batch: 'LOT CE-CF-01 · 360° DRAG',
    price: 680,
    weight: '250g Estate Tin',
    bgImg: 'assets/hero_coffee.jpg'
  },
  tea: {
    key: 'tea',
    skuId: 'ce-te-01',
    name: 'Nilgiri Frost-Flush Oolong',
    origin: '2,100m · Nilgiris',
    notes: 'Wild Orchid · Crisp Muscatel · Honeyed Finish',
    batch: 'LOT CE-TE-04 · 360° DRAG',
    price: 620,
    weight: '150g Airtight Caddy',
    bgImg: 'assets/cat_tea.jpg'
  },
  honey: {
    key: 'honey',
    skuId: 'ce-hn-01',
    name: 'Western Ghats Raw Forest Honey',
    origin: '1,150m · Kodagu Reserve',
    notes: 'Wild Jambhul · Warm Beeswax · Floral Amber',
    batch: 'LOT CE-HN-09 · NMR PURE',
    price: 740,
    weight: '350g Hexagonal Jar',
    bgImg: 'assets/hero_honey.jpg'
  },
  snacks: {
    key: 'snacks',
    skuId: 'ce-sn-01',
    name: 'Malabar Pepper Roasted Cashews',
    origin: '680m · Malabar Coast',
    notes: 'Cracked Black Pepper · Sea Salt · Slow Dry-Roast',
    batch: 'LOT CE-SN-02 · 360° DRAG',
    price: 540,
    weight: '200g Craft Tin',
    bgImg: 'assets/cat_snacks.jpg'
  }
};

const PRODUCTS = [
  // COFFEE (3)
  {
    id: 'ce-cf-01',
    category: 'coffee',
    categoryLabel: 'Coffee',
    name: 'Coorg Single-Estate Arabica',
    origin: '1,420m · Chikmagalur',
    batch: 'LOT CE-CF-01',
    notes: 'Dark cacao, toasted hazelnut, velvety palm jaggery finish.',
    description: 'Shade-grown AA grade Arabica hand-picked under silver oak canopies in Chikmagalur, washed in mountain spring water, and drum-roasted in small 15kg batches for balanced sweetness.',
    rating: '4.9',
    bestseller: true,
    img: 'assets/hero_coffee.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=960&q=80',
    variants: [
      { label: '250g Tin', price: 680 },
      { label: '500g Pouch', price: 1190 },
      { label: '1kg Reserve', price: 2180 }
    ]
  },
  {
    id: 'ce-cf-02',
    category: 'coffee',
    categoryLabel: 'Coffee',
    name: 'Bababudangiri Monsoon Espresso',
    origin: '1,580m · Bababudangiri',
    batch: 'LOT CE-CF-02',
    notes: 'Smoked cedar, bitter chocolate, syrupy crema body.',
    description: 'High-altitude espresso blend crafted for moka pots, South Indian brass filters, and home espresso machines. Rich low-acid profile with lingering caramel aroma.',
    rating: '4.8',
    bestseller: true,
    img: 'assets/sku_coffee_espresso.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=960&q=80',
    variants: [
      { label: '250g Tin', price: 640 },
      { label: '500g Pouch', price: 1120 },
      { label: 'Filter Grind 500g', price: 1150 }
    ]
  },
  {
    id: 'ce-cf-03',
    category: 'coffee',
    categoryLabel: 'Coffee',
    name: 'Peaberry Micro-Lot Whole Bean',
    origin: '1,650m · Biligirirangana Hills',
    batch: 'LOT CE-CF-03',
    notes: 'Blood orange zest, toasted almond, bright honey sweetness.',
    description: 'Rare single-seed peaberry cherries sorted by hand for pour-over and AeroPress enthusiasts seeking clarity, floral aromatics, and clean mountain acidity.',
    rating: '5.0',
    bestseller: false,
    img: 'assets/sku_coffee_beans.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=960&q=80',
    variants: [
      { label: '250g Whole Bean', price: 790 },
      { label: '500g Whole Bean', price: 1420 }
    ]
  },

  // TEA (3)
  {
    id: 'ce-te-01',
    category: 'tea',
    categoryLabel: 'Tea',
    name: 'Nilgiri Frost-Flush Whole Leaf',
    origin: '2,100m · Coonoor Ridge',
    batch: 'LOT CE-TE-04',
    notes: 'Wild orchid, crisp muscatel, delicate apricot liquor.',
    description: 'Harvested exclusively during crisp January winter frost mornings in the high Nilgiris. Naturally oxidized whole leaves produce a luminous amber cup with zero bitterness.',
    rating: '4.9',
    bestseller: true,
    img: 'assets/cat_tea.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=960&q=80',
    variants: [
      { label: '150g Caddy', price: 620 },
      { label: '300g Refill', price: 1090 }
    ]
  },
  {
    id: 'ce-te-02',
    category: 'tea',
    categoryLabel: 'Tea',
    name: 'Upper Assam Golden Tippy Orthodox',
    origin: '180m · Dibrugarh Valley',
    batch: 'LOT CE-TE-05',
    notes: 'Malted honey, baked fig, brisk morning warmth.',
    description: 'Second-flush single-estate Assam TGFOP1 loaded with hand-rolled golden tips. Brews a robust copper-red infusion ideal both black and with steamed milk.',
    rating: '4.8',
    bestseller: true,
    img: 'assets/sku_tea_amber.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=960&q=80',
    variants: [
      { label: '200g Caddy', price: 580 },
      { label: '400g Tin', price: 1040 }
    ]
  },
  {
    id: 'ce-te-03',
    category: 'tea',
    categoryLabel: 'Tea',
    name: 'Malabar Cardamom Estate Masala Chai',
    origin: '1,300m · Wayanad & Assam',
    batch: 'LOT CE-TE-06',
    notes: 'Crushed green cardamom, dry ginger, cinnamon bark.',
    description: 'Strong single-estate Assam leaf blended with freshly cracked Idukki green cardamom pods, Wayanad dried ginger, and true Ceylon cinnamon.',
    rating: '4.9',
    bestseller: false,
    img: 'assets/sku_tea_spiced.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=960&q=80',
    variants: [
      { label: '200g Caddy', price: 520 },
      { label: '500g Family Tin', price: 1120 }
    ]
  },

  // HONEY (3)
  {
    id: 'ce-hn-01',
    category: 'honey',
    categoryLabel: 'Honey',
    name: 'Western Ghats Raw Forest Honey',
    origin: '1,150m · Kodagu Reserve',
    batch: 'LOT CE-HN-09',
    notes: 'Wild forest blossoms, warm beeswax, rich amber nectar.',
    description: 'Cold-extracted, unheated, and minimally strained to preserve native pollen and live enzymes. Every harvest batch is independently NMR-tested for 100% pure origin.',
    rating: '5.0',
    bestseller: true,
    img: 'assets/hero_honey.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=960&q=80',
    variants: [
      { label: '350g Hex Jar', price: 740 },
      { label: '700g Estate Jar', price: 1360 }
    ]
  },
  {
    id: 'ce-hn-02',
    category: 'honey',
    categoryLabel: 'Honey',
    name: 'Coffee Blossom Single-Flora Honey',
    origin: '1,380m · Coorg Estates',
    batch: 'LOT CE-HN-10',
    notes: 'Jasmine blossom, light caramel, silky butterscotch finish.',
    description: 'Collected once a year during the brief four-day spring Arabica coffee bloom across our Karnataka estates. Delicately aromatic with a smooth light-amber pour.',
    rating: '4.9',
    bestseller: false,
    img: 'assets/sku_honey_pour.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=960&q=80',
    variants: [
      { label: '350g Hex Jar', price: 790 },
      { label: '700g Estate Jar', price: 1450 }
    ]
  },
  {
    id: 'ce-hn-03',
    category: 'honey',
    categoryLabel: 'Honey',
    name: 'Wild Multiflora Raw Honeycomb Jar',
    origin: '1,240m · Nilgiri Foothills',
    batch: 'LOT CE-HN-11',
    notes: 'Crisp natural comb, wild thyme, raw golden sweetness.',
    description: 'Hand-cut golden beeswax comb suspended directly inside raw cold-extracted forest honey. An unforgettable centerpiece for artisanal cheese boards and morning toast.',
    rating: '4.9',
    bestseller: false,
    img: 'assets/sku_honey_comb.jpg',
    fallbackImg: 'assets/hero_honey.jpg',
    variants: [
      { label: '300g Comb Jar', price: 890 },
      { label: '550g Gift Jar', price: 1580 }
    ]
  },

  // SNACKS (3)
  {
    id: 'ce-sn-01',
    category: 'snacks',
    categoryLabel: 'Snacks',
    name: 'Malabar Pepper Roasted Cashews',
    origin: '680m · Tellicherry Belt',
    batch: 'LOT CE-SN-02',
    notes: 'Cracked Tellicherry pepper, sea salt, slow kiln-roast.',
    description: 'Jumbo W180 grade coastal cashews slow-roasted without palm oil and tumbled warm in freshly cracked Malabar black pepper and cold-pressed coconut oil.',
    rating: '4.9',
    bestseller: true,
    img: 'assets/cat_snacks.jpg',
    fallbackImg: 'assets/sku_snacks_crisps.jpg',
    variants: [
      { label: '200g Craft Tin', price: 540 },
      { label: '400g Estate Tin', price: 990 }
    ]
  },
  {
    id: 'ce-sn-02',
    category: 'snacks',
    categoryLabel: 'Snacks',
    name: 'Smoked Almonds & Spiced Trail Mix',
    origin: '920m · Highland Pantry',
    batch: 'LOT CE-SN-03',
    notes: 'Hickory smoke, toasted pumpkin seeds, roasted cumin.',
    description: 'Protein-rich roasted Mamra almonds paired with spiced pepitas and estate curry-leaf crunch. Clean-label snacking crafted with zero refined sugar or preservatives.',
    rating: '4.8',
    bestseller: false,
    img: 'assets/sku_snacks_nuts.jpg',
    fallbackImg: 'assets/cat_snacks.jpg',
    variants: [
      { label: '220g Craft Tin', price: 520 },
      { label: '440g Estate Tin', price: 960 }
    ]
  },
  {
    id: 'ce-sn-03',
    category: 'snacks',
    categoryLabel: 'Snacks',
    name: 'Ancient-Grain Ragi & Seed Crisps',
    origin: '760m · Deccan Plateau',
    batch: 'LOT CE-SN-04',
    notes: 'Toasted finger millet, flaxseed, roasted sesame crunch.',
    description: 'Oven-baked stone-ground ragi and heritage millet crisps folded with roasted flax, sesame, and sea salt — engineered to pair effortlessly with estate tea and raw honey.',
    rating: '4.8',
    bestseller: true,
    img: 'assets/sku_snacks_crisps.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=960&q=80',
    variants: [
      { label: '180g Pantry Box', price: 360 },
      { label: '360g Twin Pack', price: 660 }
    ]
  }
];

const FREE_SHIPPING_THRESHOLD = 1499;
const STORAGE_CART_KEY = 'continental_estates_cart_v1';
const STORAGE_ORDERS_KEY = 'continental_estates_orders_v1';

// State
let activeHeroKey = 'coffee';
let activeFilter = 'all';
let searchTerm = '';
let sortMode = 'featured';
let promoApplied = false;
let selectedPaymentMethod = 'upi';
const variantChoice = {};
PRODUCTS.forEach((p) => { variantChoice[p.id] = 0; });

const hamperSelection = {
  coffee: 'ce-cf-01',
  tea: 'ce-te-01',
  honey: 'ce-hn-01',
  snacks: 'ce-sn-01'
};

let cart = loadStorage(STORAGE_CART_KEY, [
  {
    key: 'ce-cf-01__0',
    id: 'ce-cf-01',
    name: 'Coorg Single-Estate Arabica',
    variant: '250g Tin',
    price: 680,
    qty: 1,
    img: 'assets/hero_coffee.jpg'
  }
]);

let orders = loadStorage(STORAGE_ORDERS_KEY, [
  {
    id: 'CE-2026-4812',
    date: '04 Dec 2026 · 10:18 IST',
    customer: 'Madhusudhan · Trending Streams',
    city: 'Bengaluru, Karnataka',
    payment: 'UPI (GPay Verified)',
    statusIndex: 2,
    tracking: 'BD-784190234IN',
    items: [
      { name: 'Coorg Single-Estate Arabica (250g Tin)', qty: 2, price: 680 },
      { name: 'Western Ghats Raw Forest Honey (350g Hex Jar)', qty: 1, price: 740 }
    ],
    subtotal: 2100,
    discount: 210,
    gst: 95,
    shipping: 0,
    total: 1985
  }
]);

const ORDER_STAGES = [
  'Order Confirmed',
  'Small-Batch Packed',
  'In Transit · BlueDart',
  'Delivered'
];

function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {}
}

function formatINR(n) {
  return '₹' + Math.round(n).toLocaleString('en-IN');
}

function showToast(msg) {
  const el = document.getElementById('ceToast');
  const txt = document.getElementById('ceToastText');
  if (!el || !txt) return;
  txt.textContent = msg;
  el.classList.add('is-visible');
  clearTimeout(window.__ceToastTimer);
  window.__ceToastTimer = setTimeout(() => {
    el.classList.remove('is-visible');
  }, 2800);
}

// ============================================================================
// HERO 3D VESSEL & HARVEST SWITCHER
// ============================================================================
let hero3dApi = null;

function applyHeroHarvest(catKey) {
  activeHeroKey = catKey;
  const h = HERO_HARVESTS[catKey] || HERO_HARVESTS.coffee;

  const bgImg = document.getElementById('heroBgImg');
  const nameEl = document.getElementById('stageHarvestName');
  const originEl = document.getElementById('stageOriginPill');
  const batchEl = document.getElementById('stageBatchPill');
  const notesEl = document.getElementById('stageNotesText');
  const priceEl = document.getElementById('stagePriceText');

  if (bgImg) {
    bgImg.style.opacity = '0.16';
    setTimeout(() => {
      bgImg.src = h.bgImg;
      bgImg.style.opacity = '0.36';
    }, 180);
  }
  if (nameEl) nameEl.textContent = h.name;
  if (originEl) originEl.textContent = h.origin;
  if (batchEl) batchEl.textContent = h.batch;
  if (notesEl) notesEl.textContent = h.notes;
  if (priceEl) priceEl.textContent = `${formatINR(h.price)} · ${h.weight}`;

  document.querySelectorAll('.ce-dock-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.harvest === catKey);
  });

  if (hero3dApi) hero3dApi.setCategory(catKey);
}

// ============================================================================
// INTERACTIVE CATALOG RENDERING
// ============================================================================
function getFilteredProducts() {
  const q = searchTerm.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => {
    const matchCat = activeFilter === 'all' || p.category === activeFilter;
    const matchQ = !q ||
      p.name.toLowerCase().includes(q) ||
      p.notes.toLowerCase().includes(q) ||
      p.origin.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (sortMode === 'price-asc') {
    list = [...list].sort((a, b) => a.variants[0].price - b.variants[0].price);
  } else if (sortMode === 'price-desc') {
    list = [...list].sort((a, b) => b.variants[0].price - a.variants[0].price);
  } else if (sortMode === 'bestsellers') {
    list = [...list].sort((a, b) => Number(b.bestseller) - Number(a.bestseller));
  }
  return list;
}

function renderCatalog() {
  const grid = document.getElementById('catalogGrid');
  const countEl = document.getElementById('catalogResultCount');
  if (!grid) return;

  const list = getFilteredProducts();
  if (countEl) countEl.textContent = `Showing ${list.length} of ${PRODUCTS.length} single-estate harvests`;

  if (list.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3.5rem 1rem; border-radius: 20px; background: var(--surface-light); border: 1px solid var(--hairline-light);">
        <p class="font-display" style="font-size: 1.7rem; margin: 0 0 0.5rem;">No harvests match “${escapeHtml(searchTerm)}”</p>
        <p style="color: var(--ink-dark-muted); font-size: 0.875rem; margin: 0 0 1.25rem;">Try searching for Arabica, Nilgiri, Honey, Cashew, or reset the filter.</p>
        <button type="button" id="resetSearchBtn" class="btn-espresso-solid">Reset Catalog Filters</button>
      </div>
    `;
    const resetBtn = document.getElementById('resetSearchBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeFilter = 'all';
        searchTerm = '';
        const inp = document.getElementById('catalogSearchInput');
        if (inp) inp.value = '';
        syncFilterPills();
        renderCatalog();
      });
    }
    return;
  }

  grid.innerHTML = list.map((p) => {
    const vIdx = variantChoice[p.id] || 0;
    const v = p.variants[vIdx];
    return `
      <article class="ce-product-card" data-product-id="${p.id}">
        <div>
          <div class="ce-product-media">
            <img src="${p.img}" alt="${escapeHtml(p.name)}" loading="lazy" onerror="this.onerror=null; this.src='${p.fallbackImg}';" />
            <span class="ce-origin-tag">${escapeHtml(p.origin)}</span>
            <button type="button" class="ce-quickview-btn" data-quickview="${p.id}">Quick View</button>
          </div>
          <div style="padding: 0 0.45rem;">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; margin-bottom:0.3rem;">
              <span class="font-mono-tech" style="font-size:10px; text-transform:uppercase; letter-spacing:0.16em; color:var(--accent-deep);">${escapeHtml(p.categoryLabel)} · ${escapeHtml(p.batch)}</span>
              <span class="font-mono-tech" style="font-size:11px; color:var(--ink-dark-muted); display:inline-flex; align-items:center; gap:3px;"><svg width="11" height="11" viewBox="0 0 24 24" fill="#C87A32" aria-hidden="true"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2Z"/></svg>${p.rating}</span>
            </div>
            <h3 class="font-heading" style="font-size:1.15rem; font-weight:500; margin:0 0 0.35rem; color:var(--ink-dark); letter-spacing:-0.01em;">${escapeHtml(p.name)}</h3>
            <p style="font-size:0.8125rem; color:var(--ink-dark-muted); margin:0; line-height:1.5;">${escapeHtml(p.notes)}</p>
            <div class="ce-variant-row">
              ${p.variants.map((vr, i) => `
                <button type="button" class="ce-variant-chip ${i === vIdx ? 'is-active' : ''}" data-variant-prod="${p.id}" data-variant-idx="${i}">
                  ${escapeHtml(vr.label)}
                </button>
              `).join('')}
            </div>
          </div>
        </div>
        <div style="padding: 0.75rem 0.45rem 0.3rem; border-top: 1px solid var(--hairline-light); display:flex; align-items:center; justify-content:space-between; gap:0.75rem;">
          <div>
            <span class="font-mono-tech" style="font-size:1.08rem; font-weight:500; color:var(--ink-dark); display:block; line-height:1.1;">${formatINR(v.price)}</span>
            <span class="font-mono-tech" style="font-size:10px; color:var(--ink-dark-muted);">Incl. all taxes</span>
          </div>
          <button type="button" class="btn-espresso-solid" data-add-prod="${p.id}">
            <span>Add to Bag</span>
            <span aria-hidden="true">+</span>
          </button>
        </div>
      </article>
    `;
  }).join('');
}

function syncFilterPills() {
  document.querySelectorAll('.ce-filter-pill').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.filter === activeFilter);
  });
}

// ============================================================================
// INTERACTIVE 4-PIECE ESTATE HAMPER BUILDER (15% Bundle Discount)
// ============================================================================
function renderHamperBuilder() {
  const container = document.getElementById('hamperSlotsGrid');
  if (!container) return;

  const categories = [
    { key: 'coffee', step: '01', label: 'Estate Coffee' },
    { key: 'tea', step: '02', label: 'Highland Tea' },
    { key: 'honey', step: '03', label: 'Raw Forest Honey' },
    { key: 'snacks', step: '04', label: 'Artisan Snacks' }
  ];

  container.innerHTML = categories.map((cat) => {
    const items = PRODUCTS.filter((p) => p.category === cat.key);
    return `
      <div class="flashlight-card" style="padding: 1.25rem; display:flex; flex-direction:column; gap:0.75rem;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="font-mono-tech" style="font-size:10px; letter-spacing:0.18em; text-transform:uppercase; color:var(--accent-bright);">Slot ${cat.step}</span>
          <span class="font-mono-tech" style="font-size:10px; color:var(--ink-light-muted);">1 Required</span>
        </div>
        <h3 class="font-heading" style="font-size:1.1rem; font-weight:500; margin:0; color:var(--ink-light);">${cat.label}</h3>
        <div style="display:flex; flex-direction:column; gap:0.5rem;">
          ${items.map((p) => {
            const selected = hamperSelection[cat.key] === p.id;
            return `
              <button type="button" class="ce-builder-option ${selected ? 'is-selected' : ''}" data-hamper-cat="${cat.key}" data-hamper-id="${p.id}">
                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(p.name)}</span>
                <span class="font-mono-tech" style="font-size:11px; color:var(--accent-bright); flex-shrink:0;">${formatINR(p.variants[0].price)}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }).join('');

  updateHamperSummary();
}

function updateHamperSummary() {
  const picked = Object.values(hamperSelection).map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
  const rawTotal = picked.reduce((acc, p) => acc + p.variants[0].price, 0);
  const discounted = Math.round(rawTotal * 0.85);
  const savings = rawTotal - discounted;

  const rawEl = document.getElementById('hamperRawPrice');
  const finalEl = document.getElementById('hamperFinalPrice');
  const saveEl = document.getElementById('hamperSavingsText');
  if (rawEl) rawEl.textContent = formatINR(rawTotal);
  if (finalEl) finalEl.textContent = formatINR(discounted);
  if (saveEl) saveEl.textContent = `You save ${formatINR(savings)} (15% Estate Bundle)`;
}

// ============================================================================
// CART, CHECKOUT & ORDER MANAGEMENT ENGINE
// ============================================================================
function addToCart(prodId, vIdx = 0) {
  const p = PRODUCTS.find((x) => x.id === prodId);
  if (!p) return;
  const v = p.variants[vIdx] || p.variants[0];
  const key = `${p.id}__${vIdx}`;
  const existing = cart.find((c) => c.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key,
      id: p.id,
      name: p.name,
      variant: v.label,
      price: v.price,
      qty: 1,
      img: p.img
    });
  }
  saveStorage(STORAGE_CART_KEY, cart);
  renderCart();
  showToast(`Added ${p.name} (${v.label}) to bag`);
}

function addHamperToCart() {
  const picked = Object.values(hamperSelection).map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
  const rawTotal = picked.reduce((acc, p) => acc + p.variants[0].price, 0);
  const bundlePrice = Math.round(rawTotal * 0.85);
  const summaryNames = picked.map((p) => p.categoryLabel).join(' + ');
  const key = 'hamper__' + picked.map((p) => p.id).join('_');

  const existing = cart.find((c) => c.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key,
      id: 'ce-hamper',
      name: 'Bespoke 4-Estate Tasting Box',
      variant: summaryNames + ' (-15%)',
      price: bundlePrice,
      qty: 1,
      img: 'assets/hero_coffee.jpg'
    });
  }
  saveStorage(STORAGE_CART_KEY, cart);
  renderCart();
  openDrawer('cartDrawer');
  showToast('Added Custom 4-Estate Tasting Box (15% Off)');
}

function calcCartTotals() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const afterDisc = Math.max(0, subtotal - discount);
  const shipping = afterDisc === 0 || afterDisc >= FREE_SHIPPING_THRESHOLD ? 0 : 95;
  const gst = Math.round(afterDisc * 0.05);
  const total = afterDisc + shipping + gst;
  return { subtotal, discount, shipping, gst, total };
}

function renderCart() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const badge = document.getElementById('navBagCount');
  const orderBadge = document.getElementById('navOrdersCount');
  if (badge) badge.textContent = String(count);
  if (orderBadge) orderBadge.textContent = String(orders.length);

  const itemsEl = document.getElementById('cartItemsContainer');
  const shipMsg = document.getElementById('freeShipMsg');
  const shipBar = document.getElementById('freeShipFill');
  const subEl = document.getElementById('cartSubtotal');
  const discRow = document.getElementById('cartDiscountRow');
  const discEl = document.getElementById('cartDiscountVal');
  const shipValEl = document.getElementById('cartShippingVal');
  const gstEl = document.getElementById('cartGstVal');
  const totEl = document.getElementById('cartTotalVal');
  const checkoutBtn = document.getElementById('openCheckoutBtn');

  const totals = calcCartTotals();

  if (shipMsg && shipBar) {
    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - (totals.subtotal - totals.discount));
    const pct = Math.min(100, ((totals.subtotal - totals.discount) / FREE_SHIPPING_THRESHOLD) * 100);
    shipBar.style.width = `${pct}%`;
    shipMsg.textContent = remaining === 0
      ? 'Complimentary Express Estate Shipping Unlocked'
      : `Add ${formatINR(remaining)} more for complimentary express shipping`;
  }

  if (subEl) subEl.textContent = formatINR(totals.subtotal);
  if (discRow && discEl) {
    discRow.style.display = promoApplied && totals.discount > 0 ? 'flex' : 'none';
    discEl.textContent = '-' + formatINR(totals.discount);
  }
  if (shipValEl) shipValEl.textContent = totals.shipping === 0 ? 'Complimentary' : formatINR(totals.shipping);
  if (gstEl) gstEl.textContent = formatINR(totals.gst);
  if (totEl) totEl.textContent = formatINR(totals.total);
  if (checkoutBtn) checkoutBtn.disabled = cart.length === 0;

  if (!itemsEl) return;
  if (cart.length === 0) {
    itemsEl.innerHTML = `
      <div style="text-align:center; padding:3rem 1rem; color:var(--ink-light-muted);">
        <p class="font-display" style="font-size:1.5rem; color:var(--ink-light); margin:0 0 0.4rem;">Your tasting bag is empty</p>
        <p style="font-size:0.82rem; margin:0 0 1.25rem;">Explore single-origin Coffee, Highland Tea, Raw Forest Honey, and Malabar Snacks.</p>
        <button type="button" id="emptyCartBrowseBtn" class="btn-ivory">Explore Harvests</button>
      </div>
    `;
    const btn = document.getElementById('emptyCartBrowseBtn');
    if (btn) {
      btn.addEventListener('click', () => {
        closeAllOverlays();
        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
      });
    }
    return;
  }

  itemsEl.innerHTML = cart.map((item) => `
    <div style="display:flex; gap:0.85rem; padding:0.85rem; border-radius:16px; background:rgba(243,237,226,0.035); border:1px solid var(--hairline-dark); align-items:center;">
      <img src="${item.img}" alt="${escapeHtml(item.name)}" style="width:64px; height:64px; border-radius:10px; object-fit:cover; flex-shrink:0;" onerror="this.onerror=null; this.src='assets/hero_coffee.jpg';" />
      <div style="flex:1; min-width:0;">
        <div style="display:flex; justify-content:space-between; gap:0.5rem;">
          <h4 class="font-heading" style="margin:0; font-size:0.9rem; font-weight:500; color:var(--ink-light); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(item.name)}</h4>
          <button type="button" data-cart-remove="${escapeHtml(item.key)}" aria-label="Remove item" style="background:none; border:none; color:var(--ink-light-muted); cursor:pointer; display:inline-flex; align-items:center; padding:2px;"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
        </div>
        <span class="font-mono-tech" style="font-size:10.5px; color:var(--ink-light-muted); display:block; margin:0.15rem 0 0.5rem;">${escapeHtml(item.variant)}</span>
        <div style="display:flex; align-items:center; justify-content:space-between;">
          <div style="display:inline-flex; align-items:center; border:1px solid var(--hairline-dark); border-radius:9999px; overflow:hidden;">
            <button type="button" data-cart-dec="${escapeHtml(item.key)}" style="width:26px; height:24px; background:none; border:none; color:var(--ink-light); cursor:pointer;">−</button>
            <span class="font-mono-tech" style="font-size:11.5px; padding:0 0.45rem;">${item.qty}</span>
            <button type="button" data-cart-inc="${escapeHtml(item.key)}" style="width:26px; height:24px; background:none; border:none; color:var(--ink-light); cursor:pointer;">+</button>
          </div>
          <span class="font-mono-tech" style="font-size:0.88rem; color:var(--accent-bright);">${formatINR(item.price * item.qty)}</span>
        </div>
      </div>
    </div>
  `).join('');
}

function renderOrdersDrawer() {
  const container = document.getElementById('ordersListContainer');
  if (!container) return;

  if (orders.length === 0) {
    container.innerHTML = `<p style="color:var(--ink-light-muted); text-align:center; padding:2rem;">No estate orders yet. Place a demo order via Checkout to inspect live order management.</p>`;
    return;
  }

  container.innerHTML = orders.map((ord) => `
    <div style="border-radius:18px; border:1px solid var(--hairline-dark); background:rgba(243,237,226,0.03); padding:1rem; display:flex; flex-direction:column; gap:0.85rem;">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.5rem;">
        <div>
          <span class="font-mono-tech" style="font-size:11px; color:var(--accent-bright); display:block;">#${escapeHtml(ord.id)}</span>
          <span style="font-size:0.78rem; color:var(--ink-light-muted);">${escapeHtml(ord.date)}</span>
        </div>
        <span class="font-mono-tech" style="font-size:10px; padding:0.25rem 0.6rem; border-radius:9999px; background:rgba(107,191,142,0.14); border:1px solid rgba(107,191,142,0.35); color:#8FD6AA;">
          ${escapeHtml(ORDER_STAGES[ord.statusIndex] || 'Delivered')}
        </span>
      </div>

      <!-- 4-Step Fulfillment Timeline -->
      <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:0.3rem;">
        ${ORDER_STAGES.map((st, idx) => `
          <div>
            <div style="height:4px; border-radius:9999px; background:${idx <= ord.statusIndex ? 'var(--accent-bright)' : 'rgba(243,237,226,0.12)'}; margin-bottom:0.3rem;"></div>
            <span class="font-mono-tech" style="font-size:9px; color:${idx <= ord.statusIndex ? 'var(--ink-light)' : 'var(--ink-light-muted)'}; display:block; line-height:1.2;">${st.split(' · ')[0]}</span>
          </div>
        `).join('')}
      </div>

      <!-- Xevrion-Inspired Perforated Thermal Estate Receipt -->
      <div class="ce-thermal-receipt">
        <div style="text-align:center; border-bottom:1px dashed rgba(26,22,18,0.28); padding-bottom:0.5rem; margin-bottom:0.55rem;">
          <strong style="letter-spacing:0.12em;">CONTINENTAL ESTATES</strong><br/>
          <span>TRENDING STREAMS · SHOPIFY ORDER LEDGER</span>
        </div>
        <div style="display:flex; justify-content:space-between;"><span>ORDER:</span><span>#${escapeHtml(ord.id)}</span></div>
        <div style="display:flex; justify-content:space-between;"><span>CLIENT:</span><span>${escapeHtml(ord.customer)}</span></div>
        <div style="display:flex; justify-content:space-between;"><span>AWB:</span><span>${escapeHtml(ord.tracking)}</span></div>
        <div style="display:flex; justify-content:space-between; margin-bottom:0.5rem;"><span>PAYMENT:</span><span>${escapeHtml(ord.payment)}</span></div>
        <div style="border-top:1px dashed rgba(26,22,18,0.28); border-bottom:1px dashed rgba(26,22,18,0.28); padding:0.45rem 0; margin-bottom:0.5rem;">
          ${ord.items.map((it) => `
            <div style="display:flex; justify-content:space-between; gap:0.5rem;">
              <span>${it.qty}x ${escapeHtml(it.name)}</span>
              <span>${formatINR(it.price * it.qty)}</span>
            </div>
          `).join('')}
        </div>
        <div style="display:flex; justify-content:space-between; font-weight:700;">
          <span>TOTAL PAID (INCL. GST)</span>
          <span>${formatINR(ord.total)}</span>
        </div>
      </div>

      <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
        ${ord.statusIndex < 3 ? `<button type="button" class="btn-tactile-dark" data-advance-order="${escapeHtml(ord.id)}" style="padding:0.42rem 0.85rem; font-size:11px;">Simulate Next Fulfillment Step →</button>` : ''}
        <button type="button" class="btn-tactile-dark" data-print-order="${escapeHtml(ord.id)}" style="padding:0.42rem 0.85rem; font-size:11px;">Print Receipt</button>
      </div>
    </div>
  `).join('');
}

function openQuickView(prodId) {
  const p = PRODUCTS.find((x) => x.id === prodId);
  if (!p) return;
  const body = document.getElementById('quickViewBody');
  if (!body) return;
  const vIdx = variantChoice[p.id] || 0;
  const v = p.variants[vIdx];
  body.innerHTML = `
    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:1.5rem; align-items:center;">
      <div style="border-radius:16px; overflow:hidden; aspect-ratio:4/3; border:1px solid var(--hairline-dark);">
        <img src="${p.img}" alt="${escapeHtml(p.name)}" style="width:100%; height:100%; object-fit:cover;" onerror="this.onerror=null; this.src='${p.fallbackImg}';" />
      </div>
      <div>
        <span class="font-mono-tech" style="font-size:10px; letter-spacing:0.18em; text-transform:uppercase; color:var(--accent-bright); display:block; margin-bottom:0.4rem;">${escapeHtml(p.origin)} · ${escapeHtml(p.batch)}</span>
        <h3 class="font-display" style="font-size:2rem; line-height:1.05; margin:0 0 0.6rem; color:var(--ink-light);">${escapeHtml(p.name)}</h3>
        <p style="font-size:0.86rem; color:var(--ink-light-muted); line-height:1.6; margin:0 0 0.85rem;">${escapeHtml(p.description)}</p>
        <p class="font-mono-tech" style="font-size:11px; color:var(--accent-bright); margin:0 0 1.25rem;">Tasting Profile: ${escapeHtml(p.notes)}</p>
        <div style="display:flex; align-items:center; justify-content:space-between; gap:1rem; padding-top:1rem; border-top:1px solid var(--hairline-dark);">
          <div>
            <span class="font-mono-tech" style="font-size:1.35rem; color:var(--ink-light); display:block;">${formatINR(v.price)}</span>
            <span class="font-mono-tech" style="font-size:10px; color:var(--ink-light-muted);">${escapeHtml(v.label)}</span>
          </div>
          <button type="button" class="btn-copper" id="qvAddBtn">Add to Tasting Bag +</button>
        </div>
      </div>
    </div>
  `;
  const addBtn = document.getElementById('qvAddBtn');
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      addToCart(p.id, vIdx);
      closeAllOverlays();
      openDrawer('cartDrawer');
    });
  }
  openModal('quickViewModal');
}

function openCheckoutModal() {
  if (cart.length === 0) return;
  const totals = calcCartTotals();
  const sumEl = document.getElementById('checkoutOrderSummary');
  const payAmt = document.getElementById('checkoutPayAmount');
  if (sumEl) {
    sumEl.innerHTML = cart.map((it) => `
      <div style="display:flex; justify-content:space-between; font-size:0.8rem; color:var(--ink-light-muted); margin-bottom:0.35rem;">
        <span>${it.qty}× ${escapeHtml(it.name)} (${escapeHtml(it.variant)})</span>
        <span class="font-mono-tech" style="color:var(--ink-light);">${formatINR(it.price * it.qty)}</span>
      </div>
    `).join('') + `
      <div style="display:flex; justify-content:space-between; padding-top:0.55rem; margin-top:0.55rem; border-top:1px solid var(--hairline-dark); font-weight:500;">
        <span>Total Payable (incl. 5% GST)</span>
        <span class="font-mono-tech" style="color:var(--accent-bright);">${formatINR(totals.total)}</span>
      </div>
    `;
  }
  if (payAmt) payAmt.textContent = formatINR(totals.total);
  closeAllOverlays();
  openModal('checkoutModal');
}

function submitDemoOrder(e) {
  e.preventDefault();
  if (cart.length === 0) return;
  const name = (document.getElementById('chkName')?.value || 'Madhusudhan').trim();
  const city = (document.getElementById('chkCity')?.value || 'Bengaluru, Karnataka').trim();
  const totals = calcCartTotals();
  const railLabels = {
    upi: 'UPI (GPay / PhonePe Instant)',
    card: 'Shopify Payments · Visa / RuPay',
    razorpay: 'Razorpay Express NetBanking',
    cod: 'Cash on Delivery (Verified)'
  };
  const orderId = 'CE-2026-' + String(Math.floor(5000 + Math.random() * 4900));
  const nowStr = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ' · Live Demo';

  const newOrder = {
    id: orderId,
    date: nowStr,
    customer: name,
    city,
    payment: railLabels[selectedPaymentMethod] || railLabels.upi,
    statusIndex: 0,
    tracking: 'BD-' + String(Math.floor(700000000 + Math.random() * 299999999)) + 'IN',
    items: cart.map((c) => ({ name: `${c.name} (${c.variant})`, qty: c.qty, price: c.price })),
    ...totals
  };

  orders.unshift(newOrder);
  cart = [];
  promoApplied = false;
  saveStorage(STORAGE_ORDERS_KEY, orders);
  saveStorage(STORAGE_CART_KEY, cart);
  renderCart();
  renderOrdersDrawer();
  closeAllOverlays();
  openDrawer('ordersDrawer');
  showToast(`Order #${orderId} confirmed — Thermal receipt ready`);
}

// Overlay Management
function openDrawer(id) {
  closeAllOverlays();
  document.getElementById('ceBackdrop')?.classList.add('is-open');
  document.getElementById(id)?.classList.add('is-open');
  if (id === 'ordersDrawer') renderOrdersDrawer();
}

function openModal(id) {
  closeAllOverlays();
  document.getElementById('ceBackdrop')?.classList.add('is-open');
  document.getElementById(id)?.classList.add('is-open');
}

function closeAllOverlays() {
  document.getElementById('ceBackdrop')?.classList.remove('is-open');
  document.querySelectorAll('.ce-drawer, .ce-modal').forEach((el) => el.classList.remove('is-open'));
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ============================================================================
// BOOTSTRAP
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Real-Time Three.js 3D Vessel Stage
  hero3dApi = initEstateHero3D('hero3dCanvas');
  applyHeroHarvest('coffee');

  // 2. Render Dynamic Commerce Views
  renderCatalog();
  renderHamperBuilder();
  renderCart();
  renderOrdersDrawer();

  // 3. Lenis Smooth Momentum + GSAP ScrollTrigger
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }
  if (window.Lenis && window.gsap) {
    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.95 });
    if (window.ScrollTrigger) lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // 4. Header Scroll State Machine (Glass -> Solid)
  const header = document.getElementById('ceHeader');
  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 40);
  }, { passive: true });

  // 5. Saltmere Document-Level rAF Border-Flashlight
  if (window.matchMedia('(pointer: fine)').matches) {
    let mx = -400;
    let my = -400;
    let rafPending = false;
    document.addEventListener('pointermove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(() => {
          document.querySelectorAll('.flashlight-card').forEach((card) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mx', `${mx - rect.left}px`);
            card.style.setProperty('--my', `${my - rect.top}px`);
          });
          rafPending = false;
        });
      }
    }, { passive: true });
  }

  // 6. Hero Dock Switcher & Hero Quick-Add
  document.querySelectorAll('.ce-dock-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyHeroHarvest(btn.dataset.harvest));
  });

  document.getElementById('stageQuickAddBtn')?.addEventListener('click', () => {
    const h = HERO_HARVESTS[activeHeroKey] || HERO_HARVESTS.coffee;
    addToCart(h.skuId, 0);
  });

  // 7. Category Cards -> Jump & Auto-Filter Catalog
  document.querySelectorAll('[data-jump-category]').forEach((card) => {
    card.addEventListener('click', () => {
      activeFilter = card.dataset.jumpCategory;
      syncFilterPills();
      renderCatalog();
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // 8. Catalog Filter, Search, Sort & Delegated Clicks
  document.querySelectorAll('.ce-filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      syncFilterPills();
      renderCatalog();
    });
  });

  document.getElementById('catalogSearchInput')?.addEventListener('input', (e) => {
    searchTerm = e.target.value;
    renderCatalog();
  });

  document.getElementById('catalogSortSelect')?.addEventListener('change', (e) => {
    sortMode = e.target.value;
    renderCatalog();
  });

  document.getElementById('catalogGrid')?.addEventListener('click', (e) => {
    const varBtn = e.target.closest('[data-variant-prod]');
    if (varBtn) {
      variantChoice[varBtn.dataset.variantProd] = Number(varBtn.dataset.variantIdx);
      renderCatalog();
      return;
    }
    const addBtn = e.target.closest('[data-add-prod]');
    if (addBtn) {
      const pid = addBtn.dataset.addProd;
      addToCart(pid, variantChoice[pid] || 0);
      return;
    }
    const qvBtn = e.target.closest('[data-quickview]');
    if (qvBtn) {
      openQuickView(qvBtn.dataset.quickview);
    }
  });

  // 9. Hamper Builder Delegation
  document.getElementById('hamperSlotsGrid')?.addEventListener('click', (e) => {
    const opt = e.target.closest('[data-hamper-cat]');
    if (!opt) return;
    hamperSelection[opt.dataset.hamperCat] = opt.dataset.hamperId;
    renderHamperBuilder();
  });

  document.getElementById('addHamperBtn')?.addEventListener('click', addHamperToCart);

  // 10. Drawer / Modal Triggers
  document.getElementById('navBagBtn')?.addEventListener('click', () => openDrawer('cartDrawer'));
  document.getElementById('navOrdersBtn')?.addEventListener('click', () => openDrawer('ordersDrawer'));
  document.getElementById('footerOrdersBtn')?.addEventListener('click', () => openDrawer('ordersDrawer'));
  document.getElementById('ceBackdrop')?.addEventListener('click', closeAllOverlays);
  document.querySelectorAll('[data-close-overlay]').forEach((b) => b.addEventListener('click', closeAllOverlays));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAllOverlays(); });

  // 11. Cart Actions & Promo Code
  document.getElementById('cartItemsContainer')?.addEventListener('click', (e) => {
    const inc = e.target.closest('[data-cart-inc]');
    const dec = e.target.closest('[data-cart-dec]');
    const rem = e.target.closest('[data-cart-remove]');
    if (inc) {
      const it = cart.find((c) => c.key === inc.dataset.cartInc);
      if (it) it.qty += 1;
    } else if (dec) {
      const idx = cart.findIndex((c) => c.key === dec.dataset.cartDec);
      if (idx !== -1) {
        if (cart[idx].qty > 1) cart[idx].qty -= 1;
        else cart.splice(idx, 1);
      }
    } else if (rem) {
      cart = cart.filter((c) => c.key !== rem.dataset.cartRemove);
    } else {
      return;
    }
    saveStorage(STORAGE_CART_KEY, cart);
    renderCart();
  });

  document.getElementById('applyPromoBtn')?.addEventListener('click', () => {
    const code = (document.getElementById('promoCodeInput')?.value || '').trim().toUpperCase();
    if (code === 'ESTATE10' || code === 'CONTINENTAL') {
      promoApplied = true;
      renderCart();
      showToast('Code ESTATE10 applied — 10% estate privilege unlocked');
    } else {
      showToast('Use code ESTATE10 for 10% off your tasting bag');
    }
  });

  document.getElementById('openCheckoutBtn')?.addEventListener('click', openCheckoutModal);

  // 12. Payment Rail Selector & Checkout Submit
  document.querySelectorAll('[data-payment-rail]').forEach((rail) => {
    rail.addEventListener('click', () => {
      selectedPaymentMethod = rail.dataset.paymentRail;
      document.querySelectorAll('[data-payment-rail]').forEach((r) => {
        r.classList.toggle('is-selected', r.dataset.paymentRail === selectedPaymentMethod);
      });
    });
  });

  document.getElementById('checkoutForm')?.addEventListener('submit', submitDemoOrder);

  // 13. Order Management Actions (Simulate Fulfillment Step / Print Receipt)
  document.getElementById('ordersListContainer')?.addEventListener('click', (e) => {
    const adv = e.target.closest('[data-advance-order]');
    if (adv) {
      const ord = orders.find((o) => o.id === adv.dataset.advanceOrder);
      if (ord && ord.statusIndex < 3) {
        ord.statusIndex += 1;
        saveStorage(STORAGE_ORDERS_KEY, orders);
        renderOrdersDrawer();
        showToast(`Order #${ord.id} updated to: ${ORDER_STAGES[ord.statusIndex]}`);
      }
      return;
    }
    const pr = e.target.closest('[data-print-order]');
    if (pr) {
      window.print();
    }
  });
});
