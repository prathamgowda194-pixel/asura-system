/**
 * ============================================================================
 * CONTINENTAL ESTATES — V2 CINEMA-FIRST SHOPIFY COMMERCE ENGINE
 * ============================================================================
 * - 4 Full-Bleed Scroll-Scrubbed Cinema Chapters (optical Start->End scrub +
 *   automatic <video> frame scrub if Google Flow MP4s are dropped into assets/clips/)
 * - Real-Time Blender 5.0.1 PBR .glb 3D Gallery (coffee, tea, honey, snacks)
 * - Clean 2-Column Hairline Shopify Menu Index (12 SKUs, variants, live search)
 * - Sticky Narrative Stepper + 1-Click 4-Estate Tasting Box (15% bundle savings)
 * - Persistent Cart, Promo ESTATE10, Multi-Rail Checkout & Order Thermal Receipts
 */

const PILLARS = {
  coffee: {
    key: 'coffee',
    skuId: 'ce-cf-01',
    lot: 'LOT CE-CF-01',
    origin: 'Chikmagalur, 1,420m',
    name: 'Coorg Single-Estate Arabica',
    fallbackRender: 'assets/glb_renders/glb_coffee_atelier.jpg',
    notes: 'Shade-grown AA Arabica washed in mountain spring water and drum-roasted in 15kg batches for dark cacao and toasted hazelnut depth.'
  },
  tea: {
    key: 'tea',
    skuId: 'ce-te-01',
    lot: 'LOT CE-TE-04',
    origin: 'Coonoor Ridge, 2,100m',
    name: 'Nilgiri Frost-Flush Whole Leaf',
    fallbackRender: 'assets/glb_renders/glb_tea_caddy.jpg',
    notes: 'Harvested on crisp January frost mornings in the high Nilgiris. Naturally oxidised whole leaves pour a bright amber cup with muscatel lift.'
  },
  honey: {
    key: 'honey',
    skuId: 'ce-hn-01',
    lot: 'LOT CE-HN-09',
    origin: 'Kodagu Reserve, 1,150m',
    name: 'Western Ghats Raw Forest Honey',
    fallbackRender: 'assets/glb_renders/glb_honey_apothecary.jpg',
    notes: 'Cold-extracted below 38 degrees Celsius and minimally strained to preserve native wild blossom pollen, live enzymes, and warm beeswax.'
  },
  snacks: {
    key: 'snacks',
    skuId: 'ce-sn-01',
    lot: 'LOT CE-SN-02',
    origin: 'Tellicherry Belt, 680m',
    name: 'Malabar Pepper Roasted Cashews',
    fallbackRender: 'assets/glb_renders/glb_snacks_vessel.jpg',
    notes: 'Jumbo W180 coastal cashews slow kiln-roasted without palm oil and tumbled warm in freshly cracked Tellicherry black pepper and sea salt.'
  }
};

