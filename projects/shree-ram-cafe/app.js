import {
  CAFE,
  COMBO_HOTSPOTS,
  WATCH_REELS,
  MUST_TRY,
  MENU_SPREADS,
  DAILY_RITUALS,
  SEATING_ZONES
} from './src-data.js';

// ==================== STATE ====================
const state = {
  page: 'home',
  bookIndex: -1, // -1 = closed gold hardcover; 0..3 = open ivory spreads
  menuMode: 'book', // 'book' | 'grid'
  quickCat: 'All',
  quickQuery: '',
  activeHotspot: 0,
  selectedZone: SEATING_ZONES[0].id,
  orderType: 'Dine-In',
  cart: loadCart(),
  passFlipped: false
};

let lenis = null;

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem('shree_ram_cafe_cart_v2') || '[]');
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem('shree_ram_cafe_cart_v2', JSON.stringify(state.cart));
  } catch {}
}

// Flatten all 24 menu items for Quick Grid + Cart lookup
const ALL_MENU_ITEMS = [];
MENU_SPREADS.forEach((sp) => {
  sp.right.items.forEach((it) => {
    ALL_MENU_ITEMS.push({ ...it, category: sp.category });
  });
});

// ==================== ACT 0: ARCHITECTURAL PRELOADER ====================
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;
  const finish = () => {
    preloader.classList.add('done');
    runHeroEntrance();
  };
  setTimeout(finish, 820);
}

function runHeroEntrance() {
  if (window.gsap) {
    window.gsap.fromTo(
      '.hero-headline .line-inner',
      { yPercent: 108, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.85, stagger: 0.1, ease: 'power4.out' }
    );
    window.gsap.fromTo(
      '.reveal-up',
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.72, stagger: 0.08, delay: 0.16, ease: 'power3.out' }
    );
  }
}

// ==================== LENIS + GSAP SCROLLTRIGGER ====================
function initSmoothScroll() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && typeof window.Lenis === 'function') {
    lenis = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4
    });

    const header = document.getElementById('siteHeader');
    const bar = document.getElementById('scrollProgressBar');
    let currentSkew = 0;

    lenis.on('scroll', ({ scroll, limit, velocity }) => {
      if (window.ScrollTrigger) window.ScrollTrigger.update();
      if (header) header.classList.toggle('scrolled', scroll > 16);
      if (bar && limit > 0) {
        bar.style.width = `${Math.min(100, Math.max(0, (scroll / limit) * 100)).toFixed(2)}%`;
      }
      // Subtle velocity skew on gallery grid
      const targetSkew = Math.max(-2.6, Math.min(2.6, velocity * 0.04));
      currentSkew += (targetSkew - currentSkew) * 0.12;
      document.querySelectorAll('.scroll-skew').forEach((el) => {
        el.style.transform = `skewY(${currentSkew.toFixed(2)}deg)`;
      });
    });

    if (window.gsap) {
      window.gsap.ticker.add((time) => lenis.raf(time * 1000));
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => {
        lenis.raf(t);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }
  } else {
    window.addEventListener('scroll', () => {
      const scroll = window.scrollY;
      const limit = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const header = document.getElementById('siteHeader');
      const bar = document.getElementById('scrollProgressBar');
      if (header) header.classList.toggle('scrolled', scroll > 16);
      if (bar) bar.style.width = `${Math.min(100, (scroll / limit) * 100).toFixed(2)}%`;
    }, { passive: true });
  }
}

