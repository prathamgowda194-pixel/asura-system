/**
 * ============================================================================
 * SWALPA SNACKS — INTERACTIVE STOREFRONT & FLYING ADD-TO-CART ENGINE
 * ============================================================================
 * - 3D Parabolic Bezier Flying Add-to-Cart with Golden Sparkle Burst & Spring Catch
 * - Morphing Add-to-Cart / Inline Quantity Stepper synced live with Cart Drawer
 * - 6 Collection 3D-Tilt Glare Cards & 4 Best-Seller Stand-Up Pouch Showcase
 * - 3D Scroll-Animated Hero + 5-Flavor 3D Orbit Carousel sync via Lenis & GSAP
 * - Custom 3-Pack Bengaluru Mix Box Builder with Flying Pouches
 * - Multi-Angle Product Detail Modal, Live Search & Order History Drawer
 */

(function () {
  const { PRODUCTS, COLLECTIONS, REVIEWS, ASSET_BASE, Store } = window.SWALPA_DATA;

  const selectedVariants = {};
  PRODUCTS.forEach((p) => { selectedVariants[p.id] = 0; });

  let activeCat = 'all';
  let activeSort = 'featured';
  let mixSelections = [];
  let activeOrbitFlavorKey = 'chakli';
  let toastTimer = null;

  /* ==========================================================================
     SUBTLE WEB AUDIO CRUNCH-POP SYNTH (Zero External Files, Safe Fallback)
     ========================================================================== */
  function playPopChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.085);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } catch (_) {}
  }

  function showToast(msg) {
    const el = document.getElementById('swpToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2900);
  }

  /* ==========================================================================
     3D PARABOLIC BEZIER FLYING ADD-TO-CART SYSTEM
     ========================================================================== */
  function flyToCart(sourceEl, imgSrc, accentColor = '#D92027') {
    const cartBtn = document.getElementById('headerCartBtn');
    if (!cartBtn || !sourceEl) {
      triggerCartCatch();
      return;
    }

    const sRect = sourceEl.getBoundingClientRect();
    const tRect = cartBtn.getBoundingClientRect();

    const startX = sRect.left + sRect.width * 0.5 - 39;
    const startY = sRect.top + sRect.height * 0.5 - 46;
    const endX = tRect.left + tRect.width * 0.5 - 39;
    const endY = tRect.top + tRect.height * 0.5 - 46;

    // Parabolic high arc apex
    const ctrlX = (startX + endX) * 0.5 + (startX < endX ? -60 : 60);
    const ctrlY = Math.min(startY, endY) - Math.max(120, Math.min(240, Math.abs(startY - endY) * 0.45));

    const fly = document.createElement('div');
    fly.className = 'swp-fly-projectile';
    fly.style.left = `${startX}px`;
    fly.style.top = `${startY}px`;
    fly.innerHTML = `<img src="${imgSrc}" alt="" />`;
    document.body.appendChild(fly);

    // Launch 8 golden/crimson burst sparkles from origin
    const sparkColors = [accentColor, '#F2B705', '#FFE492', '#FFFFFF'];
    for (let i = 0; i < 8; i++) {
      const sp = document.createElement('div');
      sp.className = 'swp-fly-spark';
      sp.style.background = sparkColors[i % sparkColors.length];
      sp.style.left = `${sRect.left + sRect.width * 0.5}px`;
      sp.style.top = `${sRect.top + sRect.height * 0.5}px`;
      document.body.appendChild(sp);

      const angle = (i / 8) * Math.PI * 2 + Math.random() * 0.35;
      const dist = 34 + Math.random() * 44;
      const spStart = performance.now();
      const spDur = 420 + Math.random() * 140;
      const animSpark = (now) => {
        const p = Math.min(1, (now - spStart) / spDur);
        const ease = 1 - Math.pow(1 - p, 3);
        sp.style.transform = `translate3d(${Math.cos(angle) * dist * ease}px, ${Math.sin(angle) * dist * ease - 18 * ease}px, 0) scale(${1 - p})`;
        sp.style.opacity = String(1 - p);
        if (p < 1) requestAnimationFrame(animSpark);
        else sp.remove();
      };
      requestAnimationFrame(animSpark);
    }

    // Quadratic Bezier 3D tumble animation into Cart Icon
    const duration = 680;
    const t0 = performance.now();

    function step(now) {
      const raw = Math.min(1, (now - t0) / duration);
      // Smooth ease-in-out cubic
      const t = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
      const inv = 1 - t;

      const x = inv * inv * startX + 2 * inv * t * ctrlX + t * t * endX;
      const y = inv * inv * startY + 2 * inv * t * ctrlY + t * t * endY;
      const scale = raw < 0.25
        ? 1 + (raw / 0.25) * 0.18
        : 1.18 - ((raw - 0.25) / 0.75) * 0.94;
      const rotZ = raw * 380 * (startX < endX ? 1 : -1);
      const rotY = Math.sin(raw * Math.PI * 2) * 32;

      fly.style.left = `${x}px`;
      fly.style.top = `${y}px`;
      fly.style.transform = `perspective(700px) rotateY(${rotY}deg) rotateZ(${rotZ}deg) scale(${scale.toFixed(3)})`;
      fly.style.opacity = raw > 0.85 ? String(1 - (raw - 0.85) / 0.15) : '1';

      if (raw < 1) {
        requestAnimationFrame(step);
      } else {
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
    playPopChime();

    // Floating +1 pop above cart icon
    const rect = cartBtn.getBoundingClientRect();
    const pop = document.createElement('div');
    pop.className = 'swp-cart-plus-pop';
    pop.textContent = '+1 CRUNCH';
    pop.style.left = `${rect.left + rect.width * 0.5}px`;
    pop.style.top = `${rect.top - 4}px`;
    document.body.appendChild(pop);
    setTimeout(() => pop.remove(), 820);
  }

  /* ==========================================================================
     PRODUCT CARD RENDERER (REFERENCE STAND-UP POUCH + CRIMSON FLY BUTTON)
     ========================================================================== */
  function buildProductCardHTML(p, contextPrefix) {
    const vIdx = selectedVariants[p.id] || 0;
    const v = p.variants[vIdx] || p.variants[0];
    const key = `${p.id}__${vIdx}`;
    const cartItem = Store.getCart().find((c) => c.key === key);
    const qty = cartItem ? cartItem.qty : 0;

    const actionBtn = qty > 0
      ? `<div class="swp-qty-stepper" data-stepper-key="${key}">
           <button type="button" data-qty-delta="-1" data-prod-id="${p.id}" data-v-idx="${vIdx}" aria-label="Decrease quantity">&minus;</button>
           <span>${qty}</span>
           <button type="button" data-qty-delta="1" data-prod-id="${p.id}" data-v-idx="${vIdx}" aria-label="Increase quantity">+</button>
         </div>`
      : `<button type="button" class="swp-add-sq-btn" data-fly-add="${p.id}" data-v-idx="${vIdx}" aria-label="Add ${p.name} to cart">
           <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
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
        <div class="swp-pouch-stage" data-open-pdp="${p.id}">
          <span class="swp-pouch-badge">${p.badge}</span>
          <img class="swp-pouch-img" src="${p.img}" alt="${p.name}" loading="lazy" />
          <div class="card-glare"></div>
          <button type="button" class="swp-pouch-quickview" data-open-pdp="${p.id}">Quick View · ${p.gallery.length} Photos</button>
        </div>
        <div class="swp-pouch-meta">
          <div class="swp-pouch-name-row">
            <h3 class="swp-pouch-name" data-open-pdp="${p.id}">${p.name}</h3>
            <span class="swp-pouch-kannada">${p.kannada}</span>
          </div>
          ${variantChips}
          <div class="swp-pouch-bottom">
            <div class="swp-price-block">
              <div class="swp-price-row">
                <span class="swp-price">${Store.formatINR(v.price)}</span>
                ${v.mrp > v.price ? `<span class="swp-mrp">${Store.formatINR(v.mrp)}</span>` : ''}
              </div>
              <div class="swp-stars">
                <span class="swp-stars-icons">★★★★★</span>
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
      <button type="button" class="swp-col-card tilt-card" data-col-filter="${c.filter}" data-col-prod="${c.productId}">
        <img src="${c.img}" alt="${c.title}" loading="lazy" />
        <div class="swp-col-scrim">
          <div class="swp-col-title">${c.title}</div>
          <div class="swp-col-sub">${c.subtitle}</div>
        </div>
        <div class="card-glare"></div>
      </button>
    `).join('');

    grid.querySelectorAll('.swp-col-card').forEach((card) => {
      card.addEventListener('click', () => {
        const filter = card.dataset.colFilter;
        activeCat = filter;
        document.querySelectorAll('#catalogFilterTabs .swp-filter-tab').forEach((t) => {
          t.classList.toggle('is-active', t.dataset.cat === filter);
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
            <div style="color:#EA9E00;font-size:0.86rem;letter-spacing:1px;">★★★★★</div>
            <div style="font-size:0.72rem;color:var(--crimson);font-weight:700;">Verified · ${r.product}</div>
          </div>
        </div>
        <p class="swp-review-quote">“${r.quote}”</p>
        <div class="swp-review-author">${r.name}</div>
        <div class="swp-review-role">${r.role}</div>
      </article>
    `).join('');
  }

  /* ==========================================================================
     CUSTOM 3-PACK MIX BOX BUILDER WITH FLYING ANIMATION
     ========================================================================== */
  function renderMixBuilder() {
    const picker = document.getElementById('mixPickerGrid');
    const slotsEl = document.getElementById('mixSlots');
    const statusEl = document.getElementById('mixCrateStatus');
    const addBtn = document.getElementById('mixAddCartBtn');
    if (!picker || !slotsEl) return;

    const core5 = PRODUCTS.filter((p) => ['chakli', 'periperi', 'kodubale', 'nippattu', 'muruku'].includes(p.id));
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
          showToast('Your 3-Pack Box is full! Add it to cart or clear a slot.');
          return;
        }
        const prod = Store.getProduct(tile.dataset.mixPick);
        if (!prod) return;
        mixSelections.push(prod);

        // Mini flying pouch straight into target slot!
        const targetSlotIdx = mixSelections.length - 1;
        renderMixBuilder();
        const targetSlot = slotsEl.children[targetSlotIdx];
        if (targetSlot) {
          flyBetweenElements(tile, targetSlot, prod.img);
        }
      });
    }

    slotsEl.innerHTML = [0, 1, 2].map((idx) => {
      const p = mixSelections[idx];
      if (!p) {
        return `<div class="swp-mix-slot"><span style="font-size:0.72rem;color:rgba(255,255,255,0.45);font-family:var(--font-mono);">SLOT 0${idx + 1}</span></div>`;
      }
      return `
        <div class="swp-mix-slot is-filled">
          <img src="${p.img}" alt="${p.name}" />
          <button type="button" class="swp-mix-slot-remove" data-mix-remove="${idx}" aria-label="Remove ${p.name}">&times;</button>
        </div>
      `;
    }).join('');

    const rem = 3 - mixSelections.length;
    if (statusEl) {
      statusEl.textContent = rem > 0 ? `Pick ${rem} more ${rem === 1 ? 'pouch' : 'pouches'}` : 'Ready to Crunch! (3 / 3)';
    }
    if (addBtn) {
      const ready = mixSelections.length === 3;
      addBtn.disabled = !ready;
      addBtn.style.opacity = ready ? '1' : '0.5';
      addBtn.style.cursor = ready ? 'pointer' : 'not-allowed';
    }
  }

  function flyBetweenElements(srcEl, dstEl, imgSrc) {
    const s = srcEl.getBoundingClientRect();
    const d = dstEl.getBoundingClientRect();
    const el = document.createElement('div');
    el.className = 'swp-fly-projectile';
    el.style.width = '58px';
    el.style.height = '70px';
    el.style.left = `${s.left + s.width / 2 - 29}px`;
    el.style.top = `${s.top + s.height / 2 - 35}px`;
    el.innerHTML = `<img src="${imgSrc}" alt="" />`;
    document.body.appendChild(el);

    const t0 = performance.now();
    const dur = 420;
    const animate = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const ease = 1 - Math.pow(1 - p, 3);
      const cx = s.left + (d.left - s.left) * ease;
      const cy = s.top + (d.top - s.top) * ease - Math.sin(p * Math.PI) * 65;
      el.style.left = `${cx}px`;
      el.style.top = `${cy}px`;
      el.style.transform = `scale(${1 - p * 0.25}) rotate(${(1 - p) * -14}deg)`;
      if (p < 1) requestAnimationFrame(animate);
      else el.remove();
    };
    requestAnimationFrame(animate);
  }

  /* ==========================================================================
     CART DRAWER & ORDER HISTORY RENDERERS
     ========================================================================== */
  function syncHeaderAndDrawers() {
    const cart = Store.getCart();
    const totals = Store.calcTotals();

    const badge = document.getElementById('headerCartBadge');
    if (badge) badge.textContent = String(totals.itemCount);

    const sub = document.getElementById('cartDrawerSubtitle');
    if (sub) sub.textContent = `${totals.itemCount} ${totals.itemCount === 1 ? 'item' : 'items'} in your basket`;

    const shipText = document.getElementById('cartShipText');
    const shipFill = document.getElementById('cartShipFill');
    if (shipText) {
      if (totals.itemCount > 0 && totals.shipping === 0) {
        shipText.innerHTML = '🎉 <strong>FREE Karnataka Delivery unlocked!</strong> (2–4 days)';
      } else {
        shipText.innerHTML = `Add <strong>${Store.formatINR(totals.freeShipRemaining)}</strong> more for <strong>FREE Karnataka delivery</strong>`;
      }
    }
    if (shipFill) shipFill.style.width = `${totals.itemCount > 0 && totals.shipping === 0 ? 100 : totals.freeShipPct}%`;

    const itemsWrap = document.getElementById('cartDrawerItems');
    if (itemsWrap) {
      if (!cart.length) {
        itemsWrap.innerHTML = `
          <div style="text-align:center;padding:28px 10px;">
            <img src="${ASSET_BASE}/editorial/cart-kid.png" alt="Swalpa Snacks Cart Mascot" style="width:146px;margin:0 auto 12px;" />
            <h4 style="font-family:var(--font-display);font-size:1.25rem;margin:0 0 6px;">Your crunch cart is empty!</h4>
            <p style="font-size:0.84rem;color:var(--ink-muted);margin:0 0 18px;">Tap the red cart icon on any snack to watch it fly straight here.</p>
            <button type="button" class="swp-btn swp-btn-crimson" id="emptyCartQuickFill">Add Best-Seller Chakli · ₹129</button>
          </div>
        `;
        itemsWrap.querySelector('#emptyCartQuickFill')?.addEventListener('click', () => {
          Store.addItem('chakli', 0, 1);
          showToast('Swalpa Chakli added to your cart!');
        });
      } else {
        const hasSticker = cart.some((c) => c.id === 'stickers');
        itemsWrap.innerHTML = cart.map((item) => `
          <div class="swp-cart-item">
            <img src="${item.img}" alt="${item.name}" />
            <div style="flex:1;min-width:0;">
              <div style="display:flex;justify-content:space-between;gap:8px;align-items:start;">
                <div>
                  <div style="font-weight:700;font-size:0.9rem;color:var(--ink);">${item.name}</div>
                  <div style="font-size:0.75rem;color:var(--ink-muted);">${item.variant}</div>
                </div>
                <button type="button" data-cart-remove="${item.key}" aria-label="Remove item" style="border:none;background:none;color:var(--ink-muted);font-size:1.1rem;cursor:pointer;padding:0 4px;">&times;</button>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;margin-top:10px;">
                <div style="display:inline-flex;align-items:center;gap:10px;background:#fff;border:1px solid var(--border-light);border-radius:99px;padding:3px 10px;">
                  <button type="button" data-cart-delta="-1" data-cart-key="${item.key}" style="border:none;background:none;font-weight:700;font-size:1rem;cursor:pointer;color:var(--crimson);">&minus;</button>
                  <span class="font-mono" style="font-size:0.82rem;font-weight:700;">${item.qty}</span>
                  <button type="button" data-cart-delta="1" data-cart-key="${item.key}" style="border:none;background:none;font-weight:700;font-size:1rem;cursor:pointer;color:var(--crimson);">+</button>
                </div>
                <strong class="font-mono" style="font-size:0.92rem;">${Store.formatINR(item.price * item.qty)}</strong>
              </div>
            </div>
          </div>
        `).join('') + (!hasSticker ? `
          <div style="padding:12px;border-radius:14px;border:1.5px dashed rgba(217,32,39,0.28);background:#FFF8F5;display:flex;align-items:center;gap:12px;">
            <img src="${ASSET_BASE}/products/stickers-1.jpg" alt="Swalpa Bengaluru Sticker Sheet" style="width:52px;height:52px;border-radius:8px;object-fit:cover;" />
            <div style="flex:1;">
              <div style="font-size:0.8rem;font-weight:700;">Add Bengaluru Sticker Sheet</div>
              <div style="font-size:0.72rem;color:var(--ink-muted);">10 vinyl Namma Bengaluru stickers · <strong class="font-mono" style="color:var(--crimson);">₹39</strong></div>
            </div>
            <button type="button" id="upsellStickerBtn" class="swp-btn swp-btn-dark" style="padding:7px 13px;font-size:0.75rem;">+ Add</button>
          </div>
        ` : '');

        itemsWrap.querySelectorAll('[data-cart-delta]').forEach((btn) => {
          btn.addEventListener('click', () => Store.updateQty(btn.dataset.cartKey, Number(btn.dataset.cartDelta)));
        });
        itemsWrap.querySelectorAll('[data-cart-remove]').forEach((btn) => {
          btn.addEventListener('click', () => Store.removeItem(btn.dataset.cartRemove));
        });
        itemsWrap.querySelector('#upsellStickerBtn')?.addEventListener('click', () => {
          Store.addItem('stickers', 0, 1);
          showToast('Bengaluru Sticker Sheet added!');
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
        promoMsg.textContent = `Applied: ${totals.promoCode} (-${Store.formatINR(totals.discount)})`;
      } else {
        promoMsg.style.display = 'none';
      }
    }

    // Re-sync product card stepper buttons
    renderBestSellers();
    renderCatalog();
  }

  function renderOrdersDrawer() {
    const body = document.getElementById('ordersDrawerBody');
    if (!body) return;
    const orders = Store.getOrders();
    const stages = ['Batch Queued', 'Small-Batch Fried', 'Dispatched', 'Delivered'];
    body.innerHTML = orders.map((o) => `
      <div style="background:var(--cream);border:1px solid var(--border-light);border-radius:16px;padding:16px;">
        <div style="display:flex;justify-content:space-between;align-items:baseline;">
          <strong class="font-mono" style="color:var(--crimson);font-size:0.88rem;">${o.id}</strong>
          <span style="font-size:0.72rem;color:var(--ink-muted);">${o.date}</span>
        </div>
        <div style="font-size:0.82rem;margin-top:6px;"><strong>${o.customer}</strong> · ${o.city} ${o.pin || ''}</div>
        <div style="font-size:0.75rem;color:var(--ink-muted);margin-top:2px;">${o.paymentMethod}</div>
        <div style="margin-top:10px;padding-top:8px;border-top:1px dashed var(--border-light);display:flex;flex-direction:column;gap:4px;font-size:0.78rem;">
          ${o.items.map((it) => `<div style="display:flex;justify-content:space-between;"><span>${it.qty}× ${it.name}</span><span class="font-mono">${Store.formatINR(it.price * it.qty)}</span></div>`).join('')}
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:10px;font-weight:800;font-size:0.88rem;">
          <span>Total Paid</span>
          <span class="font-mono">${Store.formatINR(o.total)}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-top:12px;">
          ${stages.map((st, idx) => `
            <div style="text-align:center;font-size:0.64rem;font-weight:700;padding:5px 2px;border-radius:6px;background:${idx <= o.stage ? 'var(--emerald)' : 'rgba(22,28,36,0.08)'};color:${idx <= o.stage ? '#fff' : 'var(--ink-muted)'};">${st}</div>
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
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
                <span class="swp-pouch-badge" style="position:static;">${p.badge}</span>
                <span style="font-size:0.78rem;color:var(--emerald);font-weight:700;">● 100% Vegetarian · No Palm Oil</span>
              </div>
              <h3 style="font-family:var(--font-display);font-size:1.85rem;line-height:1.1;margin:0;">${p.name} <span style="font-size:1rem;color:var(--ink-muted);font-weight:500;">${p.kannada}</span></h3>
              <p style="font-style:italic;font-family:var(--font-display);color:var(--crimson);margin:6px 0 10px;font-size:1rem;">“${p.tagline}”</p>

              <div style="display:flex;align-items:baseline;gap:10px;margin:10px 0;">
                <span class="font-mono" style="font-size:1.6rem;font-weight:800;color:var(--ink);">${Store.formatINR(v.price)}</span>
                ${v.mrp > v.price ? `<span class="font-mono" style="font-size:0.95rem;text-decoration:line-through;color:var(--ink-muted);">${Store.formatINR(v.mrp)}</span>` : ''}
                <span style="font-size:0.78rem;color:#EA9E00;font-weight:700;">★★★★★ ${p.rating} (${p.reviews})</span>
              </div>

              <p style="font-size:0.88rem;color:var(--ink-secondary);line-height:1.65;margin:10px 0 14px;">${p.description}</p>

              <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;color:var(--ink-muted);margin-bottom:8px;">Choose Pack Size</div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
                ${p.variants.map((vr, i) => `
                  <button type="button" class="swp-filter-tab ${i === chosenVar ? 'is-active' : ''}" data-pdp-var="${i}" style="padding:8px 14px;font-size:0.78rem;">
                    ${vr.label} · ${Store.formatINR(vr.price)}
                  </button>
                `).join('')}
              </div>

              <div style="background:var(--cream);border-radius:12px;padding:12px 14px;font-size:0.78rem;color:var(--ink-secondary);">
                <strong>Key Ingredients:</strong> ${p.ingredients.join(' · ')}<br />
                <strong>Freshness:</strong> ${p.shelfLife} · Karnataka delivery in 2–4 days
              </div>
            </div>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px;">
              <button type="button" id="pdpAddBtn" class="swp-btn swp-btn-outline-dark">Add to Cart</button>
              <button type="button" id="pdpBuyNowBtn" class="swp-btn swp-btn-crimson">Buy Now → Checkout</button>
            </div>
          </div>
        </div>
      `;

      content.querySelectorAll('[data-pdp-thumb]').forEach((b) => {
        b.addEventListener('click', () => { activeImgIdx = Number(b.dataset.pdpThumb); paint(); });
      });
      content.querySelectorAll('[data-pdp-var]').forEach((b) => {
        b.addEventListener('click', () => { chosenVar = Number(b.dataset.pdpVar); selectedVariants[p.id] = chosenVar; paint(); });
      });
      content.querySelector('#pdpAddBtn')?.addEventListener('click', () => {
        const imgEl = content.querySelector('#pdpMainImg');
        Store.addItem(p.id, chosenVar, 1);
        closeAllOverlays();
        flyToCart(imgEl, p.img, p.accent);
        showToast(`${p.name} added to your cart!`);
      });
      content.querySelector('#pdpBuyNowBtn')?.addEventListener('click', () => {
        Store.addItem(p.id, chosenVar, 1);
        window.location.href = '/projects/swalpa-snacks/checkout.html';
      });
    }

    paint();
    openOverlay('pdpModal');
  }

  /* ==========================================================================
     OVERLAY HELPERS
     ========================================================================== */
  function openOverlay(id) {
    closeAllOverlays();
    document.getElementById('swpBackdrop')?.classList.add('is-open');
    const el = document.getElementById(id);
    if (el) {
      el.classList.add('is-open');
      el.setAttribute('aria-hidden', 'false');
    }
  }

  function closeAllOverlays() {
    document.getElementById('swpBackdrop')?.classList.remove('is-open');
    ['cartDrawer', 'ordersDrawer', 'mobileNavDrawer', 'pdpModal'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.classList.remove('is-open');
        el.setAttribute('aria-hidden', 'true');
      }
    });
  }

  /* ==========================================================================
     3D CARD TILT + DYNAMIC SPECULAR GLARE & MAGNETIC PULL (LENIS SKILL)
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
        const rx = ((y - rect.height / 2) / (rect.height / 2)) * -7.5;
        const ry = ((x - rect.width / 2) / (rect.width / 2)) * 7.5;
        card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
        if (glare) {
          glare.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.28) 0%, transparent 65%)`;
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
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
        btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate3d(0, 0, 0)';
      });
    });
  }

  /* ==========================================================================
     GLOBAL EVENT DELEGATION & 3D ORBIT SYNC
     ========================================================================== */
  function initInteractions() {
    // Delegated clicks for Product Cards (variant chips, fly add, steppers, quick view)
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
        const imgEl = card?.querySelector('.swp-pouch-img') || flyBtn;
        flyToCart(imgEl, p.img, p.accent);
        Store.addItem(prodId, vIdx, 1);
        showToast(`${p.name} flew into your cart!`);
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
          flyToCart(card?.querySelector('.swp-pouch-img') || qtyBtn, p.img, p.accent);
        }
        Store.updateQty(`${prodId}__${vIdx}`, delta);
        return;
      }

      const openPdp = e.target.closest('[data-open-pdp]');
      if (openPdp) {
        openPdpModal(openPdp.dataset.openPdp);
        return;
      }

      const mixRemove = e.target.closest('[data-mix-remove]');
      if (mixRemove) {
        mixSelections.splice(Number(mixRemove.dataset.mixRemove), 1);
        renderMixBuilder();
        return;
      }

      const jumpCat = e.target.closest('[data-jump-cat]');
      if (jumpCat) {
        activeCat = jumpCat.dataset.jumpCat;
        document.querySelectorAll('#catalogFilterTabs .swp-filter-tab').forEach((t) => {
          t.classList.toggle('is-active', t.dataset.cat === activeCat);
        });
        renderCatalog();
      }
    });

    // Hero 3D Flavor Switcher Pills
    document.querySelectorAll('[data-hero-flavor]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.heroFlavor;
        document.querySelectorAll('[data-hero-flavor]').forEach((b) => b.classList.toggle('is-active', b === btn));
        if (typeof window.setHero3DFlavor === 'function') window.setHero3DFlavor(key);
        const p = Store.getProduct(key);
        const qBtn = document.getElementById('heroQuickAddBtn');
        if (p && qBtn) qBtn.innerHTML = `<span>+ Add ${Store.formatINR(p.price)}</span>`;
      });
    });

    // Hero 3D Quick-Add Fly to Cart
    document.getElementById('heroQuickAddBtn')?.addEventListener('click', (e) => {
      const key = (typeof window.getHero3DFlavor === 'function' ? window.getHero3DFlavor() : 'chakli');
      const p = Store.getProduct(key) || PRODUCTS[0];
      const canvasWrap = document.getElementById('hero3dWrap') || e.currentTarget;
      flyToCart(canvasWrap, p.img, p.accent);
      Store.addItem(p.id, 0, 1);
      showToast(`${p.name} added from 3D stage!`);
    });

    // 3D Orbit Carousel HUD sync callback from scene3d.js
    window.onOrbitFlavorChange = function (flavorKey, idx, total) {
      activeOrbitFlavorKey = flavorKey;
      const p = Store.getProduct(flavorKey) || PRODUCTS[0];
      const counter = document.getElementById('orbitCounter');
      if (counter) counter.textContent = `0${idx + 1} / 0${total}`;
      document.getElementById('orbitKannada').textContent = p.kannada;
      document.getElementById('orbitTitle').textContent = p.name;
      document.getElementById('orbitTagline').textContent = `“${p.tagline}”`;
      document.getElementById('orbitDesc').textContent = p.description;
      document.getElementById('orbitHeatLabel').textContent = `${p.heatLevel} / 5`;
      document.getElementById('orbitHeatFill').style.width = `${p.heatLevel * 20}%`;
      document.getElementById('orbitCrunchLabel').textContent = `${p.crunchIndex}%`;
      document.getElementById('orbitCrunchFill').style.width = `${p.crunchIndex}%`;
      document.getElementById('orbitPrice').textContent = Store.formatINR(p.price);
      document.getElementById('orbitIngredients').innerHTML = p.ingredients.map((ing) => `<span class="swp-ingredient-pill">${ing}</span>`).join('');
    };

    document.getElementById('orbitPrevBtn')?.addEventListener('click', () => window.stepOrbit3D?.(-1));
    document.getElementById('orbitNextBtn')?.addEventListener('click', () => window.stepOrbit3D?.(1));
    document.getElementById('orbitAddBtn')?.addEventListener('click', () => {
      const p = Store.getProduct(activeOrbitFlavorKey) || PRODUCTS[0];
      flyToCart(document.getElementById('orbit3dCanvas'), p.img, p.accent);
      Store.addItem(p.id, 0, 1);
      showToast(`${p.name} flew from 3D Tasting Room into your cart!`);
    });
    document.getElementById('orbitInspectBtn')?.addEventListener('click', () => openPdpModal(activeOrbitFlavorKey));

    // Mix Box buttons
    document.getElementById('mixResetBtn')?.addEventListener('click', () => {
      mixSelections = [];
      renderMixBuilder();
    });
    document.getElementById('mixAddCartBtn')?.addEventListener('click', () => {
      if (mixSelections.length !== 3) return;
      const names = mixSelections.map((p) => p.name.replace('Swalpa ', '')).join(' + ');
      const key = `custom-mix__${mixSelections.map((p) => p.id).sort().join('-')}`;
      Store.addItem(null, 0, 1, {
        key,
        id: 'custom-mix',
        name: 'Custom 3-Pack Mix Box',
        variant: names,
        price: 369,
        mrp: 397,
        img: `${ASSET_BASE}/products/combo-all5.jpg`
      });
      flyToCart(document.getElementById('mixCrateBox'), `${ASSET_BASE}/products/combo-all5.jpg`, '#D92027');
      showToast('Custom 3-Pack Mix Box added! Free delivery unlocked.');
      mixSelections = [];
      renderMixBuilder();
    });

    // Catalog filters & sorting
    document.querySelectorAll('#catalogFilterTabs .swp-filter-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.cat;
        document.querySelectorAll('#catalogFilterTabs .swp-filter-tab').forEach((t) => t.classList.toggle('is-active', t === btn));
        renderCatalog();
      });
    });
    document.getElementById('catalogSortSelect')?.addEventListener('change', (e) => {
      activeSort = e.target.value;
      renderCatalog();
    });

    // Overlay Triggers
    document.getElementById('headerCartBtn')?.addEventListener('click', () => openOverlay('cartDrawer'));
    document.getElementById('footerCartBtn')?.addEventListener('click', () => openOverlay('cartDrawer'));
    document.getElementById('headerOrdersBtn')?.addEventListener('click', () => { renderOrdersDrawer(); openOverlay('ordersDrawer'); });
    document.getElementById('footerTrackBtn')?.addEventListener('click', () => { renderOrdersDrawer(); openOverlay('ordersDrawer'); });
    document.getElementById('mobileMenuBtn')?.addEventListener('click', () => openOverlay('mobileNavDrawer'));
    document.getElementById('swpBackdrop')?.addEventListener('click', closeAllOverlays);
    document.querySelectorAll('[data-close-overlays]').forEach((b) => b.addEventListener('click', closeAllOverlays));

    // Drawer promo form
    document.getElementById('drawerPromoForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = document.getElementById('drawerPromoInput');
      const res = Store.setPromo(inp?.value || '');
      showToast(res.message);
      if (res.ok && inp) inp.value = '';
    });

    // Live Search Popover
    const searchBtn = document.getElementById('headerSearchBtn');
    const searchPop = document.getElementById('searchPopover');
    const searchInput = document.getElementById('liveSearchInput');
    const searchResults = document.getElementById('liveSearchResults');

    function paintSearch(q) {
      const clean = q.trim().toLowerCase();
      const hits = clean
        ? PRODUCTS.filter((p) =>
            p.name.toLowerCase().includes(clean) ||
            p.shortDesc.toLowerCase().includes(clean) ||
            p.category.includes(clean) ||
            p.tagline.toLowerCase().includes(clean))
        : PRODUCTS.slice(0, 5);

      if (!hits.length) {
        searchResults.innerHTML = `<div style="padding:14px;font-size:0.84rem;color:var(--ink-muted);">No snacks found matching "${q}"</div>`;
        return;
      }
      searchResults.innerHTML = hits.map((p) => `
        <button type="button" class="swp-search-hit" data-search-pdp="${p.id}">
          <img src="${p.img}" alt="${p.name}" />
          <div style="flex:1;min-width:0;">
            <div style="font-size:0.86rem;font-weight:700;color:var(--ink);">${p.name}</div>
            <div style="font-size:0.74rem;color:var(--ink-muted);">${p.tagline}</div>
          </div>
          <strong class="font-mono" style="font-size:0.86rem;color:var(--crimson);">${Store.formatINR(p.price)}</strong>
        </button>
      `).join('');

      searchResults.querySelectorAll('[data-search-pdp]').forEach((b) => {
        b.addEventListener('click', () => {
          searchPop.classList.remove('is-open');
          openPdpModal(b.dataset.searchPdp);
        });
      });
    }

    searchBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !searchPop.classList.contains('is-open');
      searchPop.classList.toggle('is-open', willOpen);
      if (willOpen) {
        paintSearch(searchInput.value);
        setTimeout(() => searchInput.focus(), 60);
      }
    });
    searchInput?.addEventListener('input', () => paintSearch(searchInput.value));
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#searchPopover') && !e.target.closest('#headerSearchBtn')) {
        searchPop?.classList.remove('is-open');
      }
    });

    // Newsletter Forms -> Unlock SWALPA10 immediately
    function handleSubscribe(e, inputId) {
      e.preventDefault();
      const inp = document.getElementById(inputId);
      if (!inp || !inp.value.trim()) return;
      inp.value = '';
      const res = Store.setPromo('SWALPA10');
      showToast(res.ok ? 'Welcome to Swalpa Club! Code SWALPA10 (10% OFF) unlocked in cart.' : 'Subscribed! Use code SWALPA10 at checkout for 10% OFF.');
    }
    document.getElementById('newsletterForm')?.addEventListener('submit', (e) => handleSubscribe(e, 'newsletterEmail'));
    document.getElementById('footerMiniForm')?.addEventListener('submit', (e) => handleSubscribe(e, 'footerMiniEmail'));

    // Sync on cart updates
    window.addEventListener('swalpa:cart-updated', syncHeaderAndDrawers);
  }

  /* ==========================================================================
     LENIS SMOOTH SCROLL + GSAP SCROLLTRIGGER 3D CHOREOGRAPHY
     ========================================================================== */
  function initScrollChoreography() {
    const header = document.getElementById('swpHeader');
    const onScrollHeader = () => {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 36);
    };
    window.addEventListener('scroll', onScrollHeader, { passive: true });
    onScrollHeader();

    let lenisVelocity = 0;

    if (window.Lenis) {
      const lenis = new window.Lenis({
        duration: 1.12,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true
      });
      lenis.on('scroll', (e) => {
        lenisVelocity = e.velocity || 0;
        if (window.ScrollTrigger) window.ScrollTrigger.update();
      });

      if (window.gsap) {
        window.gsap.ticker.add((time) => lenis.raf(time * 1000));
        window.gsap.ticker.lagSmoothing(0);
      } else {
        const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
        requestAnimationFrame(raf);
      }
    }

    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);

      // Scroll-Scrubbed 3D Hero Camera & Floating Snacks Parallax
      window.ScrollTrigger.create({
        trigger: '#heroSection',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          if (typeof window.setHero3DScroll === 'function') {
            window.setHero3DScroll(self.progress, lenisVelocity);
          }
        }
      });

      // Scroll-Scrubbed 5-Flavor 3D Orbit Carousel
      window.ScrollTrigger.create({
        trigger: '#showcase3d',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.7,
        onUpdate: (self) => {
          if (typeof window.setOrbit3DScroll === 'function') {
            window.setOrbit3DScroll(self.progress);
          }
        }
      });

      // Staggered editorial entrance animations
      document.querySelectorAll('.swp-section-cream, .swp-bestsellers-section, .swp-mix-band, .swp-catalog-section, .swp-story-section, .swp-reviews-section').forEach((sec) => {
        window.gsap.fromTo(sec,
          { y: 22, opacity: 0.01 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: sec, start: 'top 95%', once: true }
          }
        );
      });

      // Subtle parallax zoom on Our Story kitchen craft photo
      const storyImg = document.querySelector('.swp-story-media img');
      if (storyImg) {
        window.gsap.to(storyImg, {
          yPercent: 9,
          scale: 1.1,
          ease: 'none',
          scrollTrigger: { trigger: '#story', start: 'top bottom', end: 'bottom top', scrub: true }
        });
      }
    }
  }

  function finishPreloader() {
    const fill = document.getElementById('swpPreloaderFill');
    const pre = document.getElementById('swpPreloader');
    if (fill) fill.style.width = '100%';
    setTimeout(() => pre?.classList.add('is-hidden'), 320);
  }

  function boot() {
    renderCollections();
    renderBestSellers();
    renderCatalog();
    renderMixBuilder();
    renderReviews();
    syncHeaderAndDrawers();
    renderOrdersDrawer();
    initInteractions();
    initMagneticButtons();
    initScrollChoreography();
    finishPreloader();

    // Open orders drawer automatically if redirected with ?orders=1
    if (new URLSearchParams(window.location.search).get('orders') === '1') {
      renderOrdersDrawer();
      openOverlay('ordersDrawer');
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