const PRODUCTS = [
  {
    id: 'ce-cf-01',
    category: 'coffee',
    name: 'Coorg Single-Estate Arabica',
    origin: 'Chikmagalur, 1,420m',
    notes: 'Dark cacao, toasted hazelnut, palm jaggery finish',
    img: 'assets/hero_coffee.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=400&q=80',
    variants: [
      { label: '250g Tin', price: 680 },
      { label: '500g Pouch', price: 1190 },
      { label: '1kg Reserve', price: 2180 }
    ]
  },
  {
    id: 'ce-cf-02',
    category: 'coffee',
    name: 'Bababudangiri Monsoon Espresso',
    origin: 'Bababudangiri, 1,580m',
    notes: 'Smoked cedar, dark chocolate, thick crema body',
    img: 'assets/sku_coffee_espresso.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=400&q=80',
    variants: [
      { label: '250g Tin', price: 640 },
      { label: '500g Pouch', price: 1120 },
      { label: 'Filter Grind 500g', price: 1150 }
    ]
  },
  {
    id: 'ce-cf-03',
    category: 'coffee',
    name: 'Peaberry Micro-Lot Whole Bean',
    origin: 'Biligirirangana Hills, 1,650m',
    notes: 'Blood orange zest, toasted almond, bright clarity',
    img: 'assets/sku_coffee_beans.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=400&q=80',
    variants: [
      { label: '250g Whole Bean', price: 790 },
      { label: '500g Whole Bean', price: 1420 }
    ]
  },
  {
    id: 'ce-te-01',
    category: 'tea',
    name: 'Nilgiri Frost-Flush Whole Leaf',
    origin: 'Coonoor Ridge, 2,100m',
    notes: 'Wild orchid, crisp muscatel, delicate apricot liquor',
    img: 'assets/cat_tea.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=400&q=80',
    variants: [
      { label: '150g Caddy', price: 620 },
      { label: '300g Refill', price: 1090 }
    ]
  },
  {
    id: 'ce-te-02',
    category: 'tea',
    name: 'Upper Assam Golden Tippy Orthodox',
    origin: 'Dibrugarh Valley, 180m',
    notes: 'Malted honey, baked fig, brisk copper infusion',
    img: 'assets/sku_tea_amber.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=400&q=80',
    variants: [
      { label: '200g Caddy', price: 580 },
      { label: '400g Tin', price: 1040 }
    ]
  },
  {
    id: 'ce-te-03',
    category: 'tea',
    name: 'Malabar Cardamom Masala Chai',
    origin: 'Wayanad and Assam',
    notes: 'Crushed green cardamom, dry ginger, Ceylon cinnamon',
    img: 'assets/sku_tea_spiced.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=400&q=80',
    variants: [
      { label: '200g Caddy', price: 520 },
      { label: '500g Family Tin', price: 1120 }
    ]
  },
  {
    id: 'ce-hn-01',
    category: 'honey',
    name: 'Western Ghats Raw Forest Honey',
    origin: 'Kodagu Reserve, 1,150m',
    notes: 'Wild forest blossoms, warm beeswax, rich amber nectar',
    img: 'assets/hero_honey.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=400&q=80',
    variants: [
      { label: '350g Hex Jar', price: 740 },
      { label: '700g Estate Jar', price: 1360 }
    ]
  },
  {
    id: 'ce-hn-02',
    category: 'honey',
    name: 'Coffee Blossom Single-Flora Honey',
    origin: 'Coorg Estates, 1,380m',
    notes: 'Jasmine blossom, light caramel, silky spring pour',
    img: 'assets/sku_honey_pour.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=400&q=80',
    variants: [
      { label: '350g Hex Jar', price: 790 },
      { label: '700g Estate Jar', price: 1450 }
    ]
  },
  {
    id: 'ce-hn-03',
    category: 'honey',
    name: 'Wild Multiflora Raw Honeycomb Jar',
    origin: 'Nilgiri Foothills, 1,240m',
    notes: 'Hand-cut golden beeswax comb inside cold-extracted honey',
    img: 'assets/sku_honey_comb.jpg',
    fallbackImg: 'assets/hero_honey.jpg',
    variants: [
      { label: '300g Comb Jar', price: 890 },
      { label: '550g Gift Jar', price: 1580 }
    ]
  },
  {
    id: 'ce-sn-01',
    category: 'snacks',
    name: 'Malabar Pepper Roasted Cashews',
    origin: 'Tellicherry Belt, 680m',
    notes: 'Jumbo W180 cashews, cracked pepper, slow kiln roast',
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
    name: 'Smoked Almonds and Spiced Trail Mix',
    origin: 'Highland Pantry, 920m',
    notes: 'Hickory smoke, toasted pumpkin seeds, roasted cumin',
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
    name: 'Ancient-Grain Ragi and Seed Crisps',
    origin: 'Deccan Plateau, 760m',
    notes: 'Stone-ground finger millet, flaxseed, toasted sesame',
    img: 'assets/sku_snacks_crisps.jpg',
    fallbackImg: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80',
    variants: [
      { label: '180g Pantry Box', price: 360 },
      { label: '360g Twin Pack', price: 660 }
    ]
  }
];

const ORDER_STAGES = ['Order placed', 'Packed at estate', 'Dispatched', 'Delivered'];
const FREE_SHIPPING_THRESHOLD = 1499;
const STORAGE_CART_KEY = 'ce_v2_cart';
const STORAGE_ORDERS_KEY = 'ce_v2_orders';

const variantChoice = {};
PRODUCTS.forEach((p) => { variantChoice[p.id] = 0; });

let activePillar = 'coffee';
let activeFilter = 'all';
let searchTerm = '';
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
    // Ignore storage quota issues in private browsing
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
    img: 'assets/hero_coffee.jpg',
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
      { name: 'Nilgiri Frost-Flush Whole Leaf', variant: '150g Caddy', qty: 1, price: 620 },
      { name: 'Western Ghats Raw Forest Honey', variant: '350g Hex Jar', qty: 1, price: 740 },
      { name: 'Malabar Pepper Roasted Cashews', variant: '200g Craft Tin', qty: 1, price: 540 }
    ]
  }
]);