// ==================== THREE.JS WEBGL SUNLIT TEMPLE-GOLD MOTES ====================
function initWebGLGoldMotes() {
  const canvas = document.getElementById('webglCanvas');
  if (!canvas || typeof window.THREE === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  try {
    const THREE = window.THREE;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
    camera.position.z = 14;

    const count = 95;
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const speeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      scales[i] = 0.6 + Math.random() * 1.9;
      speeds[i] = 0.25 + Math.random() * 0.65;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));

    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uColor1: { value: new THREE.Color('#F5C518') },
        uColor2: { value: new THREE.Color('#C89200') }
      },
      vertexShader: `
        attribute float aScale;
        uniform float uTime;
        varying float vAlpha;
        void main() {
          vec3 p = position;
          p.y += sin(uTime * 0.45 + p.x * 0.6) * 0.35;
          p.x += cos(uTime * 0.3 + p.y * 0.4) * 0.25;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = aScale * (115.0 / -mv.z);
          vAlpha = 0.26 + 0.32 * sin(uTime * 0.8 + p.x * 1.3);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor1;
        uniform vec3 uColor2;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float glow = smoothstep(0.5, 0.05, d);
          vec3 col = mix(uColor2, uColor1, glow);
          gl_FragColor = vec4(col, glow * vAlpha);
        }
      `
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    let targetMx = 0;
    let targetMy = 0;
    window.addEventListener('pointermove', (e) => {
      targetMx = (e.clientX / window.innerWidth - 0.5) * 1.4;
      targetMy = (e.clientY / window.innerHeight - 0.5) * 0.9;
    }, { passive: true });

    const resize = () => {
      const stage = document.getElementById('homeHeroStage');
      if (!stage) return;
      const w = stage.clientWidth || window.innerWidth;
      const h = stage.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener('resize', resize);

    const clock = new THREE.Clock();
    const animate = () => {
      if (state.page === 'home' && window.scrollY < (document.getElementById('homeHeroStage')?.offsetHeight || 1800) + 200) {
        const elapsed = clock.getElapsedTime();
        material.uniforms.uTime.value = elapsed;
        points.rotation.y += (targetMx * 0.14 - points.rotation.y) * 0.04;
        points.rotation.x += (targetMy * 0.1 - points.rotation.x) * 0.04;
        renderer.render(scene, camera);
      }
      requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  } catch (err) {
    // Graceful silent fallback if WebGL context unavailable
    console.warn('WebGL ambient motes skipped:', err);
  }
}

// ==================== CUSTOM MAGNETIC CURSOR & MAGNETIC BUTTONS ====================
function initCursorAndMagnetics() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const cursor = document.getElementById('customCursor');
  const label = document.getElementById('cursorLabel');
  if (!cursor || !label) return;

  let mx = -100, my = -100;
  let cx = -100, cy = -100;

  window.addEventListener('pointermove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    cursor.classList.add('visible');

    const target = e.target.closest('[data-cursor]');
    if (target) {
      label.textContent = target.getAttribute('data-cursor') || '';
      cursor.classList.add('has-label');
    } else {
      cursor.classList.remove('has-label');
    }
  }, { passive: true });

  document.addEventListener('mouseleave', () => cursor.classList.remove('visible'));
  window.addEventListener('scroll', () => {
    cursor.classList.remove('has-label');
    cursor.classList.remove('visible');
  }, { passive: true });

  const loop = () => {
    cx += (mx - cx) * 0.18;
    cy += (my - cy) * 0.18;
    const half = cursor.classList.contains('has-label') ? 37 : 9;
    cursor.style.transform = `translate3d(${(cx - half).toFixed(1)}px, ${(cy - half).toFixed(1)}px, 0)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  // Magnetic pull on interactive buttons
  document.querySelectorAll('.magnetic-el').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width / 2) * 0.18;
      const dy = (e.clientY - r.top - r.height / 2) * 0.18;
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
}

// ==================== 3D CARD HOVER TILT WITH SPECULAR GLARE ====================
function bind3DTilt(selector) {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll(selector).forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = ((y - rect.height / 2) / (rect.height / 2)) * -7;
      const ry = ((x - rect.width / 2) / (rect.width / 2)) * 7;
      card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-5px)`;
      const glare = card.querySelector('.card-glare');
      if (glare) {
        glare.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(245, 197, 24, 0.22) 0%, transparent 64%)`;
        glare.style.opacity = '1';
      }
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      const glare = card.querySelector('.card-glare');
      if (glare) glare.style.opacity = '0';
    });
  });
}

// ==================== LIVE BENGALURU IST STATUS INDICATOR ====================
function updateLiveStatus() {
  const pill = document.getElementById('liveStatusText');
  if (!pill) return;
  try {
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const ist = new Date(utc + 5.5 * 3600000);
    const mins = ist.getHours() * 60 + ist.getMinutes();
    if (mins >= 360 && mins < 720) {
      pill.textContent = 'Morning Combo Live · 6AM–12PM';
    } else if (mins >= 390 && mins <= 1350) {
      pill.textContent = 'Open Now · Till 10:30 PM';
    } else {
      pill.textContent = 'Opens 6:00 AM · Vijayanagar';
    }
  } catch {
    pill.textContent = 'Open · 6:30AM–10:30PM';
  }
}

// ==================== PAGE ROUTER ====================
function navigateTo(page, opts = { updateHash: true }) {
  const valid = ['home', 'about', 'menu', 'book', 'contact'];
  const target = valid.includes(page) ? page : 'home';
  state.page = target;

  document.querySelectorAll('.page-view').forEach((sec) => {
    sec.classList.toggle('active', sec.dataset.page === target);
  });

  document.querySelectorAll('[data-nav]').forEach((btn) => {
    if (btn.classList.contains('nav-btn')) {
      btn.classList.toggle('active', btn.dataset.nav === target);
    }
  });

  const drawer = document.getElementById('mobileDrawer');
  const menuBtn = document.getElementById('mobileMenuBtn');
  if (drawer) drawer.classList.remove('open');
  if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');

  if (opts.updateHash && window.location.hash !== `#${target}`) {
    history.replaceState(null, '', `#${target}`);
  }

  if (lenis) {
    lenis.scrollTo(0, { immediate: true });
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  if (target === 'home') {
    requestAnimationFrame(updateFloatingDosa);
  }
}

