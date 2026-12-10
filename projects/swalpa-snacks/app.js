/**
 * ============================================================================
 * SWALPA SNACKS — UNSLOP INTERACTIVE ENGINE & EDITORIAL SCROLL CHOREOGRAPHY
 * ============================================================================
 * - Zero unicode emojis (100% crisp stroke SVGs)
 * - Uniform-baseline stand-up pouch cards with parabolic flying add-to-cart
 * - Multi-plane 3D Z-depth Tasting Room synced to scroll & pointer perspective
 * - Masked split-line hero reveal, clip-path collection wipes & SVG brush draw
 */

(function () {
  const { PRODUCTS, COLLECTIONS, REVIEWS, ASSET_BASE, Store } = window.SWALPA_DATA;

  const SHORT_NAMES = {
    chakli: 'Swalpa Chakli',
    nippattu: 'Swalpa Nippattu',
    periperi: 'Peri Peri Chakli',
    kodubale: 'Swalpa Kodubale',
    muruku: 'Butter Muruku',
    'combo-all5': 'All 5 Snacks Combo',
    'combo-3chakli': '3-Type Chakli Combo',
    stickers: 'Bengaluru Stickers'
  };

  const TASTE_KEYS = ['chakli', 'periperi', 'kodubale', 'nippattu', 'muruku'];
  const selectedVariants = {};
  PRODUCTS.forEach((p) => { selectedVariants[p.id] = 0; });

  let activeCat = 'all';
  let activeSort = 'featured';
  let activeTasteKey = 'chakli';
  let mixSelections = [];
  let toastTimer = null;

  function showToast(msg) {
    const el = document.getElementById('swpToast');
    const txt = document.getElementById('swpToastText');
    if (!el || !txt) return;
    txt.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2600);
  }

  /* ==========================================================================
     PARABOLIC FLYING ADD-TO-CART (CRISP PHYSICAL MOTION, ZERO NEON GLOW)
     ========================================================================== */
  function flyToCart(sourceEl, imgSrc) {
    const cartBtn = document.getElementById('headerCartBtn');
    if (!cartBtn || !sourceEl) {
      triggerCartCatch();
      return;
    }

    const sRect = sourceEl.getBoundingClientRect();
    const tRect = cartBtn.getBoundingClientRect();

    const startX = sRect.left + sRect.width * 0.5 - 36;
    const startY = sRect.top + sRect.height * 0.5 - 43;
    const endX = tRect.left + tRect.width * 0.5 - 36;
    const endY = tRect.top + tRect.height * 0.5 - 43;

    const ctrlX = (startX + endX) * 0.5 + (startX < endX ? -55 : 55);
    const ctrlY = Math.min(startY, endY) - Math.max(110, Math.min(220, Math.abs(startY - endY) * 0.4));

    const fly = document.createElement('div');
    fly.className = 'swp-fly-projectile';
    fly.style.left = `${startX}px`;
    fly.style.top = `${startY}px`;
    fly.innerHTML = `<img src="${imgSrc}" alt="" />`;
    document.body.appendChild(fly);

    const duration = 640;
    const t0 = performance.now();

    function step(now) {
      const raw = Math.min(1, (now - t0) / duration);
      const t = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
      const inv = 1 - t;

      const x = inv * inv * startX + 2 * inv * t * ctrlX + t * t * endX;
      const y = inv * inv * startY + 2 * inv * t * ctrlY + t * t * endY;
      const scale = raw < 0.25 ? 1 + (raw / 0.25) * 0.14 : 1.14 - ((raw - 0.25) / 0.75) * 0.9;
      const rotZ = raw * 220 * (startX < endX ? 1 : -1);

      fly.style.left = `${x}px`;
      fly.style.top = `${y}px`;
      fly.style.transform = `perspective(700px) rotateZ(${rotZ}deg) scale(${scale.toFixed(3)})`;
      fly.style.opacity = raw > 0.86 ? String(1 - (raw - 0.86) / 0.14) : '1';

      if (raw < 1) requestAnimationFrame(step);
      else {
        fly.remove();
        triggerCartCatch();
      }
    }
    requestAnimationFrame(step);
  }

  function triggerCartCatch() {
    const cartBtn = document.getElementById('headerCartBtn');
    if (!cartBtn) return;
    cartBtn.classList.remove('is-catching');
    void cartBtn.offsetWidth;
    cartBtn.classList.add('is-catching');

    const rect = cartBtn.getBoundingClientRect();
    const pop = document.createElement('div');
    pop.className = 'swp-cart-plus-pop';
    pop.textContent = '+1';
    pop.style.left = `${rect.left + rect.width * 0.5}px`;
    pop.style.top = `${rect.top - 6}px`;
    document.body.appendChild(pop);
    setTimeout(() => pop.remove(), 740);
  }

  /* ==========================================================================
     UNIFORM-BASELINE PRODUCT CARD RENDERER (EXACT REFERENCE ALIGNMENT)
     ========================================================================== */
  function buildProductCardHTML(p, contextPrefix) {
    const vIdx = selectedVariants[p.id] || 0;
    const v = p.variants[vIdx] || p.variants[0];
    const key = `${p.id}__${vIdx}`;
    const cartItem = Store.getCart().find((c) => c.key === key);
    const qty = cartItem ? cartItem.qty : 0;
    const shortName = SHORT_NAMES[p.id] || p.name;

    const actionBtn = qty > 0
      ? `<div class="swp-qty-stepper" data-stepper-key="${key}">
           <button type="button" data-qty-delta="-1" data-prod-id="${p.id}" data-v-idx="${vIdx}" aria-label="Decrease quantity">&minus;</button>
           <span>${qty}</span>
           <button type="button" data-qty-delta="1" data-prod-id="${p.id}" data-v-idx="${vIdx}" aria-label="Increase quantity">+</button>
         </div>`
      : `<button type="button" class="swp-add-sq-btn" data-fly-add="${p.id}" data-v-idx="${vIdx}" aria-label="Add ${shortName} to cart">
           <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
             <circle cx="9" cy="20" r="1.4"></circle>
             <circle cx="18" cy="20" r="1.4"></circle>
             <path d="M2 3h3l2.2 10.5a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L21.5 7H6.2"></path>
           </svg>
         </button>`;

    const variantChips = p.variants.length > 1
      ? `<div class="swp-pouch-variants">
           ${p.variants.map((vr, i) => `
             <button type="button" class="swp-v-chip ${i === vIdx ? 'is-active' : ''}" data-pick-var="${p.id}" data-v-idx="${i}">${vr.shortLabel}</button>
           `).join('')}
         </div>`
      : `<div class="swp-pouch-variants"><span class="swp-v-chip is-active">${v.shortLabel}</span></div>`;

    return `
      <article class="swp-pouch-card tilt-card" data-card-prod="${p.id}" id="${contextPrefix}-${p.id}">
        <div class="swp-pouch-stage" data-open-pdp="${p.id}" title="Click to inspect ${shortName}">
          <img class="swp-pouch-img" src="${p.img}" alt="${shortName}" loading="lazy" />
          <div class="card-glare"></div>
        </div>
        <div class="swp-pouch-meta">
          <div class="swp-pouch-name-row">
            <h3 class="swp-pouch-name" data-open-pdp="${p.id}">${shortName}</h3>
            <span class="swp-pouch-weight">${v.grams ? v.grams + 'g' : p.weight}</span>
          </div>
          ${variantChips}
          <div class="swp-pouch-bottom">
            <div class="swp-price-block">
              <div class="swp-price-row">
                <span class="swp-price">${Store.formatINR(v.price)}</span>
                ${v.mrp > v.price ? `<span class="swp-mrp">${Store.formatINR(v.mrp)}</span>` : ''}
              </div>
              <div class="swp-stars">
                <span class="swp-stars-icons" aria-label="5 out of 5 stars">★★★★★</span>
                <span>(${p.reviews.toLocaleString('en-IN')})</span>
              </div>
            </div>
            ${actionBtn}
          </div>
        </div>
      </article>
    `;
  }

  function renderCollections() {
    const grid = document.getElementById('collectionsGrid');
    if (!grid) return;
    grid.innerHTML = COLLECTIONS.map((c) => `
      <button type="button" class="swp-col-card tilt-card" data-col-filter="${c.filter}">
        <img src="${c.img}" alt="${c.title}" loading="lazy" />
        <div class="swp-col-caption">
          <div class="swp-col-title">${c.title}</div>
        </div>
        <div class="card-glare"></div>
      </button>
    `).join('');

    grid.querySelectorAll('.swp-col-card').forEach((card) => {
      card.addEventListener('click', () => {
        activeCat = card.dataset.colFilter;
        document.querySelectorAll('#catalogFilterTabs .swp-filter-tab').forEach((t) => {
          t.classList.toggle('is-active', t.dataset.cat === activeCat);
        });
        renderCatalog();
        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
      });
    });
    attach3DTilt(grid.querySelectorAll('.tilt-card'));
  }

  function renderBestSellers() {
    const grid = document.getElementById('bestSellersGrid');
    if (!grid) return;
    const intro = grid.querySelector('.swp-bestsellers-intro');
    const best = PRODUCTS.filter((p) => p.bestSeller).slice(0, 4);
    grid.innerHTML = '';
    if (intro) grid.appendChild(intro);
    grid.insertAdjacentHTML('beforeend', best.map((p) => buildProductCardHTML(p, 'bs')).join(''));
    attach3DTilt(grid.querySelectorAll('.tilt-card'));
  }

  function renderCatalog() {
    const grid = document.getElementById('catalogGrid');
    if (!grid) return;
    let items = activeCat === 'all' ? [...PRODUCTS] : PRODUCTS.filter((p) => p.category === activeCat);
    if (activeSort === 'price-asc') items.sort((a, b) => a.price - b.price);
    else if (activeSort === 'price-desc') items.sort((a, b) => b.price - a.price);
    else if (activeSort === 'rating') items.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);

    grid.innerHTML = items.map((p) => buildProductCardHTML(p, 'cat')).join('');
    attach3DTilt(grid.querySelectorAll('.tilt-card'));
  }

  function renderReviews() {
    const grid = document.getElementById('reviewsGrid');
    if (!grid) return;
    grid.innerHTML = REVIEWS.map((r) => `
      <article class="swp-review-card">
        <div class="swp-review-top">
          <div class="swp-avatar-circle" style="background:${r.avatarBg};">${r.initials}</div>
          <div>
            <div style="color:var(--gold);font-size:0.84rem;letter-spacing:1px;">★★★★★</div>
            <div style="font-size:0.72rem;color:var(--ink-muted);font-weight:600;">${r.product}</div>
          </div>
        </div>
        <p class="swp-review-quote">“${r.quote}”</p>
        <div class="swp-review-author">${r.name}</div>
        <div class="swp-review-role">${r.role}</div>
      </article>
    `).join('');
  }

  /* ==========================================================================
     MULTI-PLANE 3D DEPTH TASTING STAGE
     ========================================================================== */
  function setTastingFlavor(key, animatePop = true) {
    const p = Store.getProduct(key);
    if (!p) return;
    activeTasteKey = key;

    document.querySelectorAll('#tastingFlavorTabs .swp-tasting-dot').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.taste === key);
    });

    const img = document.getElementById('tastingPouchImg');
    if (img && img.getAttribute('src') !== p.img) {
      img.src = p.img;
      img.alt = p.name;
      if (animatePop && window.gsap) {
        window.gsap.fromTo(img, { rotateY: -18, scale: 0.93, opacity: 0.5 }, { rotateY: 0, scale: 1, opacity: 1, duration: 0.52, ease: 'power3.out' });
      }
    }

    document.getElementById('tasteKannada').textContent = p.kannada;
    document.getElementById('tasteTitle').textContent = p.name;
    document.getElementById('tasteTagline').textContent = `“${p.tagline}”`;
    document.getElementById('tasteDesc').textContent = p.description;
    document.getElementById('tasteHeatLabel').textContent = `${p.heatLevel} / 5`;
    document.getElementById('tasteHeatFill').style.width = `${p.heatLevel * 20}%`;
    document.getElementById('tasteCrunchLabel').textContent = `${p.crunchIndex}%`;
    document.getElementById('tasteCrunchFill').style.width = `${p.crunchIndex}%`;
    document.getElementById('tastePrice').textContent = Store.formatINR(p.price);
    document.getElementById('tasteIngredients').innerHTML = p.ingredients.map((i) => `<span class="swp-ingredient-pill">${i}</span>`).join('');
  }

  function initTastingDepthPhysics() {
    const stage = document.getElementById('tastingDepthStage');
    const rig = document.getElementById('tastingDepthRig');
    if (!stage || !rig) return;

    if (!window.matchMedia('(pointer: coarse)').matches) {
      stage.addEventListener('mousemove', (e) => {
        const r = stage.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -14;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 16;
        rig.style.transform = `rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`;
      });
      stage.addEventListener('mouseleave', () => {
        rig.style.transform = 'rotateX(0deg) rotateY(0deg)';
      });
    }

    document.querySelectorAll('#tastingFlavorTabs .swp-tasting-dot').forEach((btn) => {
      btn.addEventListener('click', () => setTastingFlavor(btn.dataset.taste, true));
    });

    document.getElementById('tasteAddBtn')?.addEventListener('click', () => {
      const p = Store.getProduct(activeTasteKey);
      if (!p) return;
      flyToCart(document.getElementById('tastingPouchImg'), p.img);
      Store.addItem(p.id, 0, 1);
      showToast(`${p.name} added to cart`);
    });

    document.getElementById('tasteInspectBtn')?.addEventListener('click', () => openPdpModal(activeTasteKey));
    setTastingFlavor('chakli', false);
  }

  /* ==========================================================================
     CUSTOM 3-PACK MIX BOX BUILDER
     ========================================================================== */
  function renderMixBuilder() {
    const picker = document.getElementById('mixPickerGrid');
    const slotsEl = document.getElementById('mixSlots');
    const statusEl = document.getElementById('mixCrateStatus');
    const addBtn = document.getElementById('mixAddCartBtn');
    if (!picker || !slotsEl) return;

    const core5 = PRODUCTS.filter((p) => TASTE_KEYS.includes(p.id));
    if (!picker.dataset.built) {
      picker.innerHTML = core5.map((p) => `
        <button type="button" class="swp-mix-tile" data-mix-pick="${p.id}">
          <img src="${p.img}" alt="${p.name}" loading="lazy" />
          <span>${p.name.replace('Swalpa ', '')}</span>
        </button>
      `).join('');
      picker.dataset.built = '1';

      picker.addEventListener('click', (e) => {
        const tile = e.target.closest('[data-mix-pick]');
        if (!tile) return;
        if (mixSelections.length >= 3) {
          showToast('Your 3-Pack Box is full — add it to cart or remove a slot.');
          return;
        }
        const prod = Store.getProduct(tile.dataset.mixPick);
        if (!prod) return;
        mixSelections.push(prod);
        const idx = mixSelections.length - 1;
        renderMixBuilder();
        if (slotsEl.children[idx]) flyBetweenElements(tile, slotsEl.children[idx], prod.img);
      });
    }

    slotsEl.innerHTML = [0, 1, 2].map((idx) => {
      const p = mixSelections[idx];
      if (!p) return `<div class="swp-mix-slot"><span class="font-mono" style="font-size:0.7rem;color:rgba(255,255,255,0.42);">SLOT 0${idx + 1}</span></div>`;
      return `
        <div class="swp-mix-slot is-filled">
          <img src="${p.img}" alt="${p.name}" />
          <button type="button" class="swp-mix-slot-remove" data-mix-remove="${idx}" aria-label="Remove ${p.name}">&times;</button>
        </div>
      `;
    }).join('');

    const rem = 3 - mixSelections.length;
    if (statusEl) statusEl.textContent = rem > 0 ? `Pick ${rem} more ${rem === 1 ? 'pouch' : 'pouches'}` : 'Box Ready (3 / 3)';
    if (addBtn) {
      const ready = mixSelections.length === 3;
      addBtn.disabled = !ready;
      addBtn.style.opacity = ready ? '1' : '0.45';
      addBtn.style.cursor = ready ? 'pointer' : 'not-allowed';
    }
  }

  function flyBetweenElements(srcEl, dstEl, imgSrc) {
    const s = srcEl.getBoundingClientRect();
    const d = dstEl.getBoundingClientRect();
    const el = document.createElement('div');
    el.className = 'swp-fly-projectile';
    el.style.width = '54px';
    el.style.height = '64px';
    el.style.left = `${s.left + s.width / 2 - 27}px`;
    el.style.top = `${s.top + s.height / 2 - 32}px`;
    el.innerHTML = `<img src="${imgSrc}" alt="" />`;
    document.body.appendChild(el);

    const t0 = performance.now();
    const animate = (now) => {
      const p = Math.min(1, (now - t0) / 400);
      const ease = 1 - Math.pow(1 - p, 3);
      el.style.left = `${s.left + (d.left - s.left) * ease}px`;
      el.style.top = `${s.top + (d.top - s.top) * ease - Math.sin(p * Math.PI) * 58}px`;
      el.style.transform = `scale(${1 - p * 0.25})`;
      if (p < 1) requestAnimationFrame(animate);
      else el.remove();
    };
    requestAnimationFrame(animate);
  }

  /* ==========================================================================
     CART DRAWER & ORDER HISTORY (ZERO EMOJIS)
     ========================================================================== */
  function syncHeaderAndDrawers() {
    const cart = Store.getCart();
    const totals = Store.calcTotals();

    const badge = document.getElementById('headerCartBadge');
    if (badge) badge.textContent = String(totals.itemCount);

    const sub = document.getElementById('cartDrawerSubtitle');
    if (sub) sub.textContent = `${totals.itemCount} ${totals.itemCount === 1 ? 'item' : 'items'}`;

    const shipText = document.getElementById('cartShipText');
    const shipFill = document.getElementById('cartShipFill');
    if (shipText) {
      shipText.innerHTML = (totals.itemCount > 0 && totals.shipping === 0)
        ? 'Complimentary Karnataka delivery unlocked (2–4 days)'
        : `Add <strong>${Store.formatINR(totals.freeShipRemaining)}</strong> more for complimentary Karnataka delivery`;
    }
    if (shipFill) shipFill.style.width = `${totals.itemCount > 0 && totals.shipping === 0 ? 100 : totals.freeShipPct}%`;

    const itemsWrap = document.getElementById('cartDrawerItems');
    if (itemsWrap) {
      if (!cart.length) {
        itemsWrap.innerHTML = `
          <div style="text-align:center;padding:28px 10px;">
            <img src="${ASSET_BASE}/editorial/cart-kid.png" alt="Swalpa Snacks Cart Mascot" style="width:136px;margin:0 auto 12px;" />
            <h4 style="font-family:var(--font-display);font-size:1.2rem;margin:0 0 6px;">Your snack cart is empty</h4>
            <p style="font-size:0.83rem;color:var(--ink-muted);margin:0 0 18px;">Tap any red cart button to fly fresh Karnataka snacks straight here.</p>
            <button type="button" class="swp-btn swp-btn-vermilion" id="emptyCartQuickFill">Add Swalpa Chakli · ₹129</button>
          </div>
        `;
        itemsWrap.querySelector('#emptyCartQuickFill')?.addEventListener('click', () => {
          Store.addItem('chakli', 0, 1);
          showToast('Swalpa Chakli added to cart');
        });
      } else {
        const hasSticker = cart.some((c) => c.id === 'stickers');
        itemsWrap.innerHTML = cart.map((item) => `
          <div class="swp-cart-item">
            <img src="${item.img}" alt="${item.name}" />
            <div style="flex:1;min-width:0;">
              <div style="display:flex;justify-content:space-between;gap:8px;align-items:start;">
                <div>
                  <div style="font-weight:700;font-size:0.88rem;color:var(--ink);">${item.name}</div>
                  <div style="font-size:0.74rem;color:var(--ink-muted);">${item.variant}</div>
                </div>
                <button type="button" data-cart-remove="${item.key}" aria-label="Remove item" style="border:none;background:none;color:var(--ink-muted);font-size:1.1rem;cursor:pointer;">&times;</button>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;margin-top:9px;">
                <div style="display:inline-flex;align-items:center;gap:10px;background:#fff;border:1px solid var(--border);border-radius:99px;padding:3px 10px;">
                  <button type="button" data-cart-delta="-1" data-cart-key="${item.key}" style="border:none;background:none;font-weight:700;font-size:0.95rem;cursor:pointer;color:var(--vermilion);">&minus;</button>
                  <span class="font-mono" style="font-size:0.8rem;font-weight:700;">${item.qty}</span>
                  <button type="button" data-cart-delta="1" data-cart-key="${item.key}" style="border:none;background:none;font-weight:700;font-size:0.95rem;cursor:pointer;color:var(--vermilion);">+</button>
                </div>
                <strong class="font-mono" style="font-size:0.9rem;">${Store.formatINR(item.price * item.qty)}</strong>
              </div>
            </div>
          </div>
        `).join('') + (!hasSticker ? `
          <div style="padding:11px;border-radius:12px;border:1px dashed var(--border-strong);background:var(--cream);display:flex;align-items:center;gap:11px;">
            <img src="${ASSET_BASE}/products/stickers-1.jpg" alt="Bengaluru Sticker Sheet" style="width:48px;height:48px;border-radius:7px;object-fit:cover;" />
            <div style="flex:1;">
              <div style="font-size:0.79rem;font-weight:700;">Bengaluru Sticker Sheet</div>
              <div style="font-size:0.71rem;color:var(--ink-muted);">10 vinyl stickers · <strong class="font-mono" style="color:var(--vermilion);">₹39</strong></div>
            </div>
            <button type="button" id="upsellStickerBtn" class="swp-btn swp-btn-dark" style="padding:7px 12px;font-size:0.74rem;">Add</button>
          </div>
        ` : '');

        itemsWrap.querySelectorAll('[data-cart-delta]').forEach((b) => b.addEventListener('click', () => Store.updateQty(b.dataset.cartKey, Number(b.dataset.cartDelta))));
        itemsWrap.querySelectorAll('[data-cart-remove]').forEach((b) => b.addEventListener('click', () => Store.removeItem(b.dataset.cartRemove)));
        itemsWrap.querySelector('#upsellStickerBtn')?.addEventListener('click', () => {
          Store.addItem('stickers', 0, 1);
          showToast('Bengaluru Sticker Sheet added');
        });
      }
    }

    document.getElementById('drawerSub').textContent = Store.formatINR(totals.subtotal);
    document.getElementById('drawerDiscRow').style.display = totals.discount > 0 ? 'flex' : 'none';
    document.getElementById('drawerDisc').textContent = `-${Store.formatINR(totals.discount)}`;
    document.getElementById('drawerShip').textContent = totals.itemCount === 0 ? '₹0' : (totals.shipping === 0 ? 'FREE' : Store.formatINR(totals.shipping));
    document.getElementById('drawerTotal').textContent = Store.formatINR(totals.total);

    const promoMsg = document.getElementById('drawerPromoMsg');
    if (promoMsg) {
      if (totals.promoCode) {
        promoMsg.style.display = 'block';
        promoMsg.textContent = `Applied ${totals.promoCode} (-${Store.formatINR(totals.discount)})`;
      } else {
        promoMsg.style.display = 'none';
      }
    }

    renderBestSellers();
    renderCatalog();
  }

  function renderOrdersDrawer() {
    const body = document.getElementById('ordersDrawerBody');
    if (!body) return;
    const orders = Store.getOrders();
    const stages = ['Confirmed', 'Fried Fresh', 'Dispatched', 'Delivered'];
    body.innerHTML = orders.map((o) => `
      <div style="background:var(--cream);border:1px solid var(--border);border-radius:14px;padding:15px;">
        <div style="display:flex;justify-content:space-between;align-items:baseline;">
          <strong class="font-mono" style="color:var(--vermilion);font-size:0.86rem;">${o.id}</strong>
          <span style="font-size:0.72rem;color:var(--ink-muted);">${o.date}</span>
        </div>
        <div style="font-size:0.82rem;margin-top:5px;"><strong>${o.customer}</strong> · ${o.city} ${o.pin || ''}</div>
        <div style="font-size:0.74rem;color:var(--ink-muted);margin-top:2px;">${o.paymentMethod}</div>
        <div style="margin-top:10px;padding-top:8px;border-top:1px dashed var(--border);display:flex;flex-direction:column;gap:4px;font-size:0.78rem;">
          ${o.items.map((it) => `<div style="display:flex;justify-content:space-between;"><span>${it.qty}× ${it.name}</span><span class="font-mono">${Store.formatINR(it.price * it.qty)}</span></div>`).join('')}
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:10px;font-weight:800;font-size:0.88rem;">
          <span>Total Paid</span>
          <span class="font-mono">${Store.formatINR(o.total)}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-top:11px;">
          ${stages.map((st, idx) => `
            <div style="text-align:center;font-size:0.64rem;font-weight:700;padding:5px 2px;border-radius:5px;background:${idx <= o.stage ? 'var(--forest)' : 'rgba(23,26,31,0.08)'};color:${idx <= o.stage ? '#fff' : 'var(--ink-muted)'};">${st}</div>
          `).join('')}
        </div>
      </div>
    `).join('');
  }

  /* ==========================================================================
     MULTI-ANGLE PRODUCT DETAIL MODAL
     ========================================================================== */
  function openPdpModal(productId) {
    const p = Store.getProduct(productId);
    const content = document.getElementById('pdpModalContent');
    if (!p || !content) return;

    let activeImgIdx = 0;
    let chosenVar = selectedVariants[p.id] || 0;

    function paint() {
      const v = p.variants[chosenVar] || p.variants[0];
      content.innerHTML = `
        <div class="swp-pdp-grid">
          <div>
            <div class="swp-pdp-main-img">
              <img id="pdpMainImg" src="${p.gallery[activeImgIdx].src}" alt="${p.name} — ${p.gallery[activeImgIdx].label}" />
            </div>
            <div class="swp-pdp-thumbs">
              ${p.gallery.map((g, idx) => `
                <button type="button" class="swp-pdp-thumb ${idx === activeImgIdx ? 'is-active' : ''}" data-pdp-thumb="${idx}" title="${g.label}">
                  <img src="${g.src}" alt="${g.label}" />
                </button>
              `).join('')}
            </div>
          </div>

          <div style="display:flex;flex-direction:column;justify-content:space-between;gap:14px;">
            <div>
              <div style="font-size:0.74rem;color:var(--forest);font-weight:700;letter-spacing:0.06em;text-transform:uppercase;margin-bottom:6px;">
                100% Vegetarian · Zero Palm Oil
              </div>
              <h3 style="font-family:var(--font-display);font-size:1.8rem;line-height:1.1;margin:0;">${p.name} <span style="font-size:0.95rem;color:var(--ink-muted);font-weight:500;">${p.kannada}</span></h3>
              <p style="font-style:italic;font-family:var(--font-display);color:var(--vermilion);margin:6px 0 10px;font-size:0.98rem;">“${p.tagline}”</p>

              <div style="display:flex;align-items:baseline;gap:10px;margin:10px 0;">
                <span class="font-mono" style="font-size:1.5rem;font-weight:800;color:var(--ink);">${Store.formatINR(v.price)}</span>
                ${v.mrp > v.price ? `<span class="font-mono" style="font-size:0.92rem;text-decoration:line-through;color:var(--ink-muted);">${Store.formatINR(v.mrp)}</span>` : ''}
                <span style="font-size:0.78rem;color:var(--gold);font-weight:700;">★★★★★ <span style="color:var(--ink-muted);">${p.rating} (${p.reviews})</span></span>
              </div>

              <p style="font-size:0.87rem;color:var(--ink-secondary);line-height:1.65;margin:10px 0 14px;">${p.description}</p>

              <div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;color:var(--ink-muted);margin-bottom:8px;">Select Pack Size</div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
                ${p.variants.map((vr, i) => `
                  <button type="button" class="swp-filter-tab ${i === chosenVar ? 'is-active' : ''}" data-pdp-var="${i}" style="padding:7px 13px;font-size:0.78rem;">
                    ${vr.label} · ${Store.formatINR(vr.price)}
                  </button>
                `).join('')}
              </div>

              <div style="background:var(--cream);border-radius:10px;padding:12px 14px;font-size:0.78rem;color:var(--ink-secondary);line-height:1.6;">
                <strong>Ingredients:</strong> ${p.ingredients.join(' · ')}<br />
                <strong>Freshness:</strong> ${p.shelfLife} · Karnataka delivery in 2–4 days
              </div>
            </div>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:6px;">
              <button type="button" id="pdpAddBtn" class="swp-btn swp-btn-outline-dark">Add to Cart</button>
              <button type="button" id="pdpBuyNowBtn" class="swp-btn swp-btn-vermilion">Buy Now</button>
            </div>
          </div>
        </div>
      `;

      content.querySelectorAll('[data-pdp-thumb]').forEach((b) => b.addEventListener('click', () => { activeImgIdx = Number(b.dataset.pdpThumb); paint(); }));
      content.querySelectorAll('[data-pdp-var]').forEach((b) => b.addEventListener('click', () => { chosenVar = Number(b.dataset.pdpVar); selectedVariants[p.id] = chosenVar; paint(); }));
      content.querySelector('#pdpAddBtn')?.addEventListener('click', () => {
        const imgEl = content.querySelector('#pdpMainImg');
        Store.addItem(p.id, chosenVar, 1);
        closeAllOverlays();
        flyToCart(imgEl, p.img);
        showToast(`${p.name} added to cart`);
      });
      content.querySelector('#pdpBuyNowBtn')?.addEventListener('click', () => {
        Store.addItem(p.id, chosenVar, 1);
        window.location.href = '/projects/swalpa-snacks/checkout.html';
      });
    }

    paint();
    openOverlay('pdpModal');
  }

  function openOverlay(id) {
    closeAllOverlays();
    document.getElementById('swpBackdrop')?.classList.add('is-open');
    const el = document.getElementById(id);
    if (el) { el.classList.add('is-open'); el.setAttribute('aria-hidden', 'false'); }
  }

  function closeAllOverlays() {
    document.getElementById('swpBackdrop')?.classList.remove('is-open');
    ['cartDrawer', 'ordersDrawer', 'mobileNavDrawer', 'pdpModal'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) { el.classList.remove('is-open'); el.setAttribute('aria-hidden', 'true'); }
    });
  }

  /* ==========================================================================
     3D CARD PERSPECTIVE TILT & MAGNETIC PULL
     ========================================================================== */
  function attach3DTilt(nodes) {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    nodes.forEach((card) => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = '1';
      const glare = card.querySelector('.card-glare');

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rx = ((y - rect.height / 2) / (rect.height / 2)) * -5.5;
        const ry = ((x - rect.width / 2) / (rect.width / 2)) * 5.5;
        card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
        if (glare) {
          glare.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.22) 0%, transparent 60%)`;
          glare.style.opacity = '1';
        }
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        if (glare) glare.style.opacity = '0';
      });
    });
  }

  function initMagneticButtons() {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    document.querySelectorAll('.magnetic-btn').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.2;
        const y = (e.clientY - r.top - r.height / 2) * 0.2;
        btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = 'translate3d(0, 0, 0)'; });
    });
  }

  function initInteractions() {
    document.addEventListener('click', (e) => {
      const pickVar = e.target.closest('[data-pick-var]');
      if (pickVar) {
        selectedVariants[pickVar.dataset.pickVar] = Number(pickVar.dataset.vIdx);
        renderBestSellers();
        renderCatalog();
        return;
      }

      const flyBtn = e.target.closest('[data-fly-add]');
      if (flyBtn) {
        const prodId = flyBtn.dataset.flyAdd;
        const vIdx = Number(flyBtn.dataset.vIdx || 0);
        const p = Store.getProduct(prodId);
        if (!p) return;
        const card = flyBtn.closest('.swp-pouch-card');
        flyToCart(card?.querySelector('.swp-pouch-img') || flyBtn, p.img);
        Store.addItem(prodId, vIdx, 1);
        showToast(`${SHORT_NAMES[p.id] || p.name} added to cart`);
        return;
      }

      const qtyBtn = e.target.closest('[data-qty-delta]');
      if (qtyBtn) {
        const prodId = qtyBtn.dataset.prodId;
        const vIdx = Number(qtyBtn.dataset.vIdx || 0);
        const delta = Number(qtyBtn.dataset.qtyDelta);
        const p = Store.getProduct(prodId);
        if (delta > 0 && p) {
          const card = qtyBtn.closest('.swp-pouch-card');
          flyToCart(card?.querySelector('.swp-pouch-img') || qtyBtn, p.img);
        }
        Store.updateQty(`${prodId}__${vIdx}`, delta);
        return;
      }

      const openPdp = e.target.closest('[data-open-pdp]');
      if (openPdp) { openPdpModal(openPdp.dataset.openPdp); return; }

      const mixRemove = e.target.closest('[data-mix-remove]');
      if (mixRemove) { mixSelections.splice(Number(mixRemove.dataset.mixRemove), 1); renderMixBuilder(); return; }

      const jumpCat = e.target.closest('[data-jump-cat]');
      if (jumpCat) {
        activeCat = jumpCat.dataset.jumpCat;
        document.querySelectorAll('#catalogFilterTabs .swp-filter-tab').forEach((t) => t.classList.toggle('is-active', t.dataset.cat === activeCat));
        renderCatalog();
      }
    });

    // Hero 3D Flavor Switcher
    document.querySelectorAll('[data-hero-flavor]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.heroFlavor;
        document.querySelectorAll('[data-hero-flavor]').forEach((b) => b.classList.toggle('is-active', b === btn));
        if (typeof window.setHero3DFlavor === 'function') window.setHero3DFlavor(key);
        const p = Store.getProduct(key);
        const lbl = document.getElementById('heroQuickPrice');
        if (p && lbl) lbl.textContent = `Add ${Store.formatINR(p.price)}`;
      });
    });

    document.getElementById('heroQuickAddBtn')?.addEventListener('click', (e) => {
      const key = (typeof window.getHero3DFlavor === 'function' ? window.getHero3DFlavor() : 'chakli');
      const p = Store.getProduct(key) || PRODUCTS[0];
      flyToCart(document.getElementById('hero3dWrap') || e.currentTarget, p.img);
      Store.addItem(p.id, 0, 1);
      showToast(`${p.name} added to cart`);
    });

    // Mix Box buttons
    document.getElementById('mixResetBtn')?.addEventListener('click', () => { mixSelections = []; renderMixBuilder(); });
    document.getElementById('mixAddCartBtn')?.addEventListener('click', () => {
      if (mixSelections.length !== 3) return;
      const names = mixSelections.map((p) => p.name.replace('Swalpa ', '')).join(' + ');
      Store.addItem(null, 0, 1, {
        key: `custom-mix__${mixSelections.map((p) => p.id).sort().join('-')}`,
        id: 'custom-mix',
        name: 'Custom 3-Pack Mix Box',
        variant: names,
        price: 369,
        mrp: 397,
        img: `${ASSET_BASE}/products/combo-all5.jpg`
      });
      flyToCart(document.getElementById('mixCrateBox'), `${ASSET_BASE}/products/combo-all5.jpg`);
      showToast('Custom 3-Pack Mix Box added with free delivery');
      mixSelections = [];
      renderMixBuilder();
    });

    // Catalog Filters & Sorting
    document.querySelectorAll('#catalogFilterTabs .swp-filter-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.cat;
        document.querySelectorAll('#catalogFilterTabs .swp-filter-tab').forEach((t) => t.classList.toggle('is-active', t === btn));
        renderCatalog();
      });
    });
    document.getElementById('catalogSortSelect')?.addEventListener('change', (e) => { activeSort = e.target.value; renderCatalog(); });

    // Overlays
    document.getElementById('headerCartBtn')?.addEventListener('click', () => openOverlay('cartDrawer'));
    document.getElementById('footerCartBtn')?.addEventListener('click', () => openOverlay('cartDrawer'));
    document.getElementById('headerOrdersBtn')?.addEventListener('click', () => { renderOrdersDrawer(); openOverlay('ordersDrawer'); });
    document.getElementById('footerTrackBtn')?.addEventListener('click', () => { renderOrdersDrawer(); openOverlay('ordersDrawer'); });
    document.getElementById('mobileMenuBtn')?.addEventListener('click', () => openOverlay('mobileNavDrawer'));
    document.getElementById('swpBackdrop')?.addEventListener('click', closeAllOverlays);
    document.querySelectorAll('[data-close-overlays]').forEach((b) => b.addEventListener('click', closeAllOverlays));

    document.getElementById('drawerPromoForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = document.getElementById('drawerPromoInput');
      const res = Store.setPromo(inp?.value || '');
      showToast(res.message);
      if (res.ok && inp) inp.value = '';
    });

    // Live Search
    const searchBtn = document.getElementById('headerSearchBtn');
    const searchPop = document.getElementById('searchPopover');
    const searchInput = document.getElementById('liveSearchInput');
    const searchResults = document.getElementById('liveSearchResults');

    function paintSearch(q) {
      const clean = q.trim().toLowerCase();
      const hits = clean
        ? PRODUCTS.filter((p) => p.name.toLowerCase().includes(clean) || p.shortDesc.toLowerCase().includes(clean) || p.category.includes(clean))
        : PRODUCTS.slice(0, 5);

      searchResults.innerHTML = hits.length ? hits.map((p) => `
        <button type="button" class="swp-search-hit" data-search-pdp="${p.id}">
          <img src="${p.img}" alt="${p.name}" />
          <div style="flex:1;min-width:0;">
            <div style="font-size:0.85rem;font-weight:700;color:var(--ink);">${p.name}</div>
            <div style="font-size:0.73rem;color:var(--ink-muted);">${p.tagline}</div>
          </div>
          <strong class="font-mono" style="font-size:0.84rem;color:var(--vermilion);">${Store.formatINR(p.price)}</strong>
        </button>
      `).join('') : `<div style="padding:12px;font-size:0.84rem;color:var(--ink-muted);">No snacks found matching "${q}"</div>`;

      searchResults.querySelectorAll('[data-search-pdp]').forEach((b) => b.addEventListener('click', () => {
        searchPop.classList.remove('is-open');
        openPdpModal(b.dataset.searchPdp);
      }));
    }

    searchBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !searchPop.classList.contains('is-open');
      searchPop.classList.toggle('is-open', willOpen);
      if (willOpen) { paintSearch(searchInput.value); setTimeout(() => searchInput.focus(), 50); }
    });
    searchInput?.addEventListener('input', () => paintSearch(searchInput.value));
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#searchPopover') && !e.target.closest('#headerSearchBtn')) searchPop?.classList.remove('is-open');
    });

    function handleSubscribe(e, id) {
      e.preventDefault();
      const inp = document.getElementById(id);
      if (!inp || !inp.value.trim()) return;
      inp.value = '';
      Store.setPromo('SWALPA10');
      showToast('Subscribed — promo code SWALPA10 unlocked for 10% off');
    }
    document.getElementById('newsletterForm')?.addEventListener('submit', (e) => handleSubscribe(e, 'newsletterEmail'));
    document.getElementById('footerMiniForm')?.addEventListener('submit', (e) => handleSubscribe(e, 'footerMiniEmail'));

    window.addEventListener('swalpa:cart-updated', syncHeaderAndDrawers);
  }

  /* ==========================================================================
     IMMEDIATE-LOAD ACCEPT / REJECT COOKIE CONSENT MANAGER
     ========================================================================== */
  function initCookieConsent() {
    const KEY = 'swp_cookie_consent_v1';
    const banner = document.getElementById('cookieBanner');
    const prefsPanel = document.getElementById('cookiePrefsPanel');
    const optAnalytics = document.getElementById('cookieOptAnalytics');
    const optPersonal = document.getElementById('cookieOptPersonal');
    if (!banner) return;

    function readConsent() {
      try {
        const raw = localStorage.getItem(KEY);
        return raw ? JSON.parse(raw) : null;
      } catch (_) { return null; }
    }

    function saveConsent(payload, toastMsg) {
      try {
        localStorage.setItem(KEY, JSON.stringify(Object.assign({ updatedAt: new Date().toISOString() }, payload)));
      } catch (_) {}
      banner.classList.remove('is-visible');
      prefsPanel?.classList.remove('is-open');
      showToast(toastMsg);
    }

    function openBanner() {
      const existing = readConsent();
      if (existing && optAnalytics && optPersonal) {
        optAnalytics.checked = Boolean(existing.analytics);
        optPersonal.checked = Boolean(existing.personalization);
      }
      banner.classList.add('is-visible');
    }

    document.getElementById('cookieAcceptBtn')?.addEventListener('click', () => {
      saveConsent({ status: 'accepted', necessary: true, analytics: true, personalization: true }, 'All cookies accepted');
    });

    document.getElementById('cookieRejectBtn')?.addEventListener('click', () => {
      saveConsent({ status: 'rejected', necessary: true, analytics: false, personalization: false }, 'Non-essential cookies rejected');
    });

    document.getElementById('cookieCustomizeBtn')?.addEventListener('click', () => {
      prefsPanel?.classList.toggle('is-open');
    });

    document.getElementById('cookieSavePrefsBtn')?.addEventListener('click', () => {
      const a = Boolean(optAnalytics?.checked);
      const p = Boolean(optPersonal?.checked);
      saveConsent({ status: 'custom', necessary: true, analytics: a, personalization: p }, 'Custom cookie preferences saved');
    });

    document.getElementById('footerCookieBtn')?.addEventListener('click', () => {
      openBanner();
      prefsPanel?.classList.add('is-open');
    });

    // Show immediately on initial load if no choice recorded yet
    if (!readConsent()) {
      setTimeout(openBanner, 350);
    }
  }

  /* ==========================================================================
     COOLER EDITORIAL SCROLL CHOREOGRAPHY (GSAP SCROLLTRIGGER + LENIS)
     ========================================================================== */
  function initEditorialScrollMotion() {
    const header = document.getElementById('swpHeader');
    const progBar = document.getElementById('swpScrollProgress');

    const onScrollUI = () => {
      const y = window.scrollY;
      header?.classList.toggle('is-scrolled', y > 32);
      if (progBar) {
        const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        progBar.style.width = `${Math.min(100, (y / docH) * 100).toFixed(2)}%`;
      }
    };
    window.addEventListener('scroll', onScrollUI, { passive: true });
    onScrollUI();

    if (window.Lenis) {
      const lenis = new window.Lenis({
        duration: 1.08,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true
      });
      lenis.on('scroll', () => {
        onScrollUI();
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

    if (!window.gsap || !window.ScrollTrigger) return;
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    // 1. Masked Split-Line Hero Editorial Reveal
    gsap.from('.swp-line-inner', {
      yPercent: 108,
      duration: 0.9,
      stagger: 0.12,
      ease: 'power4.out',
      clearProps: 'transform'
    });
    gsap.from('.swp-hero-desc, .swp-hero-actions, .swp-hero-trust', {
      y: 20,
      opacity: 0,
      duration: 0.72,
      stagger: 0.1,
      delay: 0.18,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    // 2. Hero 3D Pouch Scroll-Scrub Choreography
    ScrollTrigger.create({
      trigger: '#heroSection',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => { if (typeof window.setHero3DScroll === 'function') window.setHero3DScroll(self.progress); }
    });

    // 3. Clip-Path Curtain Wipe across all 6 Collection Dark Cards
    gsap.from('#collectionsGrid .swp-col-card', {
      clipPath: 'inset(18% 0% 0% 0% round 14px)',
      y: 34,
      opacity: 0,
      duration: 0.75,
      stagger: 0.07,
      ease: 'power3.out',
      clearProps: 'clipPath,transform,opacity',
      scrollTrigger: { trigger: '#collections', start: 'top 86%', once: true }
    });

    // 4. Staggered Elevation Cascade on Best Sellers Stand-Up Pouches
    gsap.from('#bestSellersGrid .swp-pouch-card', {
      y: 44,
      opacity: 0,
      duration: 0.78,
      stagger: 0.09,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: '#bestsellers', start: 'top 84%', once: true }
    });

    // 5. Multi-Plane 3D Tasting Room Scroll Scrub (Cycles Flavors + Parallax Sprites)
    ScrollTrigger.create({
      trigger: '#showcase3d',
      start: 'top 75%',
      end: 'bottom 25%',
      scrub: 0.5,
      onUpdate: (self) => {
        const idx = Math.min(TASTE_KEYS.length - 1, Math.floor(self.progress * TASTE_KEYS.length));
        const key = TASTE_KEYS[idx];
        if (key && key !== activeTasteKey) setTastingFlavor(key, true);
        const tl = document.getElementById('tastingSpriteTL');
        const br = document.getElementById('tastingSpriteBR');
        const tr = document.getElementById('tastingSpriteTR');
        if (tl) tl.style.transform = `translate3d(0, ${(self.progress - 0.5) * -36}px, 85px) rotate(${-14 + self.progress * 26}deg)`;
        if (br) br.style.transform = `translate3d(0, ${(self.progress - 0.5) * 34}px, 72px) rotate(${12 - self.progress * 24}deg)`;
        if (tr) tr.style.transform = `translate3d(0, ${(self.progress - 0.5) * -22}px, -20px) rotate(${18 + self.progress * 18}deg)`;
      }
    });

    // 6. Our Story Photo Curtain Reveal + Parallax Zoom
    const storyMedia = document.getElementById('storyMediaWrap');
    if (storyMedia) {
      gsap.from(storyMedia, {
        clipPath: 'inset(0% 16% 0% 0%)',
        opacity: 0.4,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'clipPath,opacity',
        scrollTrigger: { trigger: '#story', start: 'top 84%', once: true }
      });
      const storyImg = storyMedia.querySelector('img');
      if (storyImg) {
        gsap.fromTo(storyImg, { scale: 1.08, yPercent: -4 }, {
          scale: 1.0,
          yPercent: 5,
          ease: 'none',
          scrollTrigger: { trigger: '#story', start: 'top bottom', end: 'bottom top', scrub: true }
        });
      }
    }

    // 7. Testimonials Staggered Lift + Animated Crimson Brushstroke Draw
    gsap.from('#reviewsGrid .swp-review-card', {
      y: 36,
      opacity: 0,
      duration: 0.72,
      stagger: 0.11,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: '#reviews', start: 'top 86%', once: true }
    });

    const brush = document.getElementById('reviewBrushPath');
    if (brush && typeof brush.getTotalLength === 'function') {
      const len = brush.getTotalLength();
      brush.style.strokeDasharray = `${len}`;
      brush.style.strokeDashoffset = `${len}`;
      gsap.to(brush, {
        strokeDashoffset: 0,
        duration: 0.95,
        ease: 'power2.out',
        scrollTrigger: { trigger: '#reviews', start: 'top 82%', once: true }
      });
    }
  }

  function boot() {
    renderCollections();
    renderBestSellers();
    renderCatalog();
    renderMixBuilder();
    renderReviews();
    initTastingDepthPhysics();
    syncHeaderAndDrawers();
    renderOrdersDrawer();
    initInteractions();
    initCookieConsent();
    initMagneticButtons();
    initEditorialScrollMotion();

    if (new URLSearchParams(window.location.search).get('orders') === '1') {
      renderOrdersDrawer();
      openOverlay('ordersDrawer');
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