/* ============================================================================
   TOAST NOTIFICATION
   ============================================================================ */
function showToast(msg) {
  const el = document.getElementById('ceToast');
  const txt = document.getElementById('ceToastMsg');
  if (!el || !txt) return;
  txt.textContent = msg;
  el.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2600);
}

/* ============================================================================
   PRELOADER CURTAIN
   ============================================================================ */
function runPreloader() {
  const loader = document.getElementById('ceLoader');
  const fill = document.getElementById('ceLoaderFill');
  const pct = document.getElementById('ceLoaderPct');
  if (!loader) return;

  let progress = 0;
  const step = () => {
    progress = Math.min(100, progress + 18);
    if (fill) fill.style.transform = `scaleX(${progress / 100})`;
    if (pct) pct.textContent = String(progress).padStart(3, '0');
    if (progress < 100) {
      requestAnimationFrame(step);
    } else {
      setTimeout(() => loader.classList.add('is-done'), 140);
    }
  };
  requestAnimationFrame(step);
}

/* ============================================================================
   4 FULL-BLEED SCROLL-SCRUBBED CINEMA CHAPTERS
   - Interpolates Start->End frames seamlessly via GSAP ScrollTrigger scrub
   - Automatically detects & upgrades to <video> scrubbing if assets/clips/*.mp4 exists
   ============================================================================ */
function initCinemaChapters() {
  const tracks = Array.from(document.querySelectorAll('.ce-cinema-track'));
  if (!tracks.length) return;
  const enabledClips = window.CE_FLOW_CLIPS || {};

  tracks.forEach((track) => {
    const startImg = track.querySelector('.ce-cinema-frame--start');
    const endImg = track.querySelector('.ce-cinema-frame--end');
    const caption = track.querySelector('.ce-cinema-caption');
    const video = track.querySelector('.ce-cinema-video');
    const cinemaKey = track.dataset.cinema;
    const videoSrc = enabledClips[cinemaKey];
    let videoReady = false;

    // Zero-404 opt-in Google Flow MP4 upgrade (enable via window.CE_FLOW_CLIPS)
    if (video && videoSrc) {
      video.src = videoSrc;
      video.addEventListener('loadedmetadata', () => {
        videoReady = true;
        video.classList.add('is-ready');
      }, { once: true });
    }

    const applyProgress = (p) => {
      const clamped = Math.max(0, Math.min(1, p));
      if (videoReady && video.duration) {
        video.currentTime = clamped * (video.duration - 0.04);
      } else {
        if (startImg) {
          startImg.style.transform = `scale(${(1 + clamped * 0.09).toFixed(4)})`;
        }
        if (endImg) {
          const fade = Math.max(0, Math.min(1, (clamped - 0.16) / 0.68));
          endImg.style.opacity = fade.toFixed(4);
          endImg.style.transform = `scale(${(1.08 - clamped * 0.08).toFixed(4)})`;
        }
      }
      if (caption) {
        caption.style.transform = `translate3d(0, ${(-clamped * 28).toFixed(1)}px, 0)`;
      }
    };

    if (window.gsap && window.ScrollTrigger) {
      window.ScrollTrigger.create({
        trigger: track,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => applyProgress(self.progress)
      });
    } else {
      window.addEventListener('scroll', () => {
        const rect = track.getBoundingClientRect();
        const max = Math.max(1, track.offsetHeight - window.innerHeight);
        applyProgress(-rect.top / max);
      }, { passive: true });
    }
  });
}

/* ============================================================================
   CHAPTER 4: REAL BLENDER 5.0.1 .GLB STAGE + MEDALLION RAIL
   ============================================================================ */
let blenderStage = null;