// ==================== SCROLL-CHOREOGRAPHED FLOATING CONICAL DOSA ====================
let dosaRaf = null;
function updateFloatingDosa() {
  dosaRaf = null;
  if (state.page !== 'home' || window.innerWidth <= 860) return;

  const stage = document.getElementById('homeHeroStage');
  const heroAnchor = document.getElementById('heroDosaAnchor');
  const storyAnchor = document.getElementById('storyDosaAnchor');
  const floating = document.getElementById('floatingDosa');
  if (!stage || !heroAnchor || !storyAnchor || !floating) return;

  const stageRect = stage.getBoundingClientRect();
  const hRect = heroAnchor.getBoundingClientRect();
  const sRect = storyAnchor.getBoundingClientRect();

  const startX = (hRect.left - stageRect.left) + hRect.width * 0.5 - floating.offsetWidth * 0.5;
  const startY = (hRect.top - stageRect.top) + hRect.height * 0.48 - floating.offsetHeight * 0.5;
  const endX = (sRect.left - stageRect.left) + sRect.width * 0.5 - floating.offsetWidth * 0.5;
  const endY = (sRect.top - stageRect.top) + sRect.height * 0.48 - floating.offsetHeight * 0.5;

  const scrollSpan = Math.max(1, endY - startY);
  const raw = Math.min(1, Math.max(0, window.scrollY / scrollSpan));
  const ease = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;

  const x = startX + (endX - startX) * ease;
  const y = startY + (endY - startY) * ease;
  const rot = Math.sin(ease * Math.PI) * -9 + ease * 6;
  const scale = 1.02 - Math.sin(ease * Math.PI) * 0.05;

  floating.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
}

function scheduleDosaUpdate() {
  if (!dosaRaf) dosaRaf = requestAnimationFrame(updateFloatingDosa);
}

// ==================== ACT 4: INTERACTIVE MORNING COMBO EXPLORER ====================
function renderComboExplorer() {
  const layer = document.getElementById('comboHotspotsLayer');
  const pills = document.getElementById('comboPillSelectors');
  if (!layer || !pills) return;

  layer.innerHTML = COMBO_HOTSPOTS.map((hs, i) => `
    <button
      class="combo-hotspot-btn ${i === state.activeHotspot ? 'active' : ''}"
      style="left:${hs.x}%; top:${hs.y}%;"
      data-hs="${i}"
      aria-label="Inspect ${hs.name}"
      data-cursor="INSPECT"
    >${hs.num}</button>
  `).join('');

  pills.innerHTML = COMBO_HOTSPOTS.map((hs, i) => `
    <button
      class="combo-select-pill ${i === state.activeHotspot ? 'active' : ''}"
      data-hs="${i}"
    >${hs.num} · ${hs.shortName || hs.name}</button>
  `).join('');

  const selectHotspot = (idx) => {
    state.activeHotspot = idx;
    const hs = COMBO_HOTSPOTS[idx];
    document.getElementById('comboStepNum').textContent = hs.num;
    document.getElementById('comboStepTag').textContent = hs.tag;
    document.getElementById('comboDetailTitle').textContent = hs.name;
    document.getElementById('comboDetailKn').textContent = hs.kannada;
    document.getElementById('comboDetailDesc').textContent = hs.desc;
    document.getElementById('comboDetailAroma').textContent = hs.aroma;

    layer.querySelectorAll('.combo-hotspot-btn').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.hs) === idx);
    });
    pills.querySelectorAll('.combo-select-pill').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.hs) === idx);
    });
  };

  layer.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-hs]');
    if (btn) selectHotspot(Number(btn.dataset.hs));
  });
  pills.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-hs]');
    if (btn) selectHotspot(Number(btn.dataset.hs));
  });

  selectHotspot(0);

  const addComboBtn = document.getElementById('addComboHotspotBtn');
  if (addComboBtn) {
    addComboBtn.addEventListener('click', (e) => {
      addToCart({ id: 'morning-combo', name: 'Shree Ram Morning Combo', price: 140 }, e.currentTarget);
    });
  }
}

