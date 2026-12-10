/**
 * ============================================================================
 * SWALPA SNACKS — INTERACTIVE 9-ACT STOREFRONT, FLYING CART & 3-PACK BUILDER
 * ============================================================================
 */
(function () {
  const {
    ASSET_BASE,
    PRODUCTS,
    STORY_CHAPTERS,
    FAQS,
    THREE_PACK_PRICE,
    THREE_PACK_MRP,
    Store
  } = window.SWALPA_DATA;

  const HERO_ITEMS = PRODUCTS.filter((p) => p.inHeroFan);
  const BUILDER_ITEMS = PRODUCTS.filter((p) => p.inBuilder);

  let heroActiveIdx = 0;
  let activeFilter = 'all';
  let builderSlots = [null, null, null];
  let shelfActiveIdx = 0;
  let qvProduct = null;
  let qvVariantIdx = 0;
  let toastTimer = null;

  function showToast(msg) {
    const el = document.getElementById('swToast');
    const txt = document.getElementById('swToastText');
    if (!el || !txt) return;
    txt.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2600);
  }

  /* --------------------------------------------------------------------------
     PARABOLIC FLYING ADD-TO-CART ENGINE
     -------------------------------------------------------------------------- */
  function flyToCart(imgSrc, originEl) {
    const targetBtn = document.getElementById('openCartBtn');
    if (!targetBtn || !originEl) return;

    const srcRect = originEl.getBoundingClientRect();
    const dstRect = targetBtn.getBoundingClientRect();

    const startX = srcRect.left + srcRect.width * 0.5 - 34;
    const startY = srcRect.top + srcRect.height * 0.5 - 43;
    const endX = dstRect.left + dstRect.width * 0.5 - 16;
    const endY = dstRect.top + dstRect.height * 0.5 - 20;

    const flyer = document.createElement('img');
    flyer.src = imgSrc;
    flyer.alt = '';
    flyer.className = 'sw-flying-bag';
    flyer.style.left = '0px';
    flyer.style.top = '0px';
    flyer.style.transform = `translate3d(${startX}px, ${startY}px, 0) scale(1) rotate(0deg)`;
    document.body.appendChild(flyer);

    const startTime = performance.now();
    const duration = 640;
    const peakLift = Math.min(startY, endY) - 120;

    function tick(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const ease = 1 - Math.pow(1 - t, 3);
      // Quadratic Bezier arc
      const inv = 1 - ease;
      const midX = (startX + endX) * 0.5;
      const x = inv * inv * startX + 2 * inv * ease * midX + ease * ease * endX;
      const y = inv * inv * startY + 2 * inv * ease * peakLift + ease * ease * endY;
      const sc = 1 - ease * 0.68;
      const rot = ease * 26;

      flyer.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${sc}) rotate(${rot}deg)`;
      flyer.style.opacity = t > 0.82 ? String((1 - t) / 0.18) : '1';

      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        flyer.remove();
        targetBtn.classList.add('is-bump');
        setTimeout(() => targetBtn.classList.remove('is-bump'), 280);
      }
    }

    requestAnimationFrame(tick);
  }

  /* --------------------------------------------------------------------------
     ACT 1: DYNAMIC 3D CURVED FLAVOR FAN CAROUSEL
     -------------------------------------------------------------------------- */
  function renderHeroFanDOM() {
    const stage = document.getElementById('heroFanStage');
    if (!stage) return;

    stage.innerHTML = HERO_ITEMS.map((item, idx) => `
      <button type="button" class="sw-fan-item" data-fan-idx="${idx}" aria-label="Select ${item.name}">
        <img src="${item.cutout}" alt="${item.fullName}" />
      </button>
    `).join('');

    stage.querySelectorAll('.sw-fan-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.fanIdx);
        if (idx === heroActiveIdx) {
          openQuickView(HERO_ITEMS[idx].id);
        } else {
          setHeroActive(idx);
        }
      });
    });

    // Drag / Swipe horizontal interaction
    let pointerDown = false;
    let startX = 0;
    let moved = false;

    stage.addEventListener('pointerdown', (e) => {
      pointerDown = true;
      moved = false;
      startX = e.clientX;
    });

    window.addEventListener('pointermove', (e) => {
      if (!pointerDown) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 48) {
        moved = true;
        pointerDown = false;
        setHeroActive(heroActiveIdx + (dx < 0 ? 1 : -1));
      }
    });

    window.addEventListener('pointerup', () => {
      pointerDown = false;
      if (moved) setTimeout(() => { moved = false; }, 80);
    });

    updateHeroFanLayout();
  }

  function setHeroActive(nextIdx) {
    const len = HERO_ITEMS.length;
    heroActiveIdx = ((nextIdx % len) + len) % len;
    updateHeroFanLayout();
  }

  function updateHeroFanLayout() {
    const stage = document.getElementById('heroFanStage');
    if (!stage) return;

    const len = HERO_ITEMS.length;
    const active = HERO_ITEMS[heroActiveIdx];
    const isMobile = window.innerWidth <= 760;
    const xStep = isMobile ? 122 : Math.min(238, window.innerWidth * 0.165);

    stage.querySelectorAll('.sw-fan-item').forEach((el) => {
      const idx = Number(el.dataset.fanIdx);
      let diff = idx - heroActiveIdx;
      if (diff > Math.floor(len / 2)) diff -= len;
      if (diff < -Math.floor(len / 2)) diff += len;

      const abs = Math.abs(diff);
      const tx = diff * xStep;
      const ty = abs * abs * (isMobile ? 14 : 20) - (diff === 0 ? 14 : 0);
      const tz = -abs * (isMobile ? 95 : 92) + (diff === 0 ? 74 : 0);
      const ry = diff * -20;
      const rz = diff * 5.8;
      const sc = diff === 0 ? (isMobile ? 1.12 : 1.18) : Math.max(0.74, 0.94 - abs * 0.1);
      const opacity = isMobile && abs > 1 ? 0 : Math.max(0.72, 1 - abs * 0.11);

      el.classList.toggle('is-center', diff === 0);
      el.style.zIndex = String(20 - abs);
      el.style.opacity = String(opacity);
      el.style.pointerEvents = opacity < 0.1 ? 'none' : 'auto';
      el.style.transform = `translate(-50%, -50%) translate3d(${tx}px, ${ty}px, ${tz}px) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${sc})`;
    });

    // Smooth dynamic theme shift (Hero + Act 2 Story Backdrop + Act 2/3 3D Pouch Texture)
    const heroBg = document.getElementById('heroBgLayer');
    const storyBg = document.getElementById('storyBgLayer');
    if (heroBg) heroBg.style.background = active.heroBg;
    if (storyBg) storyBg.style.background = active.storyBg;

    const titleEl = document.getElementById('heroFlavorTitle');
    const numEl = document.getElementById('heroOutlineNum');
    const kickerEl = document.getElementById('heroKicker');
    const tagEl = document.getElementById('heroTagline');
    const addLabel = document.getElementById('heroAddLabel');
    const dibsPouch = document.getElementById('dibsFloatingPouch');

    if (titleEl) titleEl.textContent = active.displayTitle;
    if (numEl) numEl.textContent = active.num;
    if (kickerEl) kickerEl.textContent = `ZERO PALM OIL · ${active.weight} · ${active.badge.toUpperCase()}`;
    if (tagEl) tagEl.textContent = active.tagline;
    if (addLabel) addLabel.textContent = `ADD BAG · ${Store.formatINR(active.price)}`;
    if (dibsPouch && !active.isFlatCardImg) dibsPouch.src = active.cutout;

    if (window.SWALPA_3D) {
      window.SWALPA_3D.setFlavor(active);
    }
  }

  /* --------------------------------------------------------------------------
     ACT 2 & ACT 3: SCROLL-SCRUBBED 4-CHAPTER STORY & CRUNCH BURST
     -------------------------------------------------------------------------- */
  let currentChapterIdx = -1;

  function applyStoryChapter(chapIdx, progress) {
    const ch = STORY_CHAPTERS[chapIdx] || STORY_CHAPTERS[0];
    const bar = document.getElementById('storyBarFill');
    if (bar) bar.style.width = `${Math.max(8, Math.round(progress * 100))}%`;

    if (chapIdx === currentChapterIdx) return;
    currentChapterIdx = chapIdx;

    const giantNum = document.getElementById('storyGiantNum');
    const progNum = document.getElementById('storyProgNum');
    const eyebrow = document.getElementById('storyEyebrow');
    const title = document.getElementById('storyTitle');
    const copy = document.getElementById('storyCopy');
    const stat = document.getElementById('storyStat');

    if (giantNum) giantNum.textContent = ch.num;
    if (progNum) progNum.textContent = ch.num;
    if (eyebrow) eyebrow.textContent = ch.eyebrow;
    if (title) title.textContent = ch.title;
    if (copy) copy.textContent = ch.copy;
    if (stat) stat.textContent = ch.stat;

    document.querySelectorAll('#storyDots .sw-story-dot').forEach((d, idx) => {
      d.classList.toggle('is-active', idx === chapIdx);
    });
  }

  function initScrollChoreography() {
    const storySec = document.getElementById('story');
    const burstSec = document.getElementById('burst');
    const burstNumEl = document.getElementById('burstCrunchNum');
    const creamBand = document.querySelector('.sw-cream-band');
    const navLinks = document.querySelectorAll('.sw-nav-link');
    const sectionIds = ['hero', 'story', 'flavors', 'builder', 'crunch', 'qa'];

    function updateOnScroll() {
      const vh = window.innerHeight || 900;

      // Act 2 Story scroll progress
      if (storySec) {
        const rect = storySec.getBoundingClientRect();
        const scrollable = Math.max(1, storySec.offsetHeight - vh);
        const prog = Math.max(0, Math.min(1, -rect.top / scrollable));
        const chapIdx = Math.min(3, Math.floor(prog * 4));
        applyStoryChapter(chapIdx, prog);
        if (window.SWALPA_3D) window.SWALPA_3D.setStoryProgress(prog);
      }

      // Act 3 Crunch Burst scroll progress & live 57.4 telemetry counter
      if (burstSec) {
        const rect = burstSec.getBoundingClientRect();
        const scrollable = Math.max(1, burstSec.offsetHeight - vh);
        const prog = Math.max(0, Math.min(1, -rect.top / scrollable));
        if (window.SWALPA_3D) window.SWALPA_3D.setBurstProgress(prog);
        if (burstNumEl) {
          const val = (24.0 + prog * 74.2).toFixed(1);
          burstNumEl.textContent = prog > 0.02 && prog < 0.98 ? val : '57.4';
        }
      }

      // Adapt top floating pill contrast when over warm cream sections
      if (creamBand) {
        const cr = creamBand.getBoundingClientRect();
        const overCream = cr.top < 70 && cr.bottom > 70;
        document.body.classList.toggle('is-light-nav', overCream);
      }

      // Active pill nav highlight
      let activeId = 'hero';
      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        if (el.getBoundingClientRect().top <= vh * 0.38) activeId = id;
      });
      navLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.nav === activeId));
    }

    window.addEventListener('scroll', updateOnScroll, { passive: true });
    window.addEventListener('resize', () => {
      updateHeroFanLayout();
      updateOnScroll();
    });

    // Clickable chapter jump dots
    document.querySelectorAll('#storyDots .sw-story-dot').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!storySec) return;
        const idx = Number(btn.dataset.chap);
        const vh = window.innerHeight || 900;
        const scrollable = Math.max(1, storySec.offsetHeight - vh);
        const targetY = storySec.offsetTop + scrollable * ((idx + 0.15) / 4);
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      });
    });

    // Smooth Lenis wheel scroll if loaded
    if (typeof Lenis !== 'undefined') {
      const lenis = new Lenis({ duration: 1.05, smoothWheel: true, touchMultiplier: 1.4 });
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }

    // GSAP scroll reveals for editorial cards & Q&A
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
      gsap.from('.sw-builder-bento', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.sw-builder-bento', start: 'top 84%', once: true }
      });
    }

    updateOnScroll();
  }

  /* --------------------------------------------------------------------------
     ACT 4: "GRAB A BAG" VIBRANT COLOR-BLOCK GRID
     -------------------------------------------------------------------------- */
  function renderGrabBagGrid() {
    const grid = document.getElementById('grabBagGrid');
    if (!grid) return;

    const list = activeFilter === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeFilter);

    grid.innerHTML = list.map((p) => {
      const qty = Store.getProductQty(p.id, 0);
      const isLight = p.tileInk !== '#FFFFFF';
      const imgClass = p.isFlatCardImg ? 'is-flat-card' : '';

      const actionMarkup = qty > 0
        ? `
          <div class="sw-bag-stepper" data-card-stepper="${p.id}">
            <button type="button" class="sw-step-btn" data-card-delta="-1" data-pid="${p.id}" aria-label="Decrease quantity">&minus;</button>
            <span class="sw-step-val">${qty}</span>
            <button type="button" class="sw-step-btn" data-card-delta="1" data-pid="${p.id}" aria-label="Increase quantity">+</button>
          </div>
        `
        : `
          <button type="button" class="sw-bag-add-btn" data-card-add="${p.id}">
            <span>+ ADD</span>
          </button>
        `;

      return `
        <article class="sw-bag-card ${isLight ? 'is-light-tile' : ''}" style="background:${p.tileBg};color:${p.tileInk};">
          <div class="sw-bag-card-top">
            <h3 class="sw-bag-title">${p.name}</h3>
            <span class="sw-bag-weight">${p.weight}</span>
          </div>

          <div class="sw-bag-media" data-qv-open="${p.id}">
            <img src="${p.cutout}" alt="${p.fullName}" class="${imgClass}" loading="lazy" />
          </div>

          <div class="sw-bag-card-foot">
            <div class="sw-bag-price-wrap">
              <span class="sw-bag-price">${Store.formatINR(p.price)}</span>
              ${p.mrp > p.price ? `<span class="sw-bag-mrp">${Store.formatINR(p.mrp)}</span>` : ''}
            </div>
            <div class="sw-bag-actions">
              <button type="button" class="sw-bag-qv-btn" data-qv-open="${p.id}" aria-label="Inspect ${p.name}">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              </button>
              ${actionMarkup}
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  /* --------------------------------------------------------------------------
     ACT 5: "BUILD YOUR 3 PACK & SAVE ₹28" DARK BENTO BUILDER
     -------------------------------------------------------------------------- */
  function renderBuilder() {
    const picker = document.getElementById('builderPickerGrid');
    const slotsRow = document.getElementById('builderSlotsRow');
    const ctaBtn = document.getElementById('builderAddBtn');
    const ctaText = document.getElementById('builderCtaText');
    const ambient = document.getElementById('builderAmbient');
    if (!picker || !slotsRow) return;

    const counts = {};
    builderSlots.forEach((id) => { if (id) counts[id] = (counts[id] || 0) + 1; });

    picker.innerHTML = BUILDER_ITEMS.map((p) => {
      const c = counts[p.id] || 0;
      const isLight = p.tileInk !== '#FFFFFF';
      return `
        <button type="button" class="sw-mini-tile" data-pick-id="${p.id}" style="background:${p.tileBg};color:${p.tileInk};">
          <span class="sw-mini-tile-count ${c > 0 ? 'is-show' : ''}">${c}</span>
          <img src="${p.cutout}" alt="${p.name}" />
          <span class="sw-mini-tile-name" style="color:${isLight ? '#171105' : '#FFFFFF'};">${p.name}</span>
        </button>
      `;
    }).join('') + `
      <button type="button" class="sw-mini-tile" data-pick-surprise="1" style="background:#232329;color:#FAF6EE;">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F4C400" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin:24px 0;"><polyline points="16 3 21 3 21 8"></polyline><line x1="4" y1="20" x2="21" y2="3"></line><polyline points="21 16 21 21 16 21"></polyline><line x1="15" y1="15" x2="21" y2="21"></line><line x1="4" y1="4" x2="9" y2="9"></line></svg>
        <span class="sw-mini-tile-name">CHEF MIX</span>
      </button>
    `;

    // Render 3 Fanned Slots
    const slotEls = slotsRow.querySelectorAll('.sw-slot');
    let lastFilledProd = null;
    slotEls.forEach((slotEl, i) => {
      const pid = builderSlots[i];
      const prod = pid ? Store.getProduct(pid) : null;
      if (prod) {
        lastFilledProd = prod;
        slotEl.classList.add('is-filled');
        slotEl.innerHTML = `
          <img src="${prod.cutout}" alt="${prod.name}" />
          <span class="sw-slot-remove" title="Remove bag">&times;</span>
        `;
      } else {
        slotEl.classList.remove('is-filled');
        slotEl.innerHTML = `<span class="sw-slot-num">${i + 1}</span>`;
      }
    });

    if (ambient && lastFilledProd) {
      ambient.style.background = `radial-gradient(circle, ${lastFilledProd.glowColor} 0%, transparent 68%)`;
    }

    const filledCount = builderSlots.filter(Boolean).length;
    const remaining = 3 - filledCount;
    if (ctaBtn && ctaText) {
      if (remaining === 0) {
        ctaBtn.disabled = false;
        ctaBtn.classList.add('is-ready');
        ctaText.textContent = `ADD TO BASKET · ${Store.formatINR(THREE_PACK_PRICE)}`;
      } else {
        ctaBtn.disabled = true;
        ctaBtn.classList.remove('is-ready');
        ctaText.textContent = remaining === 3
          ? `PICK 3 BAGS · ${Store.formatINR(THREE_PACK_PRICE)}`
          : `PICK ${remaining} MORE · ${Store.formatINR(THREE_PACK_PRICE)}`;
      }
    }
  }

  function initBuilderEvents() {
    document.getElementById('builderPickerGrid')?.addEventListener('click', (e) => {
      const surprise = e.target.closest('[data-pick-surprise]');
      if (surprise) {
        const pool = BUILDER_ITEMS.map((p) => p.id);
        builderSlots = [
          pool[Math.floor(Math.random() * pool.length)],
          pool[(Math.floor(Math.random() * pool.length) + 1) % pool.length],
          pool[(Math.floor(Math.random() * pool.length) + 2) % pool.length]
        ];
        renderBuilder();
        showToast('Chef Mix 3-Pack filled — ready to add');
        return;
      }

      const tile = e.target.closest('[data-pick-id]');
      if (!tile) return;
      const pid = tile.dataset.pickId;
      const openIdx = builderSlots.findIndex((s) => s === null);
      if (openIdx === -1) {
        builderSlots[2] = pid;
      } else {
        builderSlots[openIdx] = pid;
      }
      renderBuilder();
    });

    document.getElementById('builderSlotsRow')?.addEventListener('click', (e) => {
      const slot = e.target.closest('.sw-slot');
      if (!slot) return;
      const idx = Number(slot.dataset.slot);
      if (builderSlots[idx]) {
        builderSlots[idx] = null;
        renderBuilder();
      }
    });

    document.getElementById('builderAddBtn')?.addEventListener('click', (e) => {
      if (builderSlots.some((s) => !s)) return;
      const names = builderSlots.map((id) => Store.getProduct(id)?.name || id);
      const firstProd = Store.getProduct(builderSlots[0]);
      const key = `bundle3__${builderSlots.slice().sort().join('_')}`;

      Store.addItem('bundle-3pack', 0, 1, {
        key,
        id: 'bundle-3pack',
        name: 'Custom 3-Pack Crunch Box',
        variant: names.join(' · '),
        price: THREE_PACK_PRICE,
        mrp: THREE_PACK_MRP,
        img: firstProd?.cutout || `${ASSET_BASE}/cutouts/pouch-chakli.png`
      });

      flyToCart(firstProd?.cutout, e.currentTarget);
      showToast('Custom 3-Pack added — Saved ₹28 + Free Delivery');
      builderSlots = [null, null, null];
      renderBuilder();
    });
  }

  /* --------------------------------------------------------------------------
     ACT 6: "PICK YOUR CRUNCH" HORIZONTAL SHELF + CALIBRATED TICK RULER
     -------------------------------------------------------------------------- */
  function initCrunchShelf() {
    const viewport = document.getElementById('shelfViewport');
    const track = document.getElementById('shelfTrack');
    const ruler = document.getElementById('crunchRuler');
    if (!viewport || !track || !ruler) return;

    track.innerHTML = HERO_ITEMS.map((p, idx) => `
      <button type="button" class="sw-shelf-item ${idx === 0 ? 'is-focused' : ''}" data-shelf-idx="${idx}" aria-label="${p.name}">
        <img src="${p.cutout}" alt="${p.fullName}" />
      </button>
    `).join('');

    // Build 41 precision ruler ticks
    const needle = document.getElementById('crunchNeedle');
    const ticksFrag = document.createDocumentFragment();
    for (let i = 0; i <= 40; i++) {
      const tick = document.createElement('span');
      tick.className = `sw-ruler-tick ${i % 5 === 0 ? 'is-major' : ''}`;
      ticksFrag.appendChild(tick);
    }
    ruler.insertBefore(ticksFrag, needle);

    const items = Array.from(track.querySelectorAll('.sw-shelf-item'));

    function updateShelfVisuals() {
      const maxScroll = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
      const pct = Math.max(0, Math.min(1, viewport.scrollLeft / maxScroll));
      if (needle) needle.style.left = `${pct * 100}%`;

      const vpCenter = viewport.getBoundingClientRect().left + viewport.clientWidth * 0.5;
      let closestIdx = 0;
      let closestDist = Infinity;

      items.forEach((el, idx) => {
        const r = el.getBoundingClientRect();
        const center = r.left + r.width * 0.5;
        const dx = (center - vpCenter) / Math.max(260, viewport.clientWidth * 0.45);
        const clamped = Math.max(-1.4, Math.min(1.4, dx));
        const tilt = clamped * -9;
        const sc = Math.max(0.84, 1.12 - Math.abs(clamped) * 0.24);
        el.style.transform = `rotateZ(${tilt.toFixed(2)}deg) scale(${sc.toFixed(3)})`;

        if (Math.abs(center - vpCenter) < closestDist) {
          closestDist = Math.abs(center - vpCenter);
          closestIdx = idx;
        }
      });

      if (closestIdx !== shelfActiveIdx) {
        shelfActiveIdx = closestIdx;
        items.forEach((el, i) => el.classList.toggle('is-focused', i === shelfActiveIdx));
        syncShelfCaption();
      }
    }

    function syncShelfCaption() {
      const p = HERO_ITEMS[shelfActiveIdx] || HERO_ITEMS[0];
      document.getElementById('shelfActiveName').textContent = p.name.toUpperCase();
      document.getElementById('shelfActiveSub').textContent = p.shortDesc;
      document.getElementById('shelfAddBtn').textContent = `+ ADD TO BAG · ${Store.formatINR(p.price)}`;
    }

    function scrollToShelfIndex(idx) {
      const clamped = Math.max(0, Math.min(items.length - 1, idx));
      const target = items[clamped];
      if (!target) return;
      const offset = target.offsetLeft - viewport.clientWidth * 0.5 + target.clientWidth * 0.5;
      viewport.scrollTo({ left: offset, behavior: 'smooth' });
    }

    viewport.addEventListener('scroll', updateShelfVisuals, { passive: true });
    document.getElementById('shelfPrevBtn')?.addEventListener('click', () => scrollToShelfIndex(shelfActiveIdx - 1));
    document.getElementById('shelfNextBtn')?.addEventListener('click', () => scrollToShelfIndex(shelfActiveIdx + 1));

    items.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.shelfIdx);
        if (idx === shelfActiveIdx) openQuickView(HERO_ITEMS[idx].id);
        else scrollToShelfIndex(idx);
      });
    });

    // Mouse drag scrolling on desktop
    let dragging = false;
    let startX = 0;
    let startLeft = 0;
    viewport.addEventListener('mousedown', (e) => {
      dragging = true;
      startX = e.pageX;
      startLeft = viewport.scrollLeft;
    });
    window.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      viewport.scrollLeft = startLeft - (e.pageX - startX) * 1.25;
    });
    window.addEventListener('mouseup', () => { dragging = false; });

    document.getElementById('shelfAddBtn')?.addEventListener('click', (e) => {
      const p = HERO_ITEMS[shelfActiveIdx];
      if (!p) return;
      Store.addItem(p.id, 0, 1);
      flyToCart(p.cutout, e.currentTarget);
      showToast(`${p.name} added to bag`);
    });

    document.getElementById('shelfInspectBtn')?.addEventListener('click', () => {
      const p = HERO_ITEMS[shelfActiveIdx];
      if (p) openQuickView(p.id);
    });

    syncShelfCaption();
    setTimeout(() => {
      scrollToShelfIndex(0);
      updateShelfVisuals();
    }, 120);
  }

  /* --------------------------------------------------------------------------
     ACT 7: Q&A EDITORIAL ACCORDION
     -------------------------------------------------------------------------- */
  function initAccordion() {
    const root = document.getElementById('qaAccordion');
    if (!root) return;

    root.innerHTML = FAQS.map((item, idx) => `
      <div class="sw-acc-item ${idx === 0 ? 'is-open' : ''}">
        <button type="button" class="sw-acc-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}">
          <span>${item.q}</span>
          <span class="sw-acc-icon" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          </span>
        </button>
        <div class="sw-acc-body">
          <div class="sw-acc-inner"><p>${item.a}</p></div>
        </div>
      </div>
    `).join('');

    root.addEventListener('click', (e) => {
      const btn = e.target.closest('.sw-acc-trigger');
      if (!btn) return;
      const item = btn.closest('.sw-acc-item');
      const willOpen = !item.classList.contains('is-open');
      root.querySelectorAll('.sw-acc-item').forEach((el) => {
        el.classList.remove('is-open');
        el.querySelector('.sw-acc-trigger')?.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  }

  /* --------------------------------------------------------------------------
     CART DRAWER, ORDERS DRAWER & QUICK VIEW MODAL
     -------------------------------------------------------------------------- */
  function closeAllOverlays() {
    document.getElementById('swBackdrop')?.classList.remove('is-open');
    document.getElementById('cartDrawer')?.classList.remove('is-open');
    document.getElementById('ordersDrawer')?.classList.remove('is-open');
    document.getElementById('qvModal')?.classList.remove('is-open');
  }

  function openCartDrawer() {
    closeAllOverlays();
    renderCartDrawer();
    document.getElementById('swBackdrop')?.classList.add('is-open');
    document.getElementById('cartDrawer')?.classList.add('is-open');
  }

  function openOrdersDrawer() {
    closeAllOverlays();
    renderOrdersDrawer();
    document.getElementById('swBackdrop')?.classList.add('is-open');
    document.getElementById('ordersDrawer')?.classList.add('is-open');
  }

  function renderCartDrawer() {
    const cart = Store.getCart();
    const totals = Store.calcTotals();

    document.getElementById('navCartCount').textContent = String(totals.itemCount);
    document.getElementById('drawerCartCount').textContent = String(totals.itemCount);

    const fsText = document.getElementById('drawerFreeShipText');
    const fsFill = document.getElementById('drawerFreeShipFill');
    if (fsText && fsFill) {
      fsFill.style.width = `${totals.freeShipPct}%`;
      fsText.textContent = totals.freeShipRemaining === 0 && totals.subtotal > 0
        ? 'FREE Karnataka delivery unlocked on this order'
        : `Add ${Store.formatINR(totals.freeShipRemaining)} more to unlock FREE delivery`;
    }

    const body = document.getElementById('cartDrawerBody');
    const foot = document.getElementById('cartDrawerFoot');
    if (!body) return;

    if (!cart.length) {
      body.innerHTML = `
        <div style="text-align:center;padding:34px 14px;">
          <img src="${ASSET_BASE}/editorial/cart-kid.png" alt="Swalpa Mascot" style="width:136px;margin:0 auto 14px;" />
          <div class="font-display" style="font-size:1rem;font-weight:900;text-transform:uppercase;margin-bottom:6px;">Your bag is empty</div>
          <p style="font-size:0.84rem;color:var(--ink-muted);margin:0 0 18px;">Add fresh small-batch Chakli, Nippattu, Kodubale, or build a 3-Pack.</p>
          <button type="button" id="emptyQuickAddBtn" class="sw-btn-crimson">+ Add Classic Chakli · ₹129</button>
        </div>
      `;
      if (foot) foot.style.display = 'none';
      body.querySelector('#emptyQuickAddBtn')?.addEventListener('click', () => {
        Store.addItem('chakli', 0, 1);
        showToast('Classic Chakli added to bag');
      });
      return;
    }

    if (foot) foot.style.display = 'block';
    const hasSticker = cart.some((c) => c.id === 'stickers');

    body.innerHTML = cart.map((item) => `
      <div class="sw-cart-item">
        <img src="${item.img}" alt="${item.name}" />
        <div class="sw-cart-item-info">
          <div class="sw-cart-item-name">${item.name}</div>
          <div class="sw-cart-item-var">${item.variant}</div>
          <div class="sw-cart-item-ctrl">
            <div class="sw-mini-qty">
              <button type="button" data-dqty="-1" data-dkey="${item.key}" aria-label="Decrease">&minus;</button>
              <span class="font-mono" style="font-size:0.78rem;font-weight:700;">${item.qty}</span>
              <button type="button" data-dqty="1" data-dkey="${item.key}" aria-label="Increase">+</button>
            </div>
            <strong class="font-mono" style="font-size:0.9rem;">${Store.formatINR(item.price * item.qty)}</strong>
          </div>
        </div>
      </div>
    `).join('') + (hasSticker ? '' : `
      <div style="margin-top:6px;padding:12px;border-radius:14px;border:1.5px dashed var(--border-strong);background:#FFFFFF;display:flex;align-items:center;gap:11px;">
        <img src="${ASSET_BASE}/products/stickers-1.jpg" alt="Bengaluru Sticker Sheet" style="width:46px;height:46px;border-radius:8px;object-fit:cover;" />
        <div style="flex:1;">
          <div style="font-size:0.8rem;font-weight:800;">Bengaluru Sticker Sheet</div>
          <div style="font-size:0.72rem;color:var(--ink-muted);">10 vinyl stickers · <strong class="font-mono" style="color:var(--crimson);">₹39</strong></div>
        </div>
        <button type="button" id="drawerAddStickerBtn" class="sw-btn-dark" style="padding:7px 13px;font-size:0.7rem;">+ Add</button>
      </div>
    `);

    document.getElementById('drawerSub').textContent = Store.formatINR(totals.subtotal);
    document.getElementById('drawerDiscRow').style.display = totals.discount > 0 ? 'flex' : 'none';
    document.getElementById('drawerDisc').textContent = `-${Store.formatINR(totals.discount)}`;
    document.getElementById('drawerShip').textContent = totals.shipping === 0 ? 'FREE' : Store.formatINR(totals.shipping);
    document.getElementById('drawerTotal').textContent = Store.formatINR(totals.total);
    document.getElementById('drawerPromoMsg').textContent = totals.promoCode
      ? `Promo ${totals.promoCode} applied (-${Store.formatINR(totals.discount)})`
      : '';
  }

  function renderOrdersDrawer() {
    const body = document.getElementById('ordersDrawerBody');
    if (!body) return;
    const orders = Store.getOrders();
    const stages = ['Confirmed', 'Frying Fresh', 'Dispatched', 'Delivered'];

    body.innerHTML = orders.map((o) => `
      <div style="background:#FFFFFF;border:1px solid var(--border);border-radius:16px;padding:15px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
          <strong class="font-mono" style="font-size:0.84rem;color:var(--ink);">${o.id}</strong>
          <span class="font-mono" style="font-size:0.7rem;padding:4px 9px;border-radius:999px;background:var(--forest-soft);color:var(--forest);font-weight:700;">${stages[o.stage] || 'Confirmed'}</span>
        </div>
        <div style="font-size:0.74rem;color:var(--ink-muted);margin-bottom:10px;">${o.date} &middot; ${o.paymentMethod}</div>
        <div style="font-size:0.8rem;color:var(--ink-secondary);margin-bottom:10px;">
          ${o.items.map((it) => `${it.qty} &times; ${it.name}`).join(', ')}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid var(--border);">
          <span style="font-size:0.74rem;color:var(--ink-muted);">${o.city} ${o.pin}</span>
          <strong class="font-mono" style="font-size:0.94rem;color:var(--crimson);">${Store.formatINR(o.total)}</strong>
        </div>
      </div>
    `).join('');
  }

  function openQuickView(productId) {
    const p = Store.getProduct(productId);
    if (!p) return;
    qvProduct = p;
    qvVariantIdx = 0;

    closeAllOverlays();
    document.getElementById('qvBadge').textContent = `${p.badge} · ${p.weight}`;
    document.getElementById('qvTitle').textContent = p.fullName || p.name;
    document.getElementById('qvKannada').textContent = `${p.kannada} · ${p.tagline}`;
    document.getElementById('qvDesc').textContent = p.description;
    document.getElementById('qvShelf').textContent = p.shelfLife;

    const mainImg = document.getElementById('qvMainImg');
    mainImg.src = p.gallery?.[0]?.src || p.img;
    mainImg.alt = p.name;

    const thumbs = document.getElementById('qvThumbs');
    thumbs.innerHTML = (p.gallery || [{ src: p.img, label: p.name }]).map((g, i) => `
      <button type="button" class="sw-modal-thumb ${i === 0 ? 'is-active' : ''}" data-thumb-src="${g.src}">
        <img src="${g.src}" alt="${g.label}" />
      </button>
    `).join('');

    const ing = document.getElementById('qvIngredients');
    ing.innerHTML = (p.ingredients || []).map((item) => `
      <span style="font-size:0.72rem;font-weight:600;padding:5px 10px;border-radius:999px;background:var(--cream);border:1px solid var(--border);">${item}</span>
    `).join('');

    renderQvVariants();
    document.getElementById('swBackdrop')?.classList.add('is-open');
    document.getElementById('qvModal')?.classList.add('is-open');
  }

  function renderQvVariants() {
    if (!qvProduct) return;
    const wrap = document.getElementById('qvVariants');
    const v = qvProduct.variants[qvVariantIdx] || qvProduct.variants[0];
    document.getElementById('qvPrice').textContent = Store.formatINR(v.price);

    wrap.innerHTML = qvProduct.variants.map((item, idx) => `
      <button type="button" class="sw-filter-pill ${idx === qvVariantIdx ? 'is-active' : ''}" data-qv-var="${idx}" style="padding:7px 13px;font-size:0.7rem;">
        ${item.shortLabel} · ${Store.formatINR(item.price)}
      </button>
    `).join('');
  }

  /* --------------------------------------------------------------------------
     IMMEDIATE-LOAD COOKIE CONSENT BANNER
     -------------------------------------------------------------------------- */
  function initCookieBanner() {
    const banner = document.getElementById('cookieBanner');
    const prefsPanel = document.getElementById('cookiePrefsPanel');
    if (!banner) return;

    function openBanner(expandCustom = false) {
      banner.classList.add('is-show');
      if (prefsPanel) prefsPanel.classList.toggle('is-open', expandCustom);
    }

    function saveAndClose(prefs, message) {
      Store.saveCookies(prefs);
      banner.classList.remove('is-show');
      if (prefsPanel) prefsPanel.classList.remove('is-open');
      showToast(message);
    }

    if (!Store.getCookies()) {
      openBanner(false);
    }

    document.getElementById('cookieAcceptBtn')?.addEventListener('click', () => {
      saveAndClose({ analytics: true, marketing: true }, 'All cookies accepted');
    });

    document.getElementById('cookieRejectBtn')?.addEventListener('click', () => {
      saveAndClose({ analytics: false, marketing: false }, 'Non-essential cookies rejected');
    });

    document.getElementById('cookieCustomBtn')?.addEventListener('click', () => {
      prefsPanel?.classList.toggle('is-open');
    });

    document.getElementById('cookieSaveCustomBtn')?.addEventListener('click', () => {
      saveAndClose({
        analytics: Boolean(document.getElementById('cookieOptAnalytics')?.checked),
        marketing: Boolean(document.getElementById('cookieOptMarketing')?.checked)
      }, 'Cookie preferences saved');
    });

    document.getElementById('footerCookieBtn')?.addEventListener('click', () => openBanner(true));
  }

  /* --------------------------------------------------------------------------
     GLOBAL EVENT WIRING & INITIAL BOOT
     -------------------------------------------------------------------------- */
  function bindEvents() {
    // Hero Carousel Arrows, Replay, Add & Details
    document.getElementById('fanPrevBtn')?.addEventListener('click', () => setHeroActive(heroActiveIdx - 1));
    document.getElementById('fanNextBtn')?.addEventListener('click', () => setHeroActive(heroActiveIdx + 1));

    document.getElementById('heroAddBtn')?.addEventListener('click', (e) => {
      const p = HERO_ITEMS[heroActiveIdx];
      if (!p) return;
      Store.addItem(p.id, 0, 1);
      flyToCart(p.cutout, e.currentTarget);
      showToast(`${p.name} added to bag`);
    });

    document.getElementById('heroDetailsBtn')?.addEventListener('click', () => {
      const p = HERO_ITEMS[heroActiveIdx];
      if (p) openQuickView(p.id);
    });

    document.getElementById('replayIntroBtn')?.addEventListener('click', () => {
      if (window.SWALPA_3D) window.SWALPA_3D.replayIntro();
    });

    // Keyboard navigation for Hero Fan & Escape to close drawers
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllOverlays();
      if (window.scrollY < window.innerHeight * 0.65) {
        if (e.key === 'ArrowLeft') setHeroActive(heroActiveIdx - 1);
        if (e.key === 'ArrowRight') setHeroActive(heroActiveIdx + 1);
      }
    });

    // Grab a Bag Filters & Card Interactions
    document.getElementById('grabFilterRow')?.addEventListener('click', (e) => {
      const pill = e.target.closest('[data-filter]');
      if (!pill) return;
      activeFilter = pill.dataset.filter;
      document.querySelectorAll('#grabFilterRow .sw-filter-pill').forEach((b) => b.classList.toggle('is-active', b === pill));
      renderGrabBagGrid();
    });

    document.getElementById('grabBagGrid')?.addEventListener('click', (e) => {
      const addBtn = e.target.closest('[data-card-add]');
      if (addBtn) {
        const pid = addBtn.dataset.cardAdd;
        const p = Store.getProduct(pid);
        Store.addItem(pid, 0, 1);
        if (p) flyToCart(p.cutout, addBtn);
        showToast(`${p?.name || 'Snack'} added to bag`);
        return;
      }

      const deltaBtn = e.target.closest('[data-card-delta]');
      if (deltaBtn) {
        const pid = deltaBtn.dataset.pid;
        const delta = Number(deltaBtn.dataset.cardDelta);
        Store.updateQty(`${pid}__0`, delta);
        if (delta > 0) {
          const p = Store.getProduct(pid);
          if (p) flyToCart(p.cutout, deltaBtn);
        }
        return;
      }

      const qvTrigger = e.target.closest('[data-qv-open]');
      if (qvTrigger) {
        openQuickView(qvTrigger.dataset.qvOpen);
      }
    });

    // Cart, Orders, Backdrop & Quick View Events
    document.getElementById('openCartBtn')?.addEventListener('click', openCartDrawer);
    document.getElementById('closeCartBtn')?.addEventListener('click', closeAllOverlays);
    document.getElementById('openOrdersBtn')?.addEventListener('click', openOrdersDrawer);
    document.getElementById('footerOrdersBtn')?.addEventListener('click', openOrdersDrawer);
    document.getElementById('closeOrdersBtn')?.addEventListener('click', closeAllOverlays);
    document.getElementById('closeQvBtn')?.addEventListener('click', closeAllOverlays);
    document.getElementById('swBackdrop')?.addEventListener('click', closeAllOverlays);

    document.getElementById('cartDrawerBody')?.addEventListener('click', (e) => {
      const qtyBtn = e.target.closest('[data-dqty]');
      if (qtyBtn) {
        Store.updateQty(qtyBtn.dataset.dkey, Number(qtyBtn.dataset.dqty));
        return;
      }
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
      renderCartDrawer();
    });

    document.getElementById('qvThumbs')?.addEventListener('click', (e) => {
      const th = e.target.closest('[data-thumb-src]');
      if (!th) return;
      document.getElementById('qvMainImg').src = th.dataset.thumbSrc;
      document.querySelectorAll('#qvThumbs .sw-modal-thumb').forEach((b) => b.classList.toggle('is-active', b === th));
    });

    document.getElementById('qvVariants')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-qv-var]');
      if (!btn) return;
      qvVariantIdx = Number(btn.dataset.qvVar);
      renderQvVariants();
    });

    document.getElementById('qvAddBtn')?.addEventListener('click', (e) => {
      if (!qvProduct) return;
      Store.addItem(qvProduct.id, qvVariantIdx, 1);
      flyToCart(qvProduct.cutout, e.currentTarget);
      showToast(`${qvProduct.name} added to bag`);
      closeAllOverlays();
    });

    // Act 8 First Dibs Newsletter Signup
    document.getElementById('dibsForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('dibsEmailInput').value.trim();
      const status = document.getElementById('dibsStatus');
      if (!email || !email.includes('@')) {
        status.textContent = 'Enter a valid email address to unlock SWALPA10.';
        return;
      }
      status.textContent = 'Welcome to First Dibs — use code SWALPA10 for 10% OFF at checkout.';
      document.getElementById('dibsEmailInput').value = '';
      showToast('Code SWALPA10 unlocked');
    });

    // Sync UI whenever store updates
    window.addEventListener('swalpa:cart-updated', () => {
      renderGrabBagGrid();
      renderCartDrawer();
    });
  }

  function boot() {
    if (window.SWALPA_3D) window.SWALPA_3D.init();
    renderHeroFanDOM();
    renderGrabBagGrid();
    renderBuilder();
    initBuilderEvents();
    initCrunchShelf();
    initAccordion();
    initCookieBanner();
    bindEvents();
    renderCartDrawer();
    initScrollChoreography();

    const params = new URLSearchParams(window.location.search);
    if (params.get('orders') === '1') openOrdersDrawer();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