function renderStageSpec(pillarKey) {
  activePillar = pillarKey;
  const info = PILLARS[pillarKey] || PILLARS.coffee;
  const sku = getProduct(info.skuId);
  if (!sku) return;

  const lotEl = document.getElementById('stageLotCode');
  const originEl = document.getElementById('stageOrigin');
  const titleEl = document.getElementById('stageTitle');
  const notesEl = document.getElementById('stageNotes');
  const variantsEl = document.getElementById('stageVariants');
  const priceEl = document.getElementById('stagePrice');

  if (lotEl) lotEl.textContent = info.lot;
  if (originEl) originEl.textContent = info.origin;
  if (titleEl) titleEl.textContent = info.name;
  if (notesEl) notesEl.textContent = info.notes;

  const vIdx = variantChoice[sku.id] || 0;
  if (priceEl) priceEl.textContent = formatINR(sku.variants[vIdx].price);

  if (variantsEl) {
    variantsEl.innerHTML = sku.variants.map((v, idx) => `
      <button
        type="button"
        class="ce-var-text ${idx === vIdx ? 'is-active' : ''}"
        style="font-size:13px;"
        data-stage-variant="${idx}"
      >${v.label}</button>
    `).join('');

    variantsEl.querySelectorAll('[data-stage-variant]').forEach((btn) => {
      btn.addEventListener('click', () => {
        variantChoice[sku.id] = Number(btn.dataset.stageVariant);
        renderStageSpec(pillarKey);
        renderCatalog();
      });
    });
  }

  document.querySelectorAll('#medallionRail .ce-medallion-btn').forEach((btn) => {
    const active = btn.dataset.pillar === pillarKey;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  const fbImg = document.getElementById('glbFallbackImg');
  if (fbImg && info.fallbackRender) {
    fbImg.src = info.fallbackRender;
  }

  if (blenderStage) {
    blenderStage.loadModel(pillarKey).catch(() => {});
  }
}

function initSignatureCollection() {
  renderStageSpec('coffee');

  // Non-blocking dynamic import so Three.js CDN never delays Shopify catalog/cart on slow mobile
  import('./blenderStage.js')
    .then(({ initBlenderGlbStage }) => {
      blenderStage = initBlenderGlbStage('blenderGlbCanvas');
      return blenderStage.loadModel(activePillar);
    })
    .catch(() => {
      // Cycles studio fallback render stays cleanly visible
    });

  document.querySelectorAll('#medallionRail .ce-medallion-btn').forEach((btn) => {
    btn.addEventListener('click', () => renderStageSpec(btn.dataset.pillar));
  });

  const addBtn = document.getElementById('stageAddBtn');
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      const info = PILLARS[activePillar] || PILLARS.coffee;
      addToCart(info.skuId, variantChoice[info.skuId] || 0);
      openOverlay('cartDrawer');
    });
  }
}

/* ============================================================================
   CHAPTER 6: CLEAN ARCHITECTURAL CATALOG MENU INDEX
   ============================================================================ */
function renderCatalog() {
  const grid = document.getElementById('catalogMenuGrid');
  const countEl = document.getElementById('catalogCount');
  if (!grid) return;

  const q = searchTerm.trim().toLowerCase();
  const filtered = PRODUCTS.filter((p) => {
    if (activeFilter !== 'all' && p.category !== activeFilter) return false;
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.origin.toLowerCase().includes(q) ||
      p.notes.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  });

  if (countEl) {
    countEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'lot' : 'lots'} available`;
  }

  if (!filtered.length) {
    grid.innerHTML = `<p style="padding-block:2.5rem;color:var(--ink-muted);grid-column:1 / -1;">No harvests matched your search.</p>`;
    return;
  }

  grid.innerHTML = filtered.map((p) => {
    const vIdx = variantChoice[p.id] || 0;
    const activeVar = p.variants[vIdx];
    const variantsHtml = p.variants.map((v, idx) => `
      <button
        type="button"
        class="ce-var-text ${idx === vIdx ? 'is-active' : ''}"
        data-sku="${p.id}"
        data-vidx="${idx}"
      >${v.label}</button>
    `).join('');

    return `
      <article class="ce-menu-row">
        <img
          class="ce-menu-thumb"
          src="${p.img}"
          alt="${p.name}"
          loading="lazy"
          onerror="this.onerror=null; this.src='${p.fallbackImg}';"
        />
        <div style="flex:1;min-width:0;">
          <div style="display:flex;align-items:baseline;justify-content:space-between;gap:0.65rem;">
            <h3 style="margin:0;font-size:14.5px;font-weight:500;color:var(--ink);min-width:0;">${p.name}</h3>
            <span class="font-mono-tech" style="font-size:13.5px;color:var(--ink);flex-shrink:0;">${formatINR(activeVar.price)}</span>
          </div>
          <div class="ce-menu-notes">${p.notes}</div>
          <div class="ce-menu-variants">${variantsHtml}</div>
        </div>
        <button type="button" class="ce-menu-add" data-add-sku="${p.id}">Add</button>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-vidx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      variantChoice[btn.dataset.sku] = Number(btn.dataset.vidx);
      renderCatalog();
      if (PILLARS[activePillar] && PILLARS[activePillar].skuId === btn.dataset.sku) {
        renderStageSpec(activePillar);
      }
    });
  });

  grid.querySelectorAll('[data-add-sku]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const skuId = btn.dataset.addSku;
      addToCart(skuId, variantChoice[skuId] || 0);
      btn.textContent = 'Added';
      setTimeout(() => { btn.textContent = 'Add'; }, 900);
    });
  });
}