// ==================== ACT 5: MUST TRY PORCELAIN PEDESTALS ====================
function renderMustTry() {
  const grid = document.getElementById('mustTryGrid');
  if (!grid) return;
  grid.innerHTML = MUST_TRY.map((item) => `
    <article class="dish-card tilt-card" data-cursor="ADD +">
      <div class="card-glare"></div>
      <span class="dish-index">${item.num}</span>
      <img class="dish-plate" src="${item.image}" alt="${item.name}" loading="lazy" />
      <div class="dish-price-pill">₹${item.price}</div>
      <h3 class="dish-name">${item.name}</h3>
      <div class="dish-kn">${item.kannada}</div>
      <div class="dish-tag">${item.tag}</div>
      <p class="dish-desc">${item.desc}</p>
      <button class="btn-liquid-gold btn-card-add" data-add-item="${item.id}" data-add-name="${item.name}" data-add-price="${item.price}">
        <span>Add to Order</span>
      </button>
    </article>
  `).join('');

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add-item]');
    if (!btn) return;
    addToCart({
      id: btn.dataset.addItem,
      name: btn.dataset.addName,
      price: Number(btn.dataset.addPrice)
    }, btn);
  });

  bind3DTilt('.tilt-card');
}

// ==================== ACT 6: WATCH US ARCHED REEL GALLERY ====================
function renderWatchReels() {
  const grid = document.getElementById('watchGrid');
  if (!grid) return;
  grid.innerHTML = WATCH_REELS.map((reel, idx) => `
    <article class="reel-card ${reel.arched ? 'is-arched' : ''}" data-reel-idx="${idx}" tabindex="0" role="button" aria-label="Preview ${reel.title}" data-cursor="VIEW REEL">
      <img src="${reel.image}" alt="${reel.title}" loading="lazy" />
      <div class="reel-overlay">
        <div class="reel-top-row">
          <span class="reel-tag">${reel.tag}</span>
          <span class="reel-play-badge" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
          </span>
        </div>
        <div>
          <h3 class="reel-title">${reel.title}</h3>
          <span class="reel-handle">@shree_ram_cafe_06</span>
        </div>
      </div>
    </article>
  `).join('');

  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.reel-card');
    if (card) openReelModal(Number(card.dataset.reelIdx));
  });
  grid.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('.reel-card');
      if (card) {
        e.preventDefault();
        openReelModal(Number(card.dataset.reelIdx));
      }
    }
  });
}

function openReelModal(idx) {
  const reel = WATCH_REELS[idx];
  if (!reel) return;
  document.getElementById('reelModalImg').src = reel.image;
  document.getElementById('reelModalImg').alt = reel.title;
  document.getElementById('reelModalTag').textContent = reel.tag;
  document.getElementById('reelModalTitle').textContent = reel.title;
  document.getElementById('reelModalCaption').textContent = reel.caption;
  document.getElementById('reelModalLink').href = reel.url;
  document.getElementById('reelModal').classList.add('open');
}

function closeReelModal() {
  document.getElementById('reelModal').classList.remove('open');
}

// ==================== ACT 7: 3D TACTILE GOLDEN PRIVILEGE PASS ====================
function init3DPrivilegePass() {
  const stage = document.getElementById('pass3dStage');
  const card = document.getElementById('pass3dCard');
  const sheen = document.getElementById('passSheen');
  const flipBtn = document.getElementById('flipPassBtn');
  if (!stage || !card) return;

  const applyBaseTransform = () => {
    card.classList.remove('is-tilting');
    card.style.transform = state.passFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)';
  };

  const toggleFlip = () => {
    state.passFlipped = !state.passFlipped;
    applyBaseTransform();
  };

  card.addEventListener('click', toggleFlip);
  if (flipBtn) flipBtn.addEventListener('click', toggleFlip);

  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    stage.addEventListener('mousemove', (e) => {
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      const rx = (0.5 - y) * 18;
      const ry = (x - 0.5) * 20 + (state.passFlipped ? 180 : 0);
      card.classList.add('is-tilting');
      card.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      if (sheen) {
        sheen.style.background = `radial-gradient(circle at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%, rgba(255,255,255,0.68) 0%, transparent 56%)`;
      }
    });
    stage.addEventListener('mouseleave', applyBaseTransform);
  }
}

