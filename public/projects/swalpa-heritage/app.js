/**
 * ============================================================================
 * SWALPA SNACKS — HERITAGE 12-ACT INTERACTIVE STOREFRONT CONTROLLER (v2)
 * ============================================================================
 */
(function () {
  const {
    ASSET_BASE,
    PRODUCTS,
    MOTION_REELS,
    FESTIVE_ARC,
    THREE_PACK_PRICE,
    THREE_PACK_MRP,
    Store
  } = window.SWALPA_DATA;

  const MOODS = PRODUCTS.filter((p) => p.inMoods);
  const TRY_ITEMS = PRODUCTS.filter((p) => p.inTryLook);
  const WEAVE_ITEMS = PRODUCTS.filter((p) => p.inWeave);

  let tryFocusedMode = false;
  let selectedTryId = 'chakli';
  let pairSelectedIds = new Set(['nippattu']);

  let activeRailCat = 'all';
  let focusedRailId = null; // null = full sliding rail view; productId = pulled-forward rack-focus view!
  let railVarIdx = 0;

  let activeReelIdx = 0;
  let activeFestiveIdx = 0;
  let weaveSlots = [null, null, null];
  let qvProduct = null;
  let qvVariantIdx = 0;
  let toastTimer = null;

  // Articulated Rosewood & Antique-Brass Boutique Clip Hanger SVG (Hook loops OVER the brass rod!)
  const HANGER_SVG = `
    <svg class="hl-hanger-svg" viewBox="0 0 120 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="brassGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#F5DC93"/>
          <stop offset="55%" stop-color="#C69536"/>
          <stop offset="100%" stop-color="#6B4A12"/>
        </linearGradient>
        <linearGradient id="woodGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#5B3120"/>
          <stop offset="55%" stop-color="#3B1D12"/>
          <stop offset="100%" stop-color="#220F08"/>
        </linearGradient>
      </defs>
      <!-- Brass Hook curling over the rail bar -->
      <path d="M54 9 C54 3, 66 3, 66 9 C66 14, 60 15, 60 22" stroke="url(#brassGrad)" stroke-width="3.2" stroke-linecap="round"/>
      <!-- Brass Collar -->
      <rect x="56" y="21" width="8" height="6" rx="2" fill="url(#brassGrad)"/>
      <!-- Carved Rosewood Boutique Hanger Bar -->
      <path d="M12 43 Q60 21 108 43 L105 48 Q60 29 15 48 Z" fill="url(#woodGrad)" stroke="#C89B3C" stroke-width="0.9"/>
      <!-- Twin Antique Brass Pouch Clips -->
      <rect x="20" y="42" width="11" height="12" rx="2.5" fill="url(#brassGrad)" stroke="#47300B" stroke-width="0.8"/>
      <rect x="89" y="42" width="11" height="12" rx="2.5" fill="url(#brassGrad)" stroke="#47300B" stroke-width="0.8"/>
    </svg>
  `;

  function showToast(msg) {
    const el = document.getElementById('hlToast');
    const txt = document.getElementById('hlToastText');
    if (!el || !txt) return;
    txt.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2600);
  }

  /* --------------------------------------------------------------------------
     PARABOLIC FLYING ADD-TO-CART ENGINE
     -------------------------------------------------------------------------- */
  function flyToBag(imgSrc, originEl) {
    const targetBtn = document.getElementById('openBagBtn');
    if (!targetBtn || !originEl) return;

    const srcRect = originEl.getBoundingClientRect();
    const dstRect = targetBtn.getBoundingClientRect();
    const sx = srcRect.left + srcRect.width * 0.5 - 32;
    const sy = srcRect.top + srcRect.height * 0.5 - 41;
    const ex = dstRect.left + dstRect.width * 0.5 - 16;
    const ey = dstRect.top + dstRect.height * 0.5 - 18;
    const peak = Math.min(sy, ey) - 110;

    const flyer = document.createElement('img');
    flyer.src = imgSrc;
    flyer.alt = '';
    flyer.className = 'hl-flying-bag';
    flyer.style.left = '0px';
    flyer.style.top = '0px';
    flyer.style.transform = `translate3d(${sx}px, ${sy}px, 0) scale(1)`;
    document.body.appendChild(flyer);

    const t0 = performance.now();
    const dur = 620;

    function tick(now) {
      const t = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - t, 3);
      const inv = 1 - e;
      const mx = (sx + ex) * 0.5;
      const x = inv * inv * sx + 2 * inv * e * mx + e * e * ex;
      const y = inv * inv * sy + 2 * inv * e * peak + e * e * ey;
      flyer.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${(1 - e * 0.68).toFixed(3)}) rotate(${(e * 24).toFixed(1)}deg)`;
      flyer.style.opacity = t > 0.8 ? String((1 - t) / 0.2) : '1';
      if (t < 1) requestAnimationFrame(tick);
      else {
        flyer.remove();
        targetBtn.classList.add('is-bump');
        setTimeout(() => targetBtn.classList.remove('is-bump'), 280);
      }
    }
    requestAnimationFrame(tick);
  }

  /* --------------------------------------------------------------------------
     ACT 2: FIVE MOODS ARCHED TEMPLE-NICHE GALLERY
     -------------------------------------------------------------------------- */
  function renderMoods() {
    const grid = document.getElementById('moodsArchGrid');
    if (!grid) return;

    grid.innerHTML = MOODS.map((p) => `
      <button type="button" class="hl-arch-card" data-mood-id="${p.id}">
        <div class="hl-arch-frame">
          <img src="${p.moodImg}" alt="${p.moodTitle}" />
        </div>
        <div class="hl-arch-label">${p.moodTitle}</div>
        <div class="hl-arch-sub">${p.moodSub}</div>
      </button>
    `).join('');

    grid.addEventListener('click', (e) => {
      const card = e.target.closest('[data-mood-id]');
      if (!card) return;
      openTryPairingStudio(card.dataset.moodId);
      document.getElementById('try')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* --------------------------------------------------------------------------
     ACT 3: "TRY THE CRUNCH." 2-STATE MORPHING STUDIO (VIDEO 00:12 - 00:20)
     -------------------------------------------------------------------------- */
  function openTryPairingStudio(id) {
    const prod = Store.getProduct(id) || TRY_ITEMS[0];
    selectedTryId = prod.id;
    pairSelectedIds = new Set(prod.pairings?.[0] ? [prod.pairings[0].id] : []);
    tryFocusedMode = true;
    renderTryStudio();
  }

  function closeTryPairingStudio() {
    tryFocusedMode = false;
    renderTryStudio();
  }

  function renderTryStudio() {
    const vp = document.getElementById('tryViewport');
    const backBtn = document.getElementById('tryBackBtn');
    const lineup = document.getElementById('tryLineupGrid');

    if (vp) vp.classList.toggle('is-focused', tryFocusedMode);
    if (backBtn) backBtn.style.display = tryFocusedMode ? 'inline-flex' : 'none';

    if (lineup && !lineup.children.length) {
      lineup.innerHTML = TRY_ITEMS.map((p) => `
        <button type="button" class="hl-try-figure" data-try-id="${p.id}">
          <img src="${p.cutout}" alt="${p.fullName}" />
          <div class="hl-try-fig-name">${p.name}</div>
          <div class="hl-try-fig-cta">${Store.formatINR(p.price)} &middot; PAIR IT</div>
        </button>
      `).join('');
    }

    const p = Store.getProduct(selectedTryId) || TRY_ITEMS[0];
    document.getElementById('pairMainImg').src = p.gallery?.[0]?.src || p.cutout;
    document.getElementById('pairMainImg').alt = p.fullName;
    document.getElementById('pairBadge').textContent = `${p.badge.toUpperCase()} · ${p.kannada}`;
    document.getElementById('pairTitle').textContent = p.fullName;
    document.getElementById('pairDesc').textContent = p.description;

    document.getElementById('pairAnglesRow').innerHTML = (p.gallery || []).map((g, idx) => `
      <button type="button" class="hl-angle-pill ${idx === 0 ? 'is-active' : ''}" data-pair-angle="${g.src}">${g.label}</button>
    `).join('');

    const pairings = p.pairings || [];
    document.getElementById('pairChecklist').innerHTML = `
      <div class="hl-pair-row is-checked" style="cursor:default;">
        <img src="${p.cutout}" alt="${p.name}" />
        <div class="hl-pair-row-info">
          <div class="hl-pair-row-role">Centerpiece Pouch</div>
          <div class="hl-pair-row-name">${p.fullName} (${p.weight})</div>
        </div>
        <strong class="font-mono" style="font-size:0.84rem;color:var(--maroon);">${Store.formatINR(p.price)}</strong>
      </div>
    ` + pairings.map((item) => {
      const checked = pairSelectedIds.has(item.id);
      return `
        <div class="hl-pair-row ${checked ? 'is-checked' : ''}" data-toggle-pair="${item.id}">
          <img src="${item.img}" alt="${item.name}" />
          <div class="hl-pair-row-info">
            <div class="hl-pair-row-role">${item.role}</div>
            <div class="hl-pair-row-name">${item.name}</div>
          </div>
          <strong class="font-mono" style="font-size:0.82rem;margin-right:6px;">+${Store.formatINR(item.price)}</strong>
          <span class="hl-pair-check-box" aria-hidden="true">
            ${checked ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>' : ''}
          </span>
        </div>
      `;
    }).join('');

    let total = p.price;
    pairings.forEach((item) => { if (pairSelectedIds.has(item.id)) total += item.price; });
    document.getElementById('pairTotalPrice').textContent = Store.formatINR(total);
  }

  /* --------------------------------------------------------------------------
     ACT 4: "PICK A BAG" 3D TILTED COLOR-BLOCK POSTER DECK (VIDEO 00:21 - 00:27)
     -------------------------------------------------------------------------- */
  function renderPosters() {
    const track = document.getElementById('posterTrack');
    if (!track) return;

    track.innerHTML = PRODUCTS.map((p, idx) => {
      const isLight = p.posterInk !== '#FFF9F2';
      const qty = Store.getProductQty(p.id, 0);
      const baseTilt = idx % 2 === 0 ? -2.2 : 2.2;
      return `
        <article class="hl-poster-card ${isLight ? 'is-light' : ''}" data-base-tilt="${baseTilt}" style="background:${p.posterBg};color:${p.posterInk};transform:rotateZ(${baseTilt}deg);">
          <h3 class="hl-poster-title">${p.posterTitle}</h3>
          <div class="hl-poster-img-wrap" data-qv-id="${p.id}">
            <img src="${p.cutout}" alt="${p.fullName}" class="${p.isFlatCardImg ? 'is-flat' : ''}" />
          </div>
          <div class="hl-poster-foot">
            <span class="hl-poster-price">${Store.formatINR(p.price)}</span>
            <button type="button" class="hl-poster-plus" data-poster-add="${p.id}" aria-label="Add ${p.name} to bag">
              ${qty > 0 ? `<span class="font-mono" style="font-size:0.78rem;">${qty}</span>` : '+'}
            </button>
          </div>
        </article>
      `;
    }).join('');

    updatePoster3DTilt();
  }

  function updatePoster3DTilt() {
    const vp = document.getElementById('posterViewport');
    if (!vp) return;
    const center = vp.getBoundingClientRect().left + vp.clientWidth * 0.5;
    vp.querySelectorAll('.hl-poster-card').forEach((card) => {
      const r = card.getBoundingClientRect();
      const dx = (r.left + r.width * 0.5 - center) / Math.max(360, vp.clientWidth * 0.6);
      const clamped = Math.max(-1.2, Math.min(1.2, dx));
      const baseTilt = Number(card.dataset.baseTilt || 0);
      const rotY = clamped * -14;
      const rotZ = baseTilt + clamped * 2.5;
      const lift = (1 - Math.min(1, Math.abs(clamped))) * 10;
      card.style.transform = `translateY(${-lift.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg) rotateZ(${rotZ.toFixed(1)}deg)`;
    });
  }

  /* --------------------------------------------------------------------------
     ACT 5: "EVERY BATCH, ON THE SHELF." 3D SWINGING BOUTIQUE RAIL (00:28-00:43)
     -------------------------------------------------------------------------- */
  function getRailList() {
    return activeRailCat === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeRailCat);
  }

  function renderRail() {
    const row = document.getElementById('railItemsRow');
    const outer = document.getElementById('railOuter');
    if (!row || !outer) return;

    const list = getRailList();
    if (focusedRailId && !list.some((p) => p.id === focusedRailId)) {
      focusedRailId = null;
    }

    row.innerHTML = list.map((p, idx) => `
      <button type="button" class="hl-rail-hanger ${p.id === focusedRailId ? 'is-focused' : ''}" data-rail-id="${p.id}" data-rail-idx="${idx}">
        <span class="hl-hanger-assembly">
          ${HANGER_SVG}
          <img src="${p.cutout}" alt="${p.fullName}" class="${p.isFlatCardImg ? 'is-flat-rail' : ''}" />
        </span>
        <span class="hl-hanger-tag">${p.name}</span>
        <span class="hl-hanger-price">${Store.formatINR(p.price)}</span>
      </button>
    `).join('');

    const hangers = row.querySelectorAll('.hl-rail-hanger');
    if (window.SWALPA_MOTION) {
      window.SWALPA_MOTION.registerRailHangers(hangers);
    }

    hangers.forEach((h, idx) => {
      h.addEventListener('pointerenter', () => {
        if (!focusedRailId && window.SWALPA_MOTION) {
          window.SWALPA_MOTION.nudgeHanger(idx, (idx % 2 === 0 ? 1 : -1) * 3.8);
        }
      });
    });

    syncRailFocusUI();
  }

  function syncRailFocusUI() {
    const outer = document.getElementById('railOuter');
    const vp = document.getElementById('railViewport');
    const row = document.getElementById('railItemsRow');
    if (!outer || !row) return;

    const list = getRailList();
    const focusedIdx = focusedRailId ? list.findIndex((p) => p.id === focusedRailId) : -1;
    const isInspecting = focusedIdx !== -1;

    outer.classList.toggle('is-inspecting', isInspecting);
    row.querySelectorAll('.hl-rail-hanger').forEach((el, i) => {
      el.classList.toggle('is-focused', i === focusedIdx);
    });

    if (window.SWALPA_MOTION) {
      window.SWALPA_MOTION.setHangerFocus(focusedIdx);
    }

    if (!isInspecting) return;

    // Smoothly center the focused hanging pouch on the rail!
    const targetEl = row.querySelectorAll('.hl-rail-hanger')[focusedIdx];
    if (targetEl && vp) {
      const targetLeft = targetEl.offsetLeft - vp.clientWidth * 0.5 + targetEl.clientWidth * 0.5;
      vp.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }

    const cur = list[focusedIdx];
    const v = cur.variants[railVarIdx] || cur.variants[0];
    document.getElementById('railInspKannada').textContent = `${cur.kannada} · ${cur.badge.toUpperCase()}`;
    document.getElementById('railInspName').textContent = cur.fullName;
    document.getElementById('railInspDesc').textContent = cur.shortDesc;
    document.getElementById('railInspPrice').textContent = Store.formatINR(v.price);

    const addBtn = document.getElementById('railInspAddBtn');
    const inBagQty = Store.getProductQty(cur.id, railVarIdx);
    if (addBtn) {
      addBtn.textContent = inBagQty > 0 ? `Added to bag (${inBagQty})` : 'Add to bag';
    }

    document.getElementById('railInspVariants').innerHTML = cur.variants.map((item, idx) => `
      <button type="button" class="hl-angle-pill ${idx === railVarIdx ? 'is-active' : ''}" data-rail-var="${idx}">${item.shortLabel}</button>
    `).join('');
  }

  /* --------------------------------------------------------------------------
     ACT 6: CONTINUOUS HORIZONTAL LOOKBOOK TRACK
     -------------------------------------------------------------------------- */
  function renderLookbook() {
    const track = document.getElementById('lookbookTrack');
    if (!track) return;

    const picks = PRODUCTS.slice(0, 6);
    const cardsMarkup = picks.map((p) => `
      <article class="hl-look-card" data-qv-id="${p.id}">
        <img src="${p.lookbookImg}" alt="${p.fullName}" />
        <div class="hl-look-overlay">
          <div class="hl-look-foot">
            <div>
              <h3 class="hl-look-title">${p.fullName}</h3>
              <div class="hl-look-price">${Store.formatINR(p.price)} &middot; ${p.weight}</div>
            </div>
            <button type="button" class="hl-poster-plus" data-look-add="${p.id}" aria-label="Add ${p.name}">+</button>
          </div>
        </div>
      </article>
    `).join('');

    // Duplicate track cleanly for seamless infinite marquee glide
    track.innerHTML = cardsMarkup + cardsMarkup;
  }

  /* --------------------------------------------------------------------------
     ACT 8: "CRUNCH, IN MOTION." 3D COVERFLOW REELS + STORY MODAL
     -------------------------------------------------------------------------- */
  function renderReels() {
    const stage = document.getElementById('reelsStage');
    if (!stage) return;

    if (!stage.children.length) {
      stage.innerHTML = MOTION_REELS.map((r, i) => `
        <button type="button" class="hl-reel-card" data-reel-idx="${i}">
          <img src="${r.img}" alt="${r.title}" />
          <div class="hl-reel-overlay">
            <div class="font-mono" style="font-size:0.65rem;letter-spacing:0.14em;opacity:0.84;">REEL 0${i + 1} &middot; ${r.duration}</div>
            <span class="hl-reel-play" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="7 4 20 12 7 20 7 4"></polygon></svg>
            </span>
            <div>
              <div class="font-serif" style="font-size:1.38rem;font-weight:700;line-height:1.06;">${r.title}</div>
              <div style="font-size:0.74rem;opacity:0.82;margin-top:3px;">${r.sub}</div>
            </div>
          </div>
        </button>
      `).join('');
    }

    const len = MOTION_REELS.length;
    const isMobile = window.innerWidth <= 760;
    const xStep = isMobile ? 165 : 234;

    stage.querySelectorAll('.hl-reel-card').forEach((el) => {
      const idx = Number(el.dataset.reelIdx);
      let diff = idx - activeReelIdx;
      if (diff > Math.floor(len / 2)) diff -= len;
      if (diff < -Math.floor(len / 2)) diff += len;
      const abs = Math.abs(diff);

      el.style.zIndex = String(15 - abs);
      el.style.opacity = isMobile && abs > 1 ? '0' : String(Math.max(0.46, 1 - abs * 0.22));
      el.style.pointerEvents = isMobile && abs > 1 ? 'none' : 'auto';
      el.style.transform = `translate(-50%, -50%) translate3d(${diff * xStep}px, ${abs * 12}px, ${-abs * 145}px) rotateY(${diff * -28}deg) scale(${diff === 0 ? 1.07 : Math.max(0.74, 0.94 - abs * 0.08)})`;
    });
  }

  function openStoryModal(idx) {
    activeReelIdx = ((idx % MOTION_REELS.length) + MOTION_REELS.length) % MOTION_REELS.length;
    const r = MOTION_REELS[activeReelIdx];
    document.getElementById('storyModalImg').src = r.img;
    document.getElementById('storyModalTitle').textContent = r.title;
    document.getElementById('storyModalSub').textContent = r.sub;
    document.getElementById('storyModalCaption').textContent = r.caption;
    document.getElementById('storyModalPrice').textContent = Store.formatINR(r.price);

    document.getElementById('storyProgBars').innerHTML = MOTION_REELS.map((_, i) => `
      <span style="flex:1;height:3px;border-radius:999px;background:${i <= activeReelIdx ? '#E5BE62' : 'rgba(255,255,255,0.28)'};"></span>
    `).join('');

    document.getElementById('storyModal').classList.add('is-open');
    renderReels();
  }

  /* --------------------------------------------------------------------------
     ACT 9: "THE FESTIVE COLLECTION" SEMICIRCULAR ARCHED FAN
     -------------------------------------------------------------------------- */
  function renderFestiveFan() {
    const stage = document.getElementById('festiveFanStage');
    if (!stage) return;

    if (!stage.children.length) {
      stage.innerHTML = FESTIVE_ARC.map((item, i) => `
        <button type="button" class="hl-festive-arch" data-fest-idx="${i}">
          <img src="${item.img}" alt="${item.title}" />
        </button>
      `).join('');
    }

    const len = FESTIVE_ARC.length;
    const isMobile = window.innerWidth <= 760;
    const xStep = isMobile ? 128 : 210;

    stage.querySelectorAll('.hl-festive-arch').forEach((el) => {
      const idx = Number(el.dataset.festIdx);
      let diff = idx - activeFestiveIdx;
      if (diff > Math.floor(len / 2)) diff -= len;
      if (diff < -Math.floor(len / 2)) diff += len;
      const abs = Math.abs(diff);

      el.style.zIndex = String(15 - abs);
      el.style.opacity = isMobile && abs > 1 ? '0' : String(Math.max(0.58, 1 - abs * 0.16));
      el.style.pointerEvents = isMobile && abs > 1 ? 'none' : 'auto';
      el.style.transform = `translate(-50%, -50%) translate3d(${diff * xStep}px, ${abs * abs * 18 - (diff === 0 ? 12 : 0)}px, ${-abs * 45}px) rotate(${diff * 9.5}deg) scale(${diff === 0 ? 1.09 : Math.max(0.76, 0.94 - abs * 0.08)})`;
    });

    const cur = FESTIVE_ARC[activeFestiveIdx];
    document.getElementById('festiveTitle').textContent = cur.title;
    document.getElementById('festiveSub').textContent = cur.sub;
    document.getElementById('festivePrice').textContent = Store.formatINR(cur.price);
  }

  /* --------------------------------------------------------------------------
     ACT 10: "THREE FLAVORS, ONE BOX." BRAIDED SILK-GOLD WEAVE BUILDER
     -------------------------------------------------------------------------- */
  function renderWeaveBuilder() {
    const swatches = document.getElementById('weaveSwatches');
    const slotsRow = document.getElementById('weaveSlotsRow');
    if (!swatches || !slotsRow) return;

    if (!swatches.children.length) {
      swatches.innerHTML = WEAVE_ITEMS.map((p) => `
        <button type="button" class="hl-swatch-btn" data-weave-pick="${p.id}">
          <span class="hl-swatch-ring" style="background:${p.posterBg};">
            <img src="${p.cutout}" alt="${p.name}" />
          </span>
          <span class="hl-swatch-name">${p.name}</span>
        </button>
      `).join('');
    }

    const slotProds = weaveSlots.map((id) => (id ? Store.getProduct(id) : null));
    slotsRow.querySelectorAll('.hl-weave-slot').forEach((el, idx) => {
      const p = slotProds[idx];
      if (p) {
        el.classList.add('is-filled');
        el.innerHTML = `<img src="${p.cutout}" alt="${p.name}" />`;
      } else {
        el.classList.remove('is-filled');
        el.innerHTML = `<span class="font-mono" style="font-size:0.78rem;color:var(--ink-muted);">0${idx + 1}</span>`;
      }
    });

    if (window.SWALPA_MOTION) window.SWALPA_MOTION.setWeaveSlots(slotProds);

    const filled = slotProds.filter(Boolean).length;
    const priceEl = document.getElementById('weavePriceVal');
    const hintEl = document.getElementById('weaveHintText');
    const addBtn = document.getElementById('weaveAddBtn');

    if (filled === 3) {
      priceEl.textContent = Store.formatINR(THREE_PACK_PRICE);
      hintEl.textContent = 'SAVE ₹28 · FREE DELIVERY UNLOCKED';
      addBtn.disabled = false;
      addBtn.style.opacity = '1';
      addBtn.style.cursor = 'pointer';
    } else {
      const running = slotProds.reduce((s, p) => s + (p ? p.price : 0), 0);
      priceEl.textContent = Store.formatINR(running);
      hintEl.textContent = `${3 - filled} MORE TO WEAVE`;
      addBtn.disabled = true;
      addBtn.style.opacity = '0.48';
      addBtn.style.cursor = 'not-allowed';
    }
  }

  /* --------------------------------------------------------------------------
     BAG DRAWER, ORDERS DRAWER & QUICK VIEW MODAL
     -------------------------------------------------------------------------- */
  function closeOverlays() {
    document.getElementById('hlBackdrop')?.classList.remove('is-open');
    document.getElementById('bagDrawer')?.classList.remove('is-open');
    document.getElementById('ordersDrawer')?.classList.remove('is-open');
    document.getElementById('qvModal')?.classList.remove('is-open');
    document.getElementById('storyModal')?.classList.remove('is-open');
  }

  function openBagDrawer() {
    closeOverlays();
    renderBagDrawer();
    document.getElementById('hlBackdrop')?.classList.add('is-open');
    document.getElementById('bagDrawer')?.classList.add('is-open');
  }

  function openOrdersDrawer() {
    closeOverlays();
    const body = document.getElementById('ordersDrawerBody');
    const orders = Store.getOrders();
    const stages = ['Confirmed', 'Frying Fresh', 'Dispatched', 'Delivered'];
    body.innerHTML = orders.map((o) => `
      <div style="background:#FFFFFF;border:1px solid var(--border);border-radius:16px;padding:15px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <strong class="font-mono" style="font-size:0.84rem;">${o.id}</strong>
          <span class="font-mono" style="font-size:0.68rem;padding:4px 9px;border-radius:999px;background:var(--forest-soft);color:var(--forest);font-weight:700;">${stages[o.stage] || 'Confirmed'}</span>
        </div>
        <div style="font-size:0.74rem;color:var(--ink-muted);margin-bottom:8px;">${o.date} &middot; ${o.paymentMethod}</div>
        <div style="font-size:0.8rem;color:var(--ink-secondary);margin-bottom:10px;">${o.items.map((it) => `${it.qty} &times; ${it.name}`).join(', ')}</div>
        <div style="display:flex;justify-content:space-between;padding-top:8px;border-top:1px solid var(--border);">
          <span style="font-size:0.74rem;color:var(--ink-muted);">${o.city} ${o.pin}</span>
          <strong class="font-mono" style="color:var(--maroon);">${Store.formatINR(o.total)}</strong>
        </div>
      </div>
    `).join('');
    document.getElementById('hlBackdrop')?.classList.add('is-open');
    document.getElementById('ordersDrawer')?.classList.add('is-open');
  }

  function renderBagDrawer() {
    const cart = Store.getCart();
    const totals = Store.calcTotals();

    document.getElementById('navBagCount').textContent = String(totals.itemCount);
    document.getElementById('drawerBagCount').textContent = String(totals.itemCount);
    const lbCnt = document.getElementById('lookbookBagCount');
    if (lbCnt) lbCnt.textContent = String(totals.itemCount);

    document.getElementById('drawerFreeShipFill').style.width = `${totals.freeShipPct}%`;
    document.getElementById('drawerFreeShipText').textContent = totals.freeShipRemaining === 0 && totals.subtotal > 0
      ? 'FREE Karnataka delivery unlocked on this order'
      : `Add ${Store.formatINR(totals.freeShipRemaining)} more to unlock FREE delivery`;

    const body = document.getElementById('bagDrawerBody');
    const foot = document.getElementById('bagDrawerFoot');

    if (!cart.length) {
      body.innerHTML = `
        <div style="text-align:center;padding:34px 12px;">
          <img src="${ASSET_BASE}/editorial/cart-kid.png" alt="Swalpa Mascot" style="width:132px;margin:0 auto 14px;" />
          <div class="font-serif" style="font-size:1.45rem;font-weight:700;margin-bottom:6px;">Your bag is empty</div>
          <p style="font-size:0.84rem;color:var(--ink-muted);margin:0 0 18px;">Explore small-batch Karnataka Chakli, Nippattu, Kodubale, or weave a 3-Pack.</p>
          <button type="button" id="emptyQuickAddBtn" class="hl-btn-maroon">Add Classic Chakli &middot; ₹129</button>
        </div>
      `;
      foot.style.display = 'none';
      body.querySelector('#emptyQuickAddBtn')?.addEventListener('click', () => {
        Store.addItem('chakli', 0, 1);
        showToast('Classic Chakli added to bag');
      });
      return;
    }

    foot.style.display = 'block';
    const hasSticker = cart.some((c) => c.id === 'stickers');

    body.innerHTML = cart.map((item) => `
      <div class="hl-cart-item">
        <img src="${item.img}" alt="${item.name}" />
        <div style="flex:1;min-width:0;">
          <div style="font-size:0.86rem;font-weight:700;color:var(--ink);">${item.name}</div>
          <div style="font-size:0.72rem;color:var(--ink-muted);">${item.variant}</div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px;">
            <div style="display:inline-flex;align-items:center;gap:8px;border:1px solid var(--border-strong);border-radius:999px;padding:2px 6px;">
              <button type="button" data-dqty="-1" data-dkey="${item.key}" style="border:none;background:none;cursor:pointer;font-weight:700;width:22px;height:22px;">&minus;</button>
              <span class="font-mono" style="font-size:0.76rem;font-weight:700;">${item.qty}</span>
              <button type="button" data-dqty="1" data-dkey="${item.key}" style="border:none;background:none;cursor:pointer;font-weight:700;width:22px;height:22px;">+</button>
            </div>
            <strong class="font-mono" style="font-size:0.88rem;color:var(--maroon);">${Store.formatINR(item.price * item.qty)}</strong>
          </div>
        </div>
      </div>
    `).join('') + (hasSticker ? '' : `
      <div style="margin-top:6px;padding:12px;border-radius:14px;border:1.5px dashed var(--border-strong);background:#FFFFFF;display:flex;align-items:center;gap:11px;">
        <img src="${ASSET_BASE}/products/stickers-1.jpg" alt="Bengaluru Stickers" style="width:44px;height:44px;border-radius:8px;object-fit:cover;" />
        <div style="flex:1;">
          <div style="font-size:0.8rem;font-weight:700;">Bengaluru Sticker Sheet</div>
          <div style="font-size:0.72rem;color:var(--ink-muted);">10 vinyl stickers &middot; <strong class="font-mono" style="color:var(--maroon);">₹39</strong></div>
        </div>
        <button type="button" id="drawerAddStickerBtn" class="hl-btn-outline" style="padding:6px 12px;font-size:0.72rem;">+ Add</button>
      </div>
    `);

    document.getElementById('drawerSub').textContent = Store.formatINR(totals.subtotal);
    document.getElementById('drawerDiscRow').style.display = totals.discount > 0 ? 'flex' : 'none';
    document.getElementById('drawerDisc').textContent = `-${Store.formatINR(totals.discount)}`;
    document.getElementById('drawerShip').textContent = totals.shipping === 0 ? 'FREE' : Store.formatINR(totals.shipping);
    document.getElementById('drawerTotal').textContent = Store.formatINR(totals.total);
    document.getElementById('drawerPromoMsg').textContent = totals.promoCode ? `Promo ${totals.promoCode} applied (-${Store.formatINR(totals.discount)})` : '';
  }

  function openQuickView(id) {
    const p = Store.getProduct(id);
    if (!p) return;
    qvProduct = p;
    qvVariantIdx = 0;

    closeOverlays();
    document.getElementById('qvBadge').textContent = `${p.badge} · ${p.weight}`;
    document.getElementById('qvTitle').textContent = p.fullName;
    document.getElementById('qvKannada').textContent = `${p.kannada} · ${p.tagline}`;
    document.getElementById('qvDesc').textContent = p.description;
    document.getElementById('qvShelf').textContent = p.shelfLife;
    document.getElementById('qvMainImg').src = p.gallery?.[0]?.src || p.cutout;

    document.getElementById('qvThumbs').innerHTML = (p.gallery || []).map((g, i) => `
      <button type="button" data-qv-thumb="${g.src}" style="width:54px;height:54px;border-radius:10px;overflow:hidden;border:2px solid ${i === 0 ? 'var(--maroon)' : 'transparent'};padding:0;cursor:pointer;background:#FFFFFF;">
        <img src="${g.src}" alt="${g.label}" style="width:100%;height:100%;object-fit:cover;" />
      </button>
    `).join('');

    document.getElementById('qvIngredients').innerHTML = (p.ingredients || []).map((ing) => `
      <span style="font-size:0.72rem;font-weight:600;padding:4px 10px;border-radius:999px;background:var(--white);border:1px solid var(--border);">${ing}</span>
    `).join('');

    renderQvVariants();
    document.getElementById('hlBackdrop')?.classList.add('is-open');
    document.getElementById('qvModal')?.classList.add('is-open');
  }

  function renderQvVariants() {
    if (!qvProduct) return;
    const v = qvProduct.variants[qvVariantIdx] || qvProduct.variants[0];
    document.getElementById('qvPrice').textContent = Store.formatINR(v.price);
    document.getElementById('qvVariants').innerHTML = qvProduct.variants.map((item, idx) => `
      <button type="button" class="hl-angle-pill ${idx === qvVariantIdx ? 'is-active' : ''}" data-qv-var="${idx}">${item.shortLabel} · ${Store.formatINR(item.price)}</button>
    `).join('');
  }

  /* --------------------------------------------------------------------------
     COOKIE CONSENT BANNER
     -------------------------------------------------------------------------- */
  function initCookies() {
    const banner = document.getElementById('cookieBanner');
    const panel = document.getElementById('cookiePrefsPanel');
    if (!banner) return;

    function open(expand = false) {
      banner.classList.add('is-show');
      if (panel) panel.classList.toggle('is-open', expand);
    }

    function save(prefs, msg) {
      Store.saveCookies(prefs);
      banner.classList.remove('is-show');
      if (panel) panel.classList.remove('is-open');
      showToast(msg);
    }

    if (!Store.getCookies()) open(false);

    document.getElementById('cookieAcceptBtn')?.addEventListener('click', () => save({ analytics: true, marketing: true }, 'All cookies accepted'));
    document.getElementById('cookieRejectBtn')?.addEventListener('click', () => save({ analytics: false, marketing: false }, 'Non-essential cookies rejected'));
    document.getElementById('cookieCustomBtn')?.addEventListener('click', () => panel?.classList.toggle('is-open'));
    document.getElementById('cookieSaveCustomBtn')?.addEventListener('click', () => save({
      analytics: Boolean(document.getElementById('cookieOptAnalytics')?.checked),
      marketing: Boolean(document.getElementById('cookieOptMarketing')?.checked)
    }, 'Cookie preferences saved'));
    document.getElementById('footerCookieBtn')?.addEventListener('click', () => open(true));
  }

  /* --------------------------------------------------------------------------
     SCROLL CHOREOGRAPHY, GSAP REVEALS & INTERACTIVE BINDINGS
     -------------------------------------------------------------------------- */
  function initScrollAndEvents() {
    const heroSec = document.getElementById('hero');
    const navLinks = document.querySelectorAll('.hl-nav-link');
    const secIds = ['moods', 'try', 'posters', 'rail', 'reels', 'weave'];

    function onScroll() {
      const vh = window.innerHeight || 900;
      if (heroSec && window.SWALPA_MOTION) {
        const r = heroSec.getBoundingClientRect();
        const scrollable = Math.max(1, heroSec.offsetHeight - vh);
        const p = Math.max(0, Math.min(1, -r.top / scrollable));
        window.SWALPA_MOTION.setHeroProgress(p);
      }
      let active = '';
      secIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= vh * 0.4) active = id;
      });
      navLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.nav === active));
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => { renderReels(); renderFestiveFan(); updatePoster3DTilt(); });
    onScroll();

    if (typeof Lenis !== 'undefined') {
      const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
      function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
      requestAnimationFrame(raf);
    }

    // GSAP ScrollTrigger Staggered 3D Entrances & Film Triptych Parallax
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);

      gsap.from('.hl-arch-card', {
        y: 36, opacity: 0, stagger: 0.08, duration: 0.72, ease: 'power3.out',
        scrollTrigger: { trigger: '#moodsArchGrid', start: 'top 92%', once: true }
      });

      gsap.to('#filmSideLeft', {
        y: -26, ease: 'none',
        scrollTrigger: { trigger: '#film', start: 'top bottom', end: 'bottom top', scrub: true }
      });

      gsap.to('#filmSideRight', {
        y: 26, ease: 'none',
        scrollTrigger: { trigger: '#film', start: 'top bottom', end: 'bottom top', scrub: true }
      });
    }

    // Act 3: 2-State Try the Crunch Studio + Live 3D Pointer Tilt on Centerpiece Pouch
    document.getElementById('tryLineupGrid')?.addEventListener('click', (e) => {
      const fig = e.target.closest('[data-try-id]');
      if (fig) openTryPairingStudio(fig.dataset.tryId);
    });
    document.getElementById('tryBackBtn')?.addEventListener('click', closeTryPairingStudio);

    const pairStage = document.getElementById('pairVisualStage');
    const pairImg = document.getElementById('pairMainImg');
    if (pairStage && pairImg) {
      pairStage.addEventListener('pointermove', (e) => {
        const r = pairStage.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        pairImg.style.transform = `rotateY(${(nx * 18).toFixed(1)}deg) rotateX(${(-ny * 14).toFixed(1)}deg) scale(1.03)`;
      });
      pairStage.addEventListener('pointerleave', () => {
        pairImg.style.transform = 'rotateY(0deg) rotateX(0deg) scale(1)';
      });
    }

    document.getElementById('pairAnglesRow')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pair-angle]');
      if (!btn) return;
      document.getElementById('pairMainImg').src = btn.dataset.pairAngle;
      document.querySelectorAll('#pairAnglesRow .hl-angle-pill').forEach((b) => b.classList.toggle('is-active', b === btn));
    });

    document.getElementById('pairChecklist')?.addEventListener('click', (e) => {
      const row = e.target.closest('[data-toggle-pair]');
      if (!row) return;
      const pid = row.dataset.togglePair;
      if (pairSelectedIds.has(pid)) pairSelectedIds.delete(pid);
      else pairSelectedIds.add(pid);
      renderTryStudio();
    });

    document.getElementById('pairAddBoxBtn')?.addEventListener('click', (e) => {
      const mainProd = Store.getProduct(selectedTryId);
      if (!mainProd) return;
      Store.addItem(mainProd.id, 0, 1);
      pairSelectedIds.forEach((pid) => Store.addItem(pid, 0, 1));
      flyToBag(mainProd.cutout, e.currentTarget);
      showToast(`Tasting box (${1 + pairSelectedIds.size} items) added to bag`);
    });

    // Act 4: Pick a Bag 3D Poster Deck Drag + Live Tilt
    const pVp = document.getElementById('posterViewport');
    document.getElementById('posterPrevBtn')?.addEventListener('click', () => pVp?.scrollBy({ left: -320, behavior: 'smooth' }));
    document.getElementById('posterNextBtn')?.addEventListener('click', () => pVp?.scrollBy({ left: 320, behavior: 'smooth' }));
    pVp?.addEventListener('scroll', updatePoster3DTilt, { passive: true });

    let pDrag = false, pStartX = 0, pStartL = 0;
    pVp?.addEventListener('mousedown', (e) => { pDrag = true; pStartX = e.pageX; pStartL = pVp.scrollLeft; });
    window.addEventListener('mousemove', (e) => { if (pDrag && pVp) pVp.scrollLeft = pStartL - (e.pageX - pStartX) * 1.2; });
    window.addEventListener('mouseup', () => { pDrag = false; });

    document.getElementById('posterTrack')?.addEventListener('click', (e) => {
      const add = e.target.closest('[data-poster-add]');
      if (add) {
        const p = Store.getProduct(add.dataset.posterAdd);
        Store.addItem(p.id, 0, 1);
        flyToBag(p.cutout, add);
        showToast(`${p.name} added to bag`);
        return;
      }
      const qv = e.target.closest('[data-qv-id]');
      if (qv) openQuickView(qv.dataset.qvId);
    });

    // Act 5: 3D Swinging Hanging Boutique Rail Drag/Scroll Physics + Focus Pull-Out
    const rVp = document.getElementById('railViewport');
    let lastRailScroll = 0;
    rVp?.addEventListener('scroll', () => {
      const dx = rVp.scrollLeft - lastRailScroll;
      lastRailScroll = rVp.scrollLeft;
      if (window.SWALPA_MOTION) window.SWALPA_MOTION.impulseRail(-dx * 0.22);
    }, { passive: true });

    let rDrag = false, rStartX = 0, rStartL = 0, rDragged = false;
    rVp?.addEventListener('mousedown', (e) => { rDrag = true; rDragged = false; rStartX = e.pageX; rStartL = rVp.scrollLeft; });
    window.addEventListener('mousemove', (e) => {
      if (!rDrag || !rVp) return;
      const delta = e.pageX - rStartX;
      if (Math.abs(delta) > 8) rDragged = true;
      rVp.scrollLeft = rStartL - delta * 1.15;
    });
    window.addEventListener('mouseup', () => { rDrag = false; });

    document.getElementById('railTabs')?.addEventListener('click', (e) => {
      const tab = e.target.closest('[data-rail-cat]');
      if (!tab) return;
      activeRailCat = tab.dataset.railCat;
      focusedRailId = null;
      railVarIdx = 0;
      document.querySelectorAll('#railTabs .hl-rail-tab').forEach((b) => b.classList.toggle('is-active', b === tab));
      renderRail();
    });

    document.getElementById('railItemsRow')?.addEventListener('click', (e) => {
      if (rDragged) return;
      const h = e.target.closest('[data-rail-id]');
      if (!h) return;
      const pid = h.dataset.railId;
      if (focusedRailId === pid) {
        focusedRailId = null;
      } else {
        focusedRailId = pid;
        railVarIdx = 0;
      }
      syncRailFocusUI();
    });

    document.getElementById('railCloseFocusBtn')?.addEventListener('click', () => {
      focusedRailId = null;
      syncRailFocusUI();
    });

    document.getElementById('railFocusPrev')?.addEventListener('click', () => {
      const list = getRailList();
      const idx = list.findIndex((p) => p.id === focusedRailId);
      if (idx === -1) return;
      focusedRailId = list[(idx - 1 + list.length) % list.length].id;
      railVarIdx = 0;
      syncRailFocusUI();
    });

    document.getElementById('railFocusNext')?.addEventListener('click', () => {
      const list = getRailList();
      const idx = list.findIndex((p) => p.id === focusedRailId);
      if (idx === -1) return;
      focusedRailId = list[(idx + 1) % list.length].id;
      railVarIdx = 0;
      syncRailFocusUI();
    });

    document.getElementById('railInspVariants')?.addEventListener('click', (e) => {
      const b = e.target.closest('[data-rail-var]');
      if (!b) return;
      railVarIdx = Number(b.dataset.railVar);
      syncRailFocusUI();
    });

    document.getElementById('railInspAddBtn')?.addEventListener('click', (e) => {
      if (!focusedRailId) return;
      const p = Store.getProduct(focusedRailId);
      if (!p) return;
      Store.addItem(p.id, railVarIdx, 1);
      flyToBag(p.cutout, e.currentTarget);
      showToast(`${p.name} added to bag`);
      syncRailFocusUI();
    });

    document.getElementById('railInspQvBtn')?.addEventListener('click', () => {
      if (focusedRailId) openQuickView(focusedRailId);
    });

    // Act 6 & 7: Lookbook & Film Triptych Swaps
    document.getElementById('lookbookBagBtn')?.addEventListener('click', openBagDrawer);
    document.getElementById('lookbookTrack')?.addEventListener('click', (e) => {
      const add = e.target.closest('[data-look-add]');
      if (add) {
        e.stopPropagation();
        const p = Store.getProduct(add.dataset.lookAdd);
        Store.addItem(p.id, 0, 1);
        flyToBag(p.cutout, add);
        showToast(`${p.name} added to bag`);
        return;
      }
      const card = e.target.closest('[data-qv-id]');
      if (card) openQuickView(card.dataset.qvId);
    });

    document.querySelectorAll('[data-film-swap]').forEach((btn) => {
      btn.addEventListener('click', () => openQuickView(btn.dataset.filmSwap));
    });

    document.getElementById('filmBuyCollectionBtn')?.addEventListener('click', (e) => {
      const p = Store.getProduct('combo-all5');
      Store.addItem('combo-all5', 0, 1);
      flyToBag(p.cutout, e.currentTarget);
      showToast('All 5 Full House Collection added to bag');
    });

    // Act 8: 3D Coverflow Reels Drag + Click + Story Modal
    const reelsStage = document.getElementById('reelsStage');
    let reelDown = false, reelStartX = 0;
    reelsStage?.addEventListener('pointerdown', (e) => { reelDown = true; reelStartX = e.clientX; });
    window.addEventListener('pointermove', (e) => {
      if (!reelDown) return;
      const dx = e.clientX - reelStartX;
      if (Math.abs(dx) > 46) {
        reelDown = false;
        activeReelIdx = (activeReelIdx + (dx < 0 ? 1 : -1) + MOTION_REELS.length) % MOTION_REELS.length;
        renderReels();
      }
    });
    window.addEventListener('pointerup', () => { reelDown = false; });

    document.getElementById('reelPrevBtn')?.addEventListener('click', () => {
      activeReelIdx = (activeReelIdx - 1 + MOTION_REELS.length) % MOTION_REELS.length;
      renderReels();
    });
    document.getElementById('reelNextBtn')?.addEventListener('click', () => {
      activeReelIdx = (activeReelIdx + 1) % MOTION_REELS.length;
      renderReels();
    });

    reelsStage?.addEventListener('click', (e) => {
      const card = e.target.closest('[data-reel-idx]');
      if (!card) return;
      const idx = Number(card.dataset.reelIdx);
      if (idx === activeReelIdx) openStoryModal(idx);
      else { activeReelIdx = idx; renderReels(); }
    });

    document.getElementById('closeStoryModalBtn')?.addEventListener('click', closeOverlays);
    document.getElementById('storyModalNextBtn')?.addEventListener('click', () => openStoryModal(activeReelIdx + 1));
    document.getElementById('storyModalAddBtn')?.addEventListener('click', (e) => {
      const r = MOTION_REELS[activeReelIdx];
      const p = Store.getProduct(r.id);
      if (!p) return;
      Store.addItem(p.id, 0, 1);
      flyToBag(p.cutout, e.currentTarget);
      showToast(`${p.name} added to bag`);
      closeOverlays();
    });

    // Act 9: Festive Semicircular Arched Fan
    document.getElementById('festivePrevBtn')?.addEventListener('click', () => {
      activeFestiveIdx = (activeFestiveIdx - 1 + FESTIVE_ARC.length) % FESTIVE_ARC.length;
      renderFestiveFan();
    });
    document.getElementById('festiveNextBtn')?.addEventListener('click', () => {
      activeFestiveIdx = (activeFestiveIdx + 1) % FESTIVE_ARC.length;
      renderFestiveFan();
    });
    document.getElementById('festiveFanStage')?.addEventListener('click', (e) => {
      const card = e.target.closest('[data-fest-idx]');
      if (!card) return;
      activeFestiveIdx = Number(card.dataset.festIdx);
      renderFestiveFan();
    });
    document.getElementById('festiveAddBtn')?.addEventListener('click', (e) => {
      const item = FESTIVE_ARC[activeFestiveIdx];
      const p = Store.getProduct(item.id);
      Store.addItem(item.id, item.variantIdx, 1);
      flyToBag(p?.cutout || item.img, e.currentTarget);
      showToast(`${item.title} added to bag`);
    });

    // Act 10: Braided Weave Builder
    document.getElementById('weaveSwatches')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-weave-pick]');
      if (!btn) return;
      const pid = btn.dataset.weavePick;
      const openIdx = weaveSlots.findIndex((s) => s === null);
      if (openIdx === -1) weaveSlots[2] = pid;
      else weaveSlots[openIdx] = pid;
      renderWeaveBuilder();
    });

    document.getElementById('weaveSlotsRow')?.addEventListener('click', (e) => {
      const slot = e.target.closest('[data-wslot]');
      if (!slot) return;
      const idx = Number(slot.dataset.wslot);
      if (weaveSlots[idx]) { weaveSlots[idx] = null; renderWeaveBuilder(); }
    });

    document.getElementById('weaveAddBtn')?.addEventListener('click', (e) => {
      if (weaveSlots.some((s) => !s)) return;
      const names = weaveSlots.map((id) => Store.getProduct(id)?.name || id);
      const first = Store.getProduct(weaveSlots[0]);
      Store.addItem('weave-3pack', 0, 1, {
        key: `weave3__${weaveSlots.slice().sort().join('_')}`,
        id: 'weave-3pack',
        name: 'Custom 3-Flavor Heritage Box',
        variant: names.join(' · '),
        price: THREE_PACK_PRICE,
        mrp: THREE_PACK_MRP,
        img: first?.cutout || `${ASSET_BASE}/cutouts/pouch-chakli.png`
      });
      flyToBag(first?.cutout, e.currentTarget);
      showToast('Custom 3-Flavor Box added — Saved ₹28');
      weaveSlots = [null, null, null];
      renderWeaveBuilder();
    });

    // Global Overlays, Bag, Orders, Quick View & Footer
    document.getElementById('openBagBtn')?.addEventListener('click', openBagDrawer);
    document.getElementById('closeBagBtn')?.addEventListener('click', closeOverlays);
    document.getElementById('openOrdersBtn')?.addEventListener('click', openOrdersDrawer);
    document.getElementById('footerOrdersBtn')?.addEventListener('click', openOrdersDrawer);
    document.getElementById('closeOrdersBtn')?.addEventListener('click', closeOverlays);
    document.getElementById('closeQvBtn')?.addEventListener('click', closeOverlays);
    document.getElementById('hlBackdrop')?.addEventListener('click', closeOverlays);
    document.getElementById('footerReplayCurtain')?.addEventListener('click', () => window.SWALPA_MOTION?.replayCurtain());

    document.getElementById('bagDrawerBody')?.addEventListener('click', (e) => {
      const q = e.target.closest('[data-dqty]');
      if (q) { Store.updateQty(q.dataset.dkey, Number(q.dataset.dqty)); return; }
      if (e.target.closest('#drawerAddStickerBtn')) {
        Store.addItem('stickers', 0, 1);
        showToast('Bengaluru Sticker Sheet added');
      }
    });

    document.getElementById('drawerPromoApply')?.addEventListener('click', () => {
      const inp = document.getElementById('drawerPromoInput');
      const res = Store.setPromo(inp?.value || '');
      showToast(res.message);
      if (inp) inp.value = '';
      renderBagDrawer();
    });

    document.getElementById('qvThumbs')?.addEventListener('click', (e) => {
      const t = e.target.closest('[data-qv-thumb]');
      if (!t) return;
      document.getElementById('qvMainImg').src = t.dataset.qvThumb;
    });

    document.getElementById('qvVariants')?.addEventListener('click', (e) => {
      const b = e.target.closest('[data-qv-var]');
      if (!b) return;
      qvVariantIdx = Number(b.dataset.qvVar);
      renderQvVariants();
    });

    document.getElementById('qvAddBtn')?.addEventListener('click', (e) => {
      if (!qvProduct) return;
      Store.addItem(qvProduct.id, qvVariantIdx, 1);
      flyToBag(qvProduct.cutout, e.currentTarget);
      showToast(`${qvProduct.name} added to bag`);
      closeOverlays();
    });

    document.getElementById('footerNewsForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = document.getElementById('footerNewsInput').value.trim();
      const st = document.getElementById('footerNewsStatus');
      if (!val || !val.includes('@')) {
        st.textContent = 'Enter a valid email to unlock SWALPA10.';
        return;
      }
      st.textContent = 'Welcome — use code SWALPA10 for 10% OFF at checkout.';
      document.getElementById('footerNewsInput').value = '';
      showToast('Code SWALPA10 unlocked');
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeOverlays();
        if (focusedRailId) { focusedRailId = null; syncRailFocusUI(); }
      }
    });

    window.addEventListener('swalpa:cart-updated', () => {
      renderPosters();
      renderBagDrawer();
      if (focusedRailId) syncRailFocusUI();
    });
  }

  function boot() {
    if (window.SWALPA_MOTION) window.SWALPA_MOTION.init();
    renderMoods();
    renderTryStudio();
    renderPosters();
    renderRail();
    renderLookbook();
    renderReels();
    renderFestiveFan();
    renderWeaveBuilder();
    initCookies();
    initScrollAndEvents();
    renderBagDrawer();

    const params = new URLSearchParams(window.location.search);
    if (params.get('orders') === '1') openOrdersDrawer();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