function initCatalogControls() {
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

  renderCatalog();
}

/* ============================================================================
   CHAPTER 8: STICKY EXPERIENCE STEPPER & 4-ESTATE TASTING BOX
   ============================================================================ */
function initExperienceStepper() {
  const steps = Array.from(document.querySelectorAll('.ce-exp-step'));
  const img = document.getElementById('expVisualImg');
  if (!steps.length || !img) return;

  const activate = (stepEl) => {
    steps.forEach((s) => s.classList.toggle('is-active', s === stepEl));
    const nextSrc = stepEl.dataset.img;
    if (nextSrc && img.getAttribute('src') !== nextSrc) {
      img.style.opacity = '0.35';
      setTimeout(() => {
        img.src = nextSrc;
        img.style.opacity = '1';
      }, 150);
    }
  };

  steps.forEach((stepEl) => {
    stepEl.addEventListener('click', () => activate(stepEl));
  });

  if (window.gsap && window.ScrollTrigger) {
    steps.forEach((stepEl) => {
      window.ScrollTrigger.create({
        trigger: stepEl,
        start: 'top 56%',
        end: 'bottom 44%',
        onEnter: () => activate(stepEl),
        onEnterBack: () => activate(stepEl)
      });
    });
  }

  const boxBtn = document.getElementById('addTastingBoxBtn');
  if (boxBtn) {
    boxBtn.addEventListener('click', () => {
      ['ce-cf-01', 'ce-te-01', 'ce-hn-01', 'ce-sn-01'].forEach((id) => addToCart(id, 0, true));
      promoApplied = true;
      renderCart();
      showToast('Four-estate tasting box added');
      openOverlay('cartDrawer');
    });
  }
}

/* ============================================================================
   SHOPPING CART, CHECKOUT & ORDER MANAGEMENT ENGINE
   ============================================================================ */