// ==================== ABOUT PAGE: DAILY RITUALS ====================
function renderDailyRituals() {
  const grid = document.getElementById('ritualsGrid');
  if (!grid) return;
  grid.innerHTML = DAILY_RITUALS.map((r) => `
    <article class="ritual-card">
      <span class="ritual-time">${r.time}</span>
      <h3>${r.title}</h3>
      <p>${r.detail}</p>
    </article>
  `).join('');
}

// ==================== MENU PAGE: 3D BOOK + QUICK GRID ====================
function renderMenuBook(animate = false) {
  const stage = document.getElementById('menuStage');
  const book = document.getElementById('menuBook');
  const leftEl = document.getElementById('bookPageLeft');
  const rightEl = document.getElementById('bookPageRight');
  const prevBtn = document.getElementById('bookPrevBtn');
  const nextBtn = document.getElementById('bookNextBtn');
  const pagination = document.getElementById('bookPagination');

  const isOpen = state.bookIndex >= 0;
  stage.classList.toggle('book-open', isOpen);
  book.classList.toggle('is-open', isOpen);

  prevBtn.disabled = state.bookIndex < 0;
  nextBtn.disabled = state.bookIndex >= MENU_SPREADS.length - 1;

  if (isOpen) {
    const spread = MENU_SPREADS[state.bookIndex];
    leftEl.innerHTML = `
      <div class="page-left-content">
        <div>
          <span class="eyebrow" style="font-size:10px;">${spread.left.badge}</span>
          <h3 class="page-dish-title">${spread.left.title}</h3>
          <p class="page-dish-sub">${spread.left.subtitle}</p>
        </div>
        <img class="page-dish-img" src="${spread.left.image}" alt="${spread.left.title}" />
        <button class="page-price-cta" data-add-item="${spread.left.itemId}" data-add-name="${spread.left.title}" data-add-price="${spread.left.price}">
          ₹${spread.left.price} &nbsp;+ ADD TO ORDER
        </button>
      </div>
    `;

    rightEl.innerHTML = `
      <div class="page-right-content">
        <h3 class="page-cat-heading">${spread.right.heading}</h3>
        <div class="page-cat-note">${spread.right.note}</div>
        <div class="menu-list">
          ${spread.right.items.map((item) => `
            <div class="menu-row">
              <span class="menu-item-name">${item.name}</span>
              <div class="menu-item-right">
                <span class="menu-price-tag">₹${item.price}</span>
                <button class="menu-add-mini" title="Add ${item.name}" data-add-item="${item.id}" data-add-name="${item.name}" data-add-price="${item.price}">+</button>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="page-right-thumb">
          <img src="${spread.right.image}" alt="${spread.right.heading}" />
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

  const labels = ['Cover', ...MENU_SPREADS.map((s) => s.right.heading)];
  pagination.innerHTML = labels.map((lbl, i) => {
    const idx = i - 1;
    return `<button class="page-dot ${state.bookIndex === idx ? 'active' : ''}" data-book-idx="${idx}">${lbl}</button>`;
  }).join('');
}

function renderQuickMenuGrid() {
  const catsEl = document.getElementById('quickCats');
  const gridEl = document.getElementById('quickMenuGrid');
  if (!catsEl || !gridEl) return;

  const cats = ['All', ...MENU_SPREADS.map((s) => s.category)];
  catsEl.innerHTML = cats.map((c) => `
    <button class="quick-cat-btn ${state.quickCat === c ? 'active' : ''}" data-qcat="${c}">${c}</button>
  `).join('');

  const q = state.quickQuery.trim().toLowerCase();
  const filtered = ALL_MENU_ITEMS.filter((it) => {
    const okCat = state.quickCat === 'All' || it.category === state.quickCat;
    const okQ = !q || it.name.toLowerCase().includes(q) || it.category.toLowerCase().includes(q);
    return okCat && okQ;
  });

  if (!filtered.length) {
    gridEl.innerHTML = `<p style="color:var(--ink-muted);grid-column:1/-1;text-align:center;padding:40px 0;">No tiffin items match "${state.quickQuery}". Try "Dosa", "Idli", "Combo", or "Coffee".</p>`;
    return;
  }

  gridEl.innerHTML = filtered.map((it) => `
    <article class="quick-item-card">
      <div>
        <span class="qic-cat">${it.category}</span>
        <h3 class="qic-name">${it.name}</h3>
        ${it.badge ? `<span class="qic-badge">${it.badge}</span>` : ''}
      </div>
      <div class="qic-right">
        <span class="qic-price">₹${it.price}</span>
        <button class="btn-outline-ink" style="padding:7px 14px;font-size:11px;" data-add-item="${it.id}" data-add-name="${it.name}" data-add-price="${it.price}">+ Add</button>
      </div>
    </article>
  `).join('');
}

function initMenuInteractions() {
  const cover = document.getElementById('bookCover');
  const openBtn = document.getElementById('openBookBtn');
  const prevBtn = document.getElementById('bookPrevBtn');
  const nextBtn = document.getElementById('bookNextBtn');
  const pagination = document.getElementById('bookPagination');
  const spreadEl = document.getElementById('bookSpread');
  const orderBtn = document.getElementById('menuOrderNowBtn');
  const modeBookBtn = document.getElementById('modeBookBtn');
  const modeGridBtn = document.getElementById('modeGridBtn');
  const bookPanel = document.getElementById('menuBookPanel');
  const gridPanel = document.getElementById('menuGridPanel');
  const quickCats = document.getElementById('quickCats');
  const quickGrid = document.getElementById('quickMenuGrid');
  const searchInput = document.getElementById('menuSearchInput');

  const openBook = () => {
    state.bookIndex = 0;
    renderMenuBook(true);
  };

  cover.addEventListener('click', openBook);
  cover.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openBook();
    }
  });
  openBtn.addEventListener('click', openBook);

  prevBtn.addEventListener('click', () => {
    if (state.bookIndex >= 0) {
      state.bookIndex -= 1;
      renderMenuBook(true);
    }
  });

  nextBtn.addEventListener('click', () => {
    if (state.bookIndex < MENU_SPREADS.length - 1) {
      state.bookIndex += 1;
      renderMenuBook(true);
    }
  });

  pagination.addEventListener('click', (e) => {
    const dot = e.target.closest('.page-dot');
    if (!dot) return;
    state.bookIndex = Number(dot.dataset.bookIdx);
    renderMenuBook(true);
  });

  spreadEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add-item]');
    if (!btn) return;
    addToCart({
      id: btn.dataset.addItem,
      name: btn.dataset.addName,
      price: Number(btn.dataset.addPrice)
    }, btn);
  });

  quickCats.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-qcat]');
    if (!btn) return;
    state.quickCat = btn.dataset.qcat;
    renderQuickMenuGrid();
  });

  quickGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add-item]');
    if (!btn) return;
    addToCart({
      id: btn.dataset.addItem,
      name: btn.dataset.addName,
      price: Number(btn.dataset.addPrice)
    }, btn);
  });

  searchInput.addEventListener('input', (e) => {
    state.quickQuery = e.target.value;
    renderQuickMenuGrid();
  });

  const setMode = (mode) => {
    state.menuMode = mode;
    modeBookBtn.classList.toggle('active', mode === 'book');
    modeGridBtn.classList.toggle('active', mode === 'grid');
    modeBookBtn.setAttribute('aria-selected', String(mode === 'book'));
    modeGridBtn.setAttribute('aria-selected', String(mode === 'grid'));
    bookPanel.hidden = mode !== 'book';
    gridPanel.hidden = mode !== 'grid';
  };

  modeBookBtn.addEventListener('click', () => setMode('book'));
  modeGridBtn.addEventListener('click', () => setMode('grid'));
  orderBtn.addEventListener('click', openCartDrawer);

  renderMenuBook(false);
  renderQuickMenuGrid();
}