function addToCart(skuId, vIdx = 0, silent = false) {
  const sku = getProduct(skuId);
  if (!sku) return;
  const v = sku.variants[vIdx] || sku.variants[0];
  const key = `${sku.id}__${vIdx}`;
  const existing = cart.find((item) => item.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key,
      id: sku.id,
      name: sku.name,
      variant: v.label,
      price: v.price,
      img: sku.img,
      qty: 1
    });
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
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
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

  if (shipMsg) {
    shipMsg.textContent = rem === 0 && count > 0
      ? 'Complimentary pan-India dispatch unlocked'
      : `Add ${formatINR(rem)} more for complimentary dispatch`;
  }
  if (shipBar) shipBar.style.width = `${pct}%`;

  if (list) {
    if (!cart.length) {
      list.innerHTML = `<p style="color:var(--ink-muted);font-size:14px;padding-block:2rem;">Your shopping bag is currently empty.</p>`;
    } else {
      list.innerHTML = cart.map((item) => `
        <div style="display:flex;align-items:center;gap:0.9rem;padding-block:1rem;border-bottom:1px solid var(--hairline);">
          <img src="${item.img}" alt="${item.name}" style="width:48px;height:48px;border-radius:9999px;object-fit:cover;border:1px solid var(--hairline);flex-shrink:0;" onerror="this.onerror=null; this.src='assets/hero_coffee.jpg';" />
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

        <div class="ce-progress-track" style="margin-bottom:0.85rem;">
          <div class="ce-progress-fill" style="width:${stagePct}%;"></div>
        </div>

        <div class="ce-thermal-receipt">
          <div style="text-align:center;border-bottom:1px dashed rgba(20,18,16,0.28);padding-bottom:0.65rem;margin-bottom:0.65rem;">
            <div style="font-weight:600;letter-spacing:0.12em;">CONTINENTAL ESTATES</div>
            <div style="font-size:10.5px;opacity:0.75;">TAX INVOICE · ${o.date}</div>
          </div>
          <div style="margin-bottom:0.6rem;font-size:11px;">
            <div>CONSIGNEE: ${o.customer}</div>
            <div>DESTINATION: ${o.city}</div>
            <div>PAYMENT: ${o.payment}</div>
          </div>
          <div style="border-top:1px dashed rgba(20,18,16,0.28);border-bottom:1px dashed rgba(20,18,16,0.28);padding-block:0.55rem;display:flex;flex-direction:column;gap:0.3rem;">
            ${itemsLines}
          </div>
          <div style="margin-top:0.55rem;display:flex;flex-direction:column;gap:0.2rem;">
            <div style="display:flex;justify-content:space-between;"><span>SUBTOTAL</span><span>${formatINR(o.subtotal)}</span></div>
            ${o.discount > 0 ? `<div style="display:flex;justify-content:space-between;"><span>DISCOUNT</span><span>-${formatINR(o.discount)}</span></div>` : ''}
            <div style="display:flex;justify-content:space-between;"><span>GST (5%)</span><span>${formatINR(o.tax)}</span></div>
            <div style="display:flex;justify-content:space-between;font-weight:600;margin-top:0.3rem;padding-top:0.3rem;border-top:1px solid rgba(20,18,16,0.25);">
              <span>TOTAL PAID</span><span>${formatINR(o.total)}</span>
            </div>
          </div>
        </div>

        ${o.stageIndex < ORDER_STAGES.length - 1 ? `
          <div style="margin-top:0.85rem;">
            <button type="button" class="btn-hairline" style="font-size:12px;padding:0.45rem 0.9rem;" data-advance-order="${idx}">Advance dispatch stage</button>
          </div>
        ` : ''}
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

/* ============================================================================
   OVERLAYS & NAVIGATION STATE MACHINE
   ============================================================================ */
function closeOverlays() {
  const backdrop = document.getElementById('ceBackdrop');
  if (backdrop) backdrop.classList.remove('is-open');
  ['cartDrawer', 'ordersDrawer', 'checkoutModal'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.classList.remove('is-open');
      el.setAttribute('aria-hidden', 'true');
    }
  });
}

function openOverlay(id) {
  closeOverlays();
  const backdrop = document.getElementById('ceBackdrop');
  const el = document.getElementById(id);
  if (backdrop) backdrop.classList.add('is-open');
  if (el) {
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
  }
}

function initCommerceWiring() {
  const backdrop = document.getElementById('ceBackdrop');
  if (backdrop) backdrop.addEventListener('click', closeOverlays);

  document.querySelectorAll('[data-close-overlay]').forEach((btn) => {
    btn.addEventListener('click', closeOverlays);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeOverlays();
  });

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
      if (!cart.length) {
        showToast('Add a harvest lot before checkout');
        return;
      }
      renderCart();
      openOverlay('checkoutModal');
    });
  }

  const applyPromo = document.getElementById('applyPromoBtn');
  const promoInput = document.getElementById('promoInput');
  if (applyPromo && promoInput) {
    applyPromo.addEventListener('click', () => {
      const code = promoInput.value.trim().toUpperCase();
      if (code === 'ESTATE10') {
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
      const paymentLabels = {
        upi: 'UPI Instant Pay',
        card: 'Credit / Debit Card',
        razorpay: 'Razorpay Netbanking',
        cod: 'Cash on Delivery'
      };
      const name = document.getElementById('custName').value.trim() || 'Guest';
      const company = document.getElementById('custCompany').value.trim();
      const city = document.getElementById('custCity').value.trim() || 'India';
      const orderNum = 'CE-2026-' + String(Math.floor(1000 + Math.random() * 8999));

      orders.unshift({
        orderId: orderNum,
        date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ' IST',
        customer: company ? `${name} (${company})` : name,
        city,
        payment: paymentLabels[selectedPayment] || 'UPI Instant Pay',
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

/* ============================================================================
   LENIS MOMENTUM + NAV GLASS-TO-SOLID STATE MACHINE
   ============================================================================ */
function initSmoothScroll() {
  const nav = document.getElementById('ceNav');
  const syncNav = () => {
    if (!nav) return;
    nav.classList.toggle('is-solid', window.scrollY > window.innerHeight * 0.72);
  };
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
      const raf = (time) => {
        lenis.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          e.preventDefault();
          const isCinema = target.classList.contains('ce-cinema-track');
          lenis.scrollTo(target, { offset: isCinema ? 0 : -72 });
        }
      });
    });
  }
}

function boot() {
  runPreloader();
  initSmoothScroll();
  initCinemaChapters();
  initSignatureCollection();
  initCatalogControls();
  initExperienceStepper();
  initCommerceWiring();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