// ==================== PARABOLIC FLYING ADD-TO-CART & ORDER BAG ====================
function flyOrbToBag(sourceEl) {
  const bag = document.getElementById('cartTrigger');
  if (!sourceEl || !bag || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const sRect = sourceEl.getBoundingClientRect();
  const bRect = bag.getBoundingClientRect();
  const startX = sRect.left + sRect.width / 2;
  const startY = sRect.top + sRect.height / 2;
  const endX = bRect.left + bRect.width / 2;
  const endY = bRect.top + bRect.height / 2;

  const orb = document.createElement('div');
  orb.className = 'flying-orb';
  orb.style.left = `${startX}px`;
  orb.style.top = `${startY}px`;
  document.body.appendChild(orb);

  const duration = 560;
  const t0 = performance.now();
  const arcLift = Math.min(180, Math.abs(startX - endX) * 0.35 + 80);

  const step = (now) => {
    const t = Math.min(1, (now - t0) / duration);
    const ease = 1 - Math.pow(1 - t, 3);
    const x = startX + (endX - startX) * ease;
    const y = startY + (endY - startY) * ease - Math.sin(t * Math.PI) * arcLift;
    orb.style.left = `${x}px`;
    orb.style.top = `${y}px`;
    orb.style.transform = `scale(${(1 - t * 0.45).toFixed(2)})`;
    orb.style.opacity = String(1 - t * 0.2);

    if (t < 1) {
      requestAnimationFrame(step);
    } else {
      orb.remove();
      const badge = document.getElementById('cartBadge');
      if (badge) {
        badge.classList.add('pop');
        setTimeout(() => badge.classList.remove('pop'), 240);
      }
    }
  };
  requestAnimationFrame(step);
}

function addToCart(item, sourceEl = null) {
  const existing = state.cart.find((c) => c.id === item.id);
  if (existing) existing.qty += 1;
  else state.cart.push({ ...item, qty: 1 });
  saveCart();
  renderCart();
  if (sourceEl) flyOrbToBag(sourceEl);
  showToast(`Added ${item.name} (₹${item.price}) to your bag`);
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
  const badge = document.getElementById('cartBadge');
  const list = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');

  const count = state.cart.reduce((s, c) => s + c.qty, 0);
  const total = state.cart.reduce((s, c) => s + c.qty * c.price, 0);

  badge.textContent = String(count);
  totalEl.textContent = `₹${total}`;

  if (!state.cart.length) {
    list.innerHTML = `<p style="color:var(--ink-muted);text-align:center;margin-top:46px;font-size:14px;">Your order bag is empty.<br />Add crispy Ghee Masala Dosa, Morning Combo, or Filter Coffee from the Royal Menu.</p>`;
    return;
  }

  list.innerHTML = state.cart.map((c) => `
    <div class="cart-row">
      <div>
        <div style="font-weight:800;font-size:14px;color:var(--ink);">${c.name}</div>
        <div style="font-size:12px;color:var(--gold-text);font-weight:700;">₹${c.price} × ${c.qty} = ₹${c.price * c.qty}</div>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" data-qty-id="${c.id}" data-qty-delta="-1" aria-label="Decrease">−</button>
        <span style="min-width:18px;text-align:center;font-weight:800;">${c.qty}</span>
        <button class="qty-btn" data-qty-id="${c.id}" data-qty-delta="1" aria-label="Increase">+</button>
      </div>
    </div>
  `).join('');
}

function openCartDrawer() {
  document.getElementById('drawerBackdrop').classList.add('open');
  document.getElementById('cartDrawer').classList.add('open');
}

function closeCartDrawer() {
  document.getElementById('drawerBackdrop').classList.remove('open');
  document.getElementById('cartDrawer').classList.remove('open');
}

// ==================== BOOKING, SEATING ZONES & CONTACT FORMS ====================
function initForms() {
  // Render interactive seating zone pills
  const picker = document.getElementById('zonePicker');
  if (picker) {
    picker.innerHTML = SEATING_ZONES.map((z) => `
      <button type="button" class="zone-btn ${z.id === state.selectedZone ? 'active' : ''}" data-zone="${z.id}">
        <strong>${z.label}</strong>
        <span>${z.sub}</span>
      </button>
    `).join('');

    picker.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-zone]');
      if (!btn) return;
      state.selectedZone = btn.dataset.zone;
      picker.querySelectorAll('.zone-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.zone === state.selectedZone);
      });
    });
  }

  // Default booking date to today
  const dateInput = document.getElementById('bkDate');
  if (dateInput && !dateInput.value) {
    dateInput.value = new Date().toISOString().split('T')[0];
  }

  // Table booking form
  const bkForm = document.getElementById('bookingForm');
  const bkSuccess = document.getElementById('bookingSuccess');
  bkForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('bkName').value.trim();
    const phone = document.getElementById('bkPhone').value.trim();
    const date = document.getElementById('bkDate').value;
    const time = document.getElementById('bkTime').value;
    const guests = document.getElementById('bkGuests').value;
    const notes = document.getElementById('bkNotes').value.trim();
    const zoneObj = SEATING_ZONES.find((z) => z.id === state.selectedZone) || SEATING_ZONES[0];
    const refCode = `TBL-${Math.floor(1000 + Math.random() * 9000)}`;

    bkSuccess.hidden = false;
    bkSuccess.innerHTML = `
      <div style="font-weight:800;margin-bottom:6px;font-size:15px;">
        <strong>Digital Table Pass Confirmed (${refCode})</strong> · ಜೈ ಶ್ರೀ ರಾಮ್!
      </div>
      We look forward to welcoming <strong>${name}</strong> (${guests}) in our <strong>${zoneObj.label}</strong> on <strong>${date}</strong> at <strong>${time}</strong>.<br />
      ${notes ? `Special request noted: <em>${notes}</em><br />` : ''}
      Location: ${CAFE.addressLine1}, ${CAFE.addressLine2}. Contact: ${phone}.
    `;
    showToast(`Table reserved (${refCode}) at Shree Ram Cafe!`);
    bkForm.reset();
    if (dateInput) dateInput.value = new Date().toISOString().split('T')[0];
  });

  // Contact message form
  const ctForm = document.getElementById('contactForm');
  const ctSuccess = document.getElementById('contactSuccess');
  ctForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('ctName').value.trim();
    ctSuccess.hidden = false;
    ctSuccess.innerHTML = `
      <strong>Thank you, ${name}!</strong> Your message has been received by the Shree Ram Cafe concierge in Vijayanagar. We respond swiftly during cafe hours (6:30 AM – 10:30 PM).
    `;
    showToast('Message sent to Shree Ram Cafe!');
    ctForm.reset();
  });

  // Newsletter form
  const nlForm = document.getElementById('newsletterForm');
  nlForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Welcome to Shree Ram Cafe festive & combo updates!');
    nlForm.reset();
  });
}

// ==================== TOAST ====================
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

// ==================== BOOTSTRAP ====================
function init() {
  updateLiveStatus();
  renderComboExplorer();
  renderMustTry();
  renderWatchReels();
  renderDailyRituals();
  init3DPrivilegePass();
  initMenuInteractions();
  renderCart();
  initForms();

  // Global navigation clicks
  document.addEventListener('click', (e) => {
    const navTrigger = e.target.closest('[data-nav]');
    if (navTrigger) {
      e.preventDefault();
      navigateTo(navTrigger.dataset.nav);
    }
  });

  // Mobile drawer toggle
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  mobileBtn.addEventListener('click', () => {
    const open = mobileDrawer.classList.toggle('open');
    mobileBtn.setAttribute('aria-expanded', String(open));
  });

  // Cart drawer & Dine-In / Self-Pickup mode toggle
  document.getElementById('cartTrigger').addEventListener('click', openCartDrawer);
  document.getElementById('closeCartBtn').addEventListener('click', closeCartDrawer);
  document.getElementById('drawerBackdrop').addEventListener('click', closeCartDrawer);

  document.querySelectorAll('[data-order-type]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.orderType = btn.dataset.orderType;
      document.querySelectorAll('[data-order-type]').forEach((b) => {
        b.classList.toggle('active', b.dataset.orderType === state.orderType);
      });
    });
  });

  document.getElementById('cartItems').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-qty-id]');
    if (!btn) return;
    updateCartQty(btn.dataset.qtyId, Number(btn.dataset.qtyDelta));
  });

  document.getElementById('placeOrderBtn').addEventListener('click', () => {
    if (!state.cart.length) {
      showToast('Add a dish first to place your cafe order.');
      return;
    }
    const token = `SRC-${Math.floor(1000 + Math.random() * 9000)}`;
    const total = state.cart.reduce((s, c) => s + c.qty * c.price, 0);
    state.cart = [];
    saveCart();
    renderCart();
    closeCartDrawer();
    showToast(`${state.orderType} Order ${token} confirmed (₹${total}) · ಜೈ ಶ್ರೀ ರಾಮ್!`);
  });

  // Reel modal close
  document.getElementById('closeReelBtn').addEventListener('click', closeReelModal);
  document.getElementById('reelModal').addEventListener('click', (e) => {
    if (e.target.id === 'reelModal') closeReelModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeReelModal();
      closeCartDrawer();
    }
  });

  // Hash routing
  const initialHash = window.location.hash.replace('#', '').toLowerCase();
  navigateTo(initialHash || 'home', { updateHash: false });
  window.addEventListener('hashchange', () => {
    const h = window.location.hash.replace('#', '').toLowerCase();
    navigateTo(h || 'home', { updateHash: false });
  });

  // Scroll dosa sync
  window.addEventListener('scroll', scheduleDosaUpdate, { passive: true });
  window.addEventListener('resize', scheduleDosaUpdate);
  window.addEventListener('load', () => {
    initSmoothScroll();
    initWebGLGoldMotes();
    initCursorAndMagnetics();
    initPreloader();
    updateFloatingDosa();
  });
}

init();
