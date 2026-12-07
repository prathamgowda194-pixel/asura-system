/**
 * ============================================================================
 * KAFA ROASTERY — EXACT 0000.MP4 5-ACT SCROLL & GLASS PHYSICS ENGINE
 * ============================================================================
 * - Act 1: 90-Frame Opus 5.5 Dual-Tier WebP Scrubber + Live 00:27 / 36.0g Pull HUD
 * - Act 2: Smooth 25°C -> 228°C Background Color Curve + Live SVG Path + CRACK Burst
 * - Act 3: 6-Drink Behind-Cup Typography Depth Sandwich (Vertical Cup Drop-In)
 * - Act 4: Live Spring-Interpolated Layered Glass Configurator Canvas
 * - Act 5: Looping Roastery Cooling Tray Canvas + Order Beans Drawer
 * - Drop-in Google Flow MP4 hooks via window.KAFA_FLOW_CLIPS
 */

const ROAST_STOPS = [
  { p: 0.00, temp: 25,  rgb: [199, 210, 197], darkInk: true,  stage: 'Green roast',     time: '00:00 — Green raw seed',       note: 'Botanical moisture evaporates as the dense mountain seed begins to warm.' },
  { p: 0.28, temp: 90,  rgb: [182, 193, 180], darkInk: true,  stage: 'Green roast',     time: '03:15 — Drying phase',         note: 'Chlorophyll softens into warm hay and toasted grain aromatics.' },
  { p: 0.42, temp: 199, rgb: [126, 132, 121], darkInk: false, stage: 'Light roast',     time: '08:10 — Maillard caramel',     note: 'Sugars caramelise rapidly; bright stone-fruit and florals lock in.' },
  { p: 0.52, temp: 204, rgb: [89, 90, 80],    darkInk: false, stage: 'City roast',      time: '09:40 — First crack at 204°C', note: 'Steam pressure fractures the bean center seam with an audible pop.' },
  { p: 0.64, temp: 222, rgb: [40, 36, 32],    darkInk: false, stage: 'Full city roast', time: '10:55 — Peak crack expansion', note: 'Silverskin chaff bursts away as dark cocoa sweetness locks in.' },
  { p: 1.00, temp: 228, rgb: [28, 24, 18],    darkInk: false, stage: 'Espresso roast',  time: '11:20 — Espresso drop at 228°C', note: 'Dark chocolate, roasted hazelnut, and a thick amber crema finish.' }
];

const MENU_DRINKS = [
  {
    key: 'espresso',
    name: 'Espresso',
    img: 'assets/cups/espresso.webp',
    rgb: [36, 27, 25],
    darkInk: false,
    recipe: '18 g in, 36 g out, 27 seconds. The one everything else is built on.'
  },
  {
    key: 'macchiato',
    name: 'Macchiato',
    img: 'assets/cups/macchiato.webp',
    rgb: [157, 97, 80],
    darkInk: false,
    recipe: 'An espresso, marked with a spoon of foam.'
  },
  {
    key: 'cortado',
    name: 'Cortado',
    img: 'assets/cups/cortado.webp',
    rgb: [200, 155, 129],
    darkInk: false,
    recipe: 'Equal parts espresso and warm milk. Small, strong, round.'
  },
  {
    key: 'flatwhite',
    name: 'Flat white',
    img: 'assets/cups/flatwhite.webp',
    rgb: [213, 189, 176],
    darkInk: false,
    recipe: 'A double shot under a thin layer of sweet microfoam.'
  },
  {
    key: 'cappuccino',
    name: 'Cappuccino',
    img: 'assets/cups/cappuccino.webp',
    rgb: [235, 226, 220],
    darkInk: true,
    recipe: 'A third espresso, a third milk, a third foam. Cocoa on top.'
  },
  {
    key: 'latte',
    name: 'Latte',
    img: 'assets/cups/latte.webp',
    rgb: [244, 243, 241],
    darkInk: true,
    recipe: 'A long, soft pour of milk over a single shot.'
  }
];

const GLASS_PRESETS = {
  espresso:  { name: 'Espresso',   esp: 0.24, milk: 0.00, foam: 0.05, lines: ['Espresso · 36 ml', 'Crema · 6 ml', 'Steamed milk · 0 ml'] },
  macchiato: { name: 'Macchiato',  esp: 0.25, milk: 0.04, foam: 0.14, lines: ['Espresso · 36 ml', 'Steamed milk · 10 ml', 'Microfoam mark · 20 ml'] },
  cortado:   { name: 'Cortado',    esp: 0.30, milk: 0.28, foam: 0.07, lines: ['Espresso · 45 ml', 'Warm milk · 45 ml', 'Thin foam · 10 ml'] },
  flatwhite: { name: 'Flat white', esp: 0.28, milk: 0.44, foam: 0.10, lines: ['Double ristretto · 40 ml', 'Velvet milk · 110 ml', 'Microfoam · 15 ml'] },
  latte:     { name: 'Latte',      esp: 0.22, milk: 0.56, foam: 0.14, lines: ['Espresso · 36 ml', 'Steamed milk · 180 ml', 'Silky foam · 22 ml'] }
};

const BEANS_CATALOG = [
  { id: 'kafa-house', name: 'KAFA House Espresso (228°C)', notes: 'Dark cacao, toasted almond, syrupy crema', weight: '250g', price: 24, qty: 1 },
  { id: 'kafa-city',  name: 'Ethiopia Yirgacheffe City (204°C)', notes: 'Bergamot tea, peach blossom, honey', weight: '250g', price: 26, qty: 0 },
  { id: 'kafa-light', name: 'Coorg Washed Light Lot (199°C)', notes: 'Blood orange zest, caramel, bright clean cup', weight: '250g', price: 25, qty: 0 }
];

function lerp(a, b, t) { return a + (b - a) * t; }
function clamp01(v) { return Math.max(0, Math.min(1, v)); }

function lerpRGB(stops, p) {
  const cp = clamp01(p);
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i], b = stops[i + 1];
    if (cp >= a.p && cp <= b.p) {
      const t = (cp - a.p) / Math.max(0.0001, b.p - a.p);
      return [
        Math.round(lerp(a.rgb[0], b.rgb[0], t)),
        Math.round(lerp(a.rgb[1], b.rgb[1], t)),
        Math.round(lerp(a.rgb[2], b.rgb[2], t))
      ];
    }
  }
  return stops[stops.length - 1].rgb;
}

function showToast(msg) {
  const el = document.getElementById('kafaToast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('is-visible');
  clearTimeout(window.__kafaToastT);
  window.__kafaToastT = setTimeout(() => el.classList.remove('is-visible'), 2500);
}

/* ============================================================================
   ADAPTIVE HEADER INK CONTROLLER
   ============================================================================ */
let navDarkInk = false;
function setNavDarkInk(isDark) {
  if (navDarkInk === isDark) return;
  navDarkInk = isDark;
  const nav = document.getElementById('kafaNav');
  if (nav) nav.classList.toggle('is-dark-ink', isDark);
}

/* Shared hardware-accelerated 32x18 ambient backlight buffer for portrait mobile cinema */
const __kafaGlowCanvas = document.createElement('canvas');
__kafaGlowCanvas.width = 32;
__kafaGlowCanvas.height = 18;
const __kafaGlowCtx = __kafaGlowCanvas.getContext('2d', { alpha: false });

function drawAdaptiveCinemaFrame(ctx, img, cssW, cssH, opts = {}) {
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  if (!iw || !ih) return;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  const viewAR = cssW / cssH;
  if (viewAR >= 1.05) {
    const sc = Math.max(cssW / iw, cssH / ih);
    const dw = iw * sc;
    const dh = ih * sc;
    ctx.drawImage(img, (cssW - dw) * 0.5, (cssH - dh) * 0.5, dw, dh);
    return;
  }

  // Portrait Mobile: Zero-Zoom Supersampled Cinema Viewport (81% of entire 16:9 shot visible!)
  const bgHex = opts.bgHex || '#100D0C';
  const centerRatio = opts.centerRatio || 0.43;
  const zoomMax = opts.zoomMax || 1.24;

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, cssW, cssH);

  if (__kafaGlowCtx) {
    __kafaGlowCtx.drawImage(img, 0, 0, 32, 18);
    ctx.save();
    ctx.globalAlpha = 0.28;
    const bgSc = Math.max(cssW / 32, cssH / 18);
    const bw = 32 * bgSc;
    const bh = 18 * bgSc;
    ctx.drawImage(__kafaGlowCanvas, (cssW - bw) * 0.5, (cssH - bh) * 0.5, bw, bh);
    ctx.restore();
  }

  const veil = ctx.createLinearGradient(0, 0, 0, cssH);
  veil.addColorStop(0, 'rgba(16, 13, 12, 0.88)');
  veil.addColorStop(0.24, 'rgba(16, 13, 12, 0.36)');
  veil.addColorStop(0.66, 'rgba(16, 13, 12, 0.42)');
  veil.addColorStop(1, 'rgba(16, 13, 12, 0.96)');
  ctx.fillStyle = veil;
  ctx.fillRect(0, 0, cssW, cssH);

  const sc = Math.min((cssW * zoomMax) / iw, (cssH * 0.50) / ih);
  const dw = iw * sc;
  const dh = ih * sc;
  const dx = (cssW - dw) * 0.5;
  const dy = Math.round(cssH * centerRatio - dh * 0.5);

  ctx.drawImage(img, dx, dy, dw, dh);

  // Smooth multi-stop cinema dissolve top & bottom (zero hard horizontal box seams)
  const topH = Math.min(72, Math.round(dh * 0.24));
  const topFade = ctx.createLinearGradient(0, dy - 2, 0, dy + topH);
  topFade.addColorStop(0.0, 'rgba(16, 13, 12, 1)');
  topFade.addColorStop(0.28, 'rgba(16, 13, 12, 0.72)');
  topFade.addColorStop(0.62, 'rgba(16, 13, 12, 0.24)');
  topFade.addColorStop(1.0, 'rgba(16, 13, 12, 0)');
  ctx.fillStyle = topFade;
  ctx.fillRect(0, dy - 2, cssW, topH + 3);

  const botH = Math.min(84, Math.round(dh * 0.28));
  const botFade = ctx.createLinearGradient(0, dy + dh - botH, 0, dy + dh + 2);
  botFade.addColorStop(0.0, 'rgba(16, 13, 12, 0)');
  botFade.addColorStop(0.38, 'rgba(16, 13, 12, 0.28)');
  botFade.addColorStop(0.74, 'rgba(16, 13, 12, 0.78)');
  botFade.addColorStop(1.0, 'rgba(16, 13, 12, 1)');
  ctx.fillStyle = botFade;
  ctx.fillRect(0, dy + dh - botH, cssW, botH + 3);
}

/* ============================================================================
   ACT 1 — 120-FRAME OPUS 5.5 FULL-HD WEBP SCRUBBER + LIVE EXTRACTION HUD
   ============================================================================ */
function initAct1Journey() {
  const track = document.querySelector('.kafa-act1-track');
  const canvas = document.getElementById('act1Canvas');
  const wordEl = document.getElementById('act1StageWord');
  const pullHud = document.getElementById('pullHud');
  const pullTimer = document.getElementById('pullTimer');
  const pullGrams = document.getElementById('pullGrams');
  const lockup = document.getElementById('kafaLockup');
  const sageWave = document.getElementById('sageWave');

  if (!track || !canvas) return { onReady: Promise.resolve() };
  const ctx = canvas.getContext('2d', { alpha: false });
  const total = 120;
  const lowCache = new Array(total);
  const highCache = new Array(total);
  const lowLoading = new Set();
  const highLoading = new Set();

  let resolveReady;
  const onReady = new Promise((r) => { resolveReady = r; });
  let readyDone = false;
  let cssW = 0, cssH = 0, targetFrame = 0, currentFrame = 0, lastKey = '';
  let lastWordKey = '';

  const pad3 = (i) => String(i + 1).padStart(3, '0');
  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    cssW = Math.max(320, Math.round(rect.width));
    cssH = Math.max(320, Math.round(rect.height));
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    lastKey = '';
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  function loadFrame(idx, tier) {
    if (idx < 0 || idx >= total) return;
    const cache = tier === 'high' ? highCache : lowCache;
    const set = tier === 'high' ? highLoading : lowLoading;
    if (cache[idx] || set.has(idx)) return;
    set.add(idx);
    const img = new Image();
    img.decoding = 'async';
    img.src = `assets/cinema/journey/${tier}/${pad3(idx)}.webp`;
    const done = () => {
      if (img.naturalWidth > 0) {
        cache[idx] = img;
        if (idx === 0 && tier === 'high' && !readyDone) { readyDone = true; resolveReady(); }
        if (tier === 'high' || Math.abs(idx - Math.round(currentFrame)) <= 2) lastKey = '';
      }
      set.delete(idx);
    };
    img.onload = () => (img.decode ? img.decode().then(done).catch(done) : done());
    img.onerror = () => set.delete(idx);
  }

  for (let i = 0; i < 16; i++) { loadFrame(i, 'low'); loadFrame(i, 'high'); }

  // Center-outward spiral preloader: current exact frame loads FIRST in milliseconds!
  function warm(center) {
    loadFrame(center, 'low');
    loadFrame(center, 'high');
    for (let d = 1; d <= 16; d++) {
      if (center + d < total) { loadFrame(center + d, 'low'); loadFrame(center + d, 'high'); }
      if (center - d >= 0 && d <= 6) { loadFrame(center - d, 'low'); loadFrame(center - d, 'high'); }
    }
  }

  function resolveBestFrame(idx) {
    if (highCache[idx]) return { img: highCache[idx], key: `h${idx}` };
    if (lowCache[idx]) return { img: lowCache[idx], key: `l${idx}` };
    for (let d = 1; d < 18; d++) {
      if (idx - d >= 0 && highCache[idx - d]) return { img: highCache[idx - d], key: `h${idx - d}` };
      if (idx + d < total && highCache[idx + d]) return { img: highCache[idx + d], key: `h${idx + d}` };
      if (idx - d >= 0 && lowCache[idx - d]) return { img: lowCache[idx - d], key: `l${idx - d}` };
      if (idx + d < total && lowCache[idx + d]) return { img: lowCache[idx + d], key: `l${idx + d}` };
    }
    const fb = highCache[0] || lowCache[0];
    return fb ? { img: fb, key: 'fb' } : null;
  }

  function updateStageCopy(p) {
    // Beat-locked to exact 120-frame Google Flow timeline (C1 cut at p=0.250, C2 at 0.367, C3 at 0.567, C4 at 0.783)
    let key = 'intro', html = 'Scroll to brew<br />your espresso.';
    if (p >= 0.08 && p < 0.24) { key = 'picked'; html = 'Picked.'; }
    else if (p >= 0.24 && p < 0.37) { key = 'roasted'; html = 'Roasted.'; }
    else if (p >= 0.37 && p < 0.56) { key = 'ground'; html = 'Ground.'; }
    else if (p >= 0.56 && p < 0.78) { key = 'pulled'; html = 'Pulled.'; }
    else if (p >= 0.78 && p < 0.89) { key = 'poured'; html = 'Poured.'; }
    else if (p >= 0.89) { key = 'done'; html = ''; }

    if (key !== lastWordKey && wordEl) {
      lastWordKey = key;
      wordEl.innerHTML = html;
      wordEl.style.opacity = html ? '1' : '0';
    }

    // Live Extraction Timer 00:00 -> 00:27 & 0.0 g -> 36.0 g synced exactly to Clip 3 bottomless portafilter
    const inPull = p >= 0.56 && p <= 0.78;
    if (pullHud) pullHud.classList.toggle('is-visible', inPull);
    if (inPull) {
      const t = clamp01((p - 0.56) / 0.22);
      const sec = Math.round(t * 27);
      const grams = (t * 36.0).toFixed(1);
      if (pullTimer) pullTimer.textContent = `00:${String(sec).padStart(2, '0')}`;
      if (pullGrams) pullGrams.textContent = `${grams} g`;
    }

    // Bold white KAFA lockup over finished rosetta pour (0.88..0.98)
    if (lockup) lockup.classList.toggle('is-visible', p >= 0.88);

    // Rising curved botanical sage wave (#C7D2C5) matching Act 2 Frame 0 seamlessly
    if (sageWave) {
      const wt = clamp01((p - 0.91) / 0.09);
      sageWave.style.transform = `translateY(${(105 - wt * 105).toFixed(1)}%)`;
    }

    if (p < 0.96) setNavDarkInk(false);
  }

  function applyProgress(p) {
    const cp = clamp01(p);
    targetFrame = cp * (total - 1);
    warm(Math.round(targetFrame));
    updateStageCopy(cp);
  }

  if (window.gsap && window.ScrollTrigger) {
    window.ScrollTrigger.create({
      trigger: track, start: 'top top', end: 'bottom bottom', scrub: true,
      onUpdate: (self) => applyProgress(self.progress)
    });
  } else {
    window.addEventListener('scroll', () => {
      const r = track.getBoundingClientRect();
      applyProgress(-r.top / Math.max(1, track.offsetHeight - window.innerHeight));
    }, { passive: true });
  }

  function loop() {
    requestAnimationFrame(loop);
    if (document.hidden) return;
    currentFrame += (targetFrame - currentFrame) * 0.16;
    const idx = Math.max(0, Math.min(total - 1, Math.floor(currentFrame + 0.0001)));
    warm(idx);
    const best = resolveBestFrame(idx);
    if (best && best.key !== lastKey) {
      drawAdaptiveCinemaFrame(ctx, best.img, cssW, cssH, { bgHex: '#100D0C', centerRatio: 0.44, zoomMax: 1.36 });
      lastKey = best.key;
    }
  }
  loop();
  setTimeout(() => { if (!readyDone) { readyDone = true; resolveReady(); } }, 1500);
  return { onReady };
}

/* ============================================================================
   ACT 2 — 25°C -> 228°C GOOGLE FLOW 60-FRAME ROAST & CRACK CINEMA CANVAS
   ============================================================================ */
function initAct2RoastCurve() {
  const track = document.getElementById('roast');
  const sticky = document.getElementById('act2Sticky');
  const canvas = document.getElementById('act2Canvas');
  const tempEl = document.getElementById('roastTempVal');
  const subTimeEl = document.getElementById('roastSubTime');
  const stageEl = document.getElementById('roastStageName');
  const noteEl = document.getElementById('roastStageNote');
  const crackEl = document.getElementById('crackWord');
  const curvePath = document.getElementById('roastCurvePath');

  if (!track || !sticky || !canvas) return;

  const ctx = canvas.getContext('2d', { alpha: false });
  const total = 60;
  const lowCache = new Array(total);
  const highCache = new Array(total);
  const lowLoading = new Set();
  const highLoading = new Set();

  let bgLut = null;
  fetch('assets/cinema/roast/bg_lut.json')
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => { if (d && Array.isArray(d.bg)) bgLut = d.bg; })
    .catch(() => {});

  let cssW = 0, cssH = 0, targetFrame = 0, currentFrame = 0, lastKey = '';
  let inView = false;

  const pad3 = (i) => String(i + 1).padStart(3, '0');
  function resize() {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    cssW = Math.max(320, Math.round(r.width));
    cssH = Math.max(320, Math.round(r.height));
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    lastKey = '';
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  function loadFrame(idx, tier) {
    if (idx < 0 || idx >= total) return;
    const cache = tier === 'high' ? highCache : lowCache;
    const set = tier === 'high' ? highLoading : lowLoading;
    if (cache[idx] || set.has(idx)) return;
    set.add(idx);
    const img = new Image();
    img.decoding = 'async';
    img.src = `assets/cinema/roast/${tier}/${pad3(idx)}.webp`;
    const done = () => {
      if (img.naturalWidth > 0) {
        cache[idx] = img;
        if (tier === 'high' || Math.abs(idx - Math.round(currentFrame)) <= 2) lastKey = '';
      }
      set.delete(idx);
    };
    img.onload = () => (img.decode ? img.decode().then(done).catch(done) : done());
    img.onerror = () => set.delete(idx);
  }

  for (let i = 0; i < 14; i++) { loadFrame(i, 'low'); loadFrame(i, 'high'); }

  function warm(center) {
    loadFrame(center, 'low');
    loadFrame(center, 'high');
    for (let d = 1; d <= 14; d++) {
      if (center + d < total) { loadFrame(center + d, 'low'); loadFrame(center + d, 'high'); }
      if (center - d >= 0 && d <= 6) { loadFrame(center - d, 'low'); loadFrame(center - d, 'high'); }
    }
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((es) => {
      inView = es[0] ? es[0].isIntersecting : false;
      if (inView) warm(Math.round(targetFrame));
    }, { rootMargin: '650px 0px' }).observe(track);
  }

  let pathLen = 1800;
  if (curvePath && curvePath.getTotalLength) {
    pathLen = curvePath.getTotalLength();
    curvePath.style.strokeDasharray = String(pathLen);
    curvePath.style.strokeDashoffset = String(pathLen);
  }

  function sampleBgRgb(cp) {
    if (bgLut && bgLut.length) {
      const f = cp * (bgLut.length - 1);
      const i0 = Math.floor(f);
      const i1 = Math.min(bgLut.length - 1, i0 + 1);
      const t = f - i0;
      return [
        Math.round(lerp(bgLut[i0][0], bgLut[i1][0], t)),
        Math.round(lerp(bgLut[i0][1], bgLut[i1][1], t)),
        Math.round(lerp(bgLut[i0][2], bgLut[i1][2], t))
      ];
    }
    return lerpRGB(ROAST_STOPS, cp);
  }

  let activeRgb = [199, 210, 197];

  function applyRoast(p) {
    const cp = clamp01(p);
    targetFrame = cp * (total - 1);
    inView = true;
    warm(Math.round(targetFrame));

    activeRgb = sampleBgRgb(cp);
    sticky.style.backgroundColor = `rgb(${activeRgb[0]}, ${activeRgb[1]}, ${activeRgb[2]})`;

    const luma = 0.299 * activeRgb[0] + 0.587 * activeRgb[1] + 0.114 * activeRgb[2];
    const isLightBg = luma >= 145;
    sticky.style.color = isLightBg ? '#181715' : '#F7F5F2';
    setNavDarkInk(isLightBg);

    let temp = 25;
    let activeStop = ROAST_STOPS[0];
    for (let i = 0; i < ROAST_STOPS.length - 1; i++) {
      const a = ROAST_STOPS[i], b = ROAST_STOPS[i + 1];
      if (cp >= a.p && cp <= b.p) {
        const t = (cp - a.p) / Math.max(0.0001, b.p - a.p);
        temp = Math.round(lerp(a.temp, b.temp, t));
        activeStop = t < 0.55 ? a : b;
        break;
      }
    }
    if (tempEl) tempEl.textContent = `${temp}°C`;
    if (subTimeEl) subTimeEl.textContent = activeStop.time;
    if (stageEl) stageEl.textContent = activeStop.stage;
    if (noteEl) noteEl.textContent = activeStop.note;

    if (curvePath) {
      curvePath.style.strokeDashoffset = String(Math.round(pathLen * (1 - cp)));
    }

    // Exact sync to Clip 5 First Crack & flying chaff burst (frames 28..43 => p = 0.47..0.73, peak at p = 0.60)
    const crackPeak = Math.max(0, 1 - Math.abs(cp - 0.60) / 0.14);
    const shakeX = crackPeak > 0.12 ? Math.sin(cp * 440) * crackPeak * 4 : 0;
    canvas.style.transform = `translate3d(${shakeX.toFixed(1)}px, 0, 0)`;

    if (crackEl) {
      crackEl.style.opacity = (crackPeak * 0.90).toFixed(3);
      crackEl.style.transform = `scale(${(0.86 + crackPeak * 0.18).toFixed(3)})`;
    }
  }

  function drawFrame(idx) {
    const img = highCache[idx] || lowCache[idx] || highCache[0] || lowCache[0];
    const key = highCache[idx] ? `h${idx}` : lowCache[idx] ? `l${idx}` : 'fb';
    if (!img || key === lastKey) return;
    const iw = img.naturalWidth, ih = img.naturalHeight;
    if (!iw || !ih) return;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const rgb = bgLut && bgLut[idx] ? bgLut[idx] : activeRgb;
    ctx.fillStyle = `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
    ctx.fillRect(0, 0, cssW, cssH);

    // Landscape: crisp full-HD cover; Portrait/Mobile: zero-crop supersampled full bean & flying chaff
    const isPortrait = cssW / cssH < 1.15;
    const sc = isPortrait
      ? Math.min((cssW * 1.06) / iw, (cssH * 0.80) / ih)
      : Math.max(cssW / iw, cssH / ih);
    const dw = iw * sc, dh = ih * sc;
    ctx.drawImage(img, (cssW - dw) * 0.5, (cssH - dh) * 0.5, dw, dh);
    lastKey = key;
  }

  function loop() {
    requestAnimationFrame(loop);
    if (!inView || document.hidden) return;
    currentFrame += (targetFrame - currentFrame) * 0.16;
    const idx = Math.max(0, Math.min(total - 1, Math.floor(currentFrame + 0.0001)));
    warm(idx);
    drawFrame(idx);
  }
  loop();

  applyRoast(0);
  if (window.gsap && window.ScrollTrigger) {
    window.ScrollTrigger.create({
      trigger: track, start: 'top top', end: 'bottom bottom', scrub: true,
      onUpdate: (self) => applyRoast(self.progress)
    });
  }
}

/* ============================================================================
   ACT 3 — 6-DRINK DEPTH-LAYERED BEHIND-CUP TYPOGRAPHY CASCADE
   ============================================================================ */
function initAct3DrinkMenu() {
  const track = document.getElementById('menu');
  const sticky = document.getElementById('act3Sticky');
  const wordLayer = document.getElementById('drinkWordLayer');
  const cupLayer = document.getElementById('drinkCupLayer');
  const recipeEl = document.getElementById('drinkRecipeText');
  const idxEl = document.getElementById('drinkIndexVal');
  const irisRing = document.getElementById('irisRing');

  if (!track || !sticky || !wordLayer || !cupLayer) return;

  wordLayer.innerHTML = MENU_DRINKS.map((d, i) => `
    <h2 class="kafa-drink-word" data-dw="${i}">${d.name}</h2>
  `).join('');

  cupLayer.innerHTML = MENU_DRINKS.map((d, i) => `
    <img class="kafa-drink-cup" data-dc="${i}" src="${d.img}" alt="${d.name}" loading="lazy" />
  `).join('');

  const words = Array.from(wordLayer.querySelectorAll('.kafa-drink-word'));
  const cups = Array.from(cupLayer.querySelectorAll('.kafa-drink-cup'));
  const n = MENU_DRINKS.length;
  const bgStops = MENU_DRINKS.map((d, i) => ({ p: i / (n - 1), rgb: d.rgb }));

  function applyMenu(p) {
    const cp = clamp01(p);
    const rgb = lerpRGB(bgStops, cp);
    sticky.style.backgroundColor = `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;

    const floatIdx = cp * (n - 1);
    const activeIdx = Math.round(floatIdx);
    const activeDrink = MENU_DRINKS[activeIdx];
    const isLight = activeDrink.darkInk;
    sticky.style.color = isLight ? '#181614' : '#FFFFFF';
    setNavDarkInk(isLight);

    if (recipeEl) recipeEl.textContent = activeDrink.recipe;
    if (idxEl) idxEl.textContent = `${String(activeIdx + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;

    // Expanding radial iris ring on entry (cp 0..0.12)
    if (irisRing) {
      const ir = clamp01(1 - cp / 0.14);
      irisRing.style.opacity = (ir * 0.7).toFixed(3);
      irisRing.style.transform = `scale(${(0.75 + (1 - ir) * 0.7).toFixed(3)})`;
    }

    // Exact 0000.mp4 vertical drop-in choreography: next cup enters from top, exits below while word crossfades behind!
    for (let i = 0; i < n; i++) {
      const delta = floatIdx - i; // 0 = active center, -1 = incoming above, +1 = outgoing below
      const abs = Math.abs(delta);
      const vis = Math.max(0, 1 - abs * 1.15);

      // Typography glides gently vertically behind cup
      words[i].style.opacity = Math.max(0, 1 - abs * 1.45).toFixed(3);
      words[i].style.transform = `translate3d(0, ${(delta * -52).toFixed(1)}px, 0) scale(${(1 - abs * 0.06).toFixed(3)})`;

      // Floating studio cup drops down smoothly from above (-Y -> 0 -> +Y) right over middle letters
      const cupY = -delta * 380;
      const cupScale = 1.02 - abs * 0.14;
      cups[i].style.opacity = vis.toFixed(3);
      cups[i].style.transform = `translate3d(0, ${cupY.toFixed(1)}px, 0) scale(${cupScale.toFixed(3)})`;
    }
  }

  applyMenu(0);
  if (window.gsap && window.ScrollTrigger) {
    window.ScrollTrigger.create({
      trigger: track, start: 'top top', end: 'bottom bottom', scrub: true,
      onUpdate: (self) => applyMenu(self.progress)
    });
  }
}

/* ============================================================================
   ACT 4 — "HOW DO YOU LIKE YOUR COFFEE?" LIVE SPRING LAYERED GLASS CANVAS
   ============================================================================ */
function initAct4GlassBuilder() {
  const canvas = document.getElementById('kafaGlassCanvas');
  const nameEl = document.getElementById('barDrinkName');
  const ratioEl = document.getElementById('barRatioList');
  const tabs = Array.from(document.querySelectorAll('#barTabs .kafa-bar-tab'));
  const section = document.getElementById('bar');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let target = { ...GLASS_PRESETS.latte };
  let cur = { esp: target.esp, milk: target.milk, foam: target.foam };

  function selectDrink(key) {
    const preset = GLASS_PRESETS[key] || GLASS_PRESETS.latte;
    target = { ...preset };
    if (nameEl) nameEl.textContent = preset.name;
    if (ratioEl) ratioEl.innerHTML = preset.lines.map((l) => `<div>${l}</div>`).join('');
    tabs.forEach((t) => {
      const act = t.dataset.drink === key;
      t.classList.toggle('is-active', act);
      t.setAttribute('aria-selected', String(act));
    });
  }

  tabs.forEach((btn) => btn.addEventListener('click', () => selectDrink(btn.dataset.drink)));
  selectDrink('latte');

  if (window.gsap && window.ScrollTrigger && section) {
    window.ScrollTrigger.create({
      trigger: section, start: 'top 35%', end: 'bottom 35%',
      onEnter: () => setNavDarkInk(true),
      onEnterBack: () => setNavDarkInk(true)
    });
  }

  function drawGlass() {
    requestAnimationFrame(drawGlass);
    cur.esp += (target.esp - cur.esp) * 0.10;
    cur.milk += (target.milk - cur.milk) * 0.10;
    cur.foam += (target.foam - cur.foam) * 0.10;

    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Tapered tall coffee glass geometry matching ref0000_sheet_03.jpg frames 8-15
    const topY = 90, botY = 740, baseThickness = 64;
    const topW = 248, botW = 186;
    const cx = w * 0.5;
    const innerBotY = botY - baseThickness;
    const usableH = innerBotY - topY - 26;

    const xAtY = (y, inset = 0) => {
      const t = (y - topY) / (botY - topY);
      const halfW = lerp(topW * 0.5, botW * 0.5, t) - inset;
      return [cx - halfW, cx + halfW];
    };

    // Soft studio drop shadow underneath glass
    const shGrad = ctx.createRadialGradient(cx, botY + 14, 10, cx, botY + 14, 155);
    shGrad.addColorStop(0, 'rgba(20, 16, 14, 0.22)');
    shGrad.addColorStop(1, 'rgba(20, 16, 14, 0)');
    ctx.fillStyle = shGrad;
    ctx.beginPath();
    ctx.ellipse(cx, botY + 14, 145, 26, 0, 0, Math.PI * 2);
    ctx.fill();

    // Clip to inner glass cavity for liquid strata
    ctx.save();
    ctx.beginPath();
    const [itL, itR] = xAtY(topY + 12, 14);
    const [ibL, ibR] = xAtY(innerBotY, 14);
    ctx.moveTo(itL, topY + 12);
    ctx.lineTo(itR, topY + 12);
    ctx.lineTo(ibR, innerBotY);
    ctx.quadraticCurveTo(cx, innerBotY + 18, ibL, innerBotY);
    ctx.closePath();
    ctx.clip();

    // Subtle inner cool glass ambient fill
    ctx.fillStyle = 'rgba(225, 224, 220, 0.42)';
    ctx.fillRect(0, topY, w, botY - topY);

    const espH = cur.esp * usableH;
    const milkH = cur.milk * usableH;
    const foamH = cur.foam * usableH;

    const yEspTop = innerBotY - espH;
    const yMilkTop = yEspTop - milkH;
    const yFoamTop = yMilkTop - foamH;

    // 1. Rich Dark Espresso Base + Tiger Caramel Blend
    if (espH > 2) {
      const gEsp = ctx.createLinearGradient(0, yEspTop, 0, innerBotY + 18);
      gEsp.addColorStop(0, '#5a3019');
      gEsp.addColorStop(0.35, '#2b1308');
      gEsp.addColorStop(1, '#140804');
      ctx.fillStyle = gEsp;
      ctx.fillRect(0, yEspTop, w, espH + 22);
    }

    // 2. Velvety Steamed Milk Middle Layer with organic diffusion into espresso
    if (milkH > 2) {
      const gMilk = ctx.createLinearGradient(0, yMilkTop, 0, yEspTop + 28);
      gMilk.addColorStop(0, '#ece1d4');
      gMilk.addColorStop(0.62, '#d8be9f');
      gMilk.addColorStop(0.88, '#8d5734');
      gMilk.addColorStop(1, 'rgba(43, 19, 8, 0)');
      ctx.fillStyle = gMilk;
      ctx.fillRect(0, yMilkTop, w, milkH + 28);
    }

    // 3. Airy White Microfoam Cap
    if (foamH > 2) {
      const gFoam = ctx.createLinearGradient(0, yFoamTop, 0, yMilkTop + 14);
      gFoam.addColorStop(0, '#fbf8f4');
      gFoam.addColorStop(0.75, '#f2e8dc');
      gFoam.addColorStop(1, '#e4d3be');
      ctx.fillStyle = gFoam;
      ctx.fillRect(0, yFoamTop, w, foamH + 14);
    }

    // Liquid top meniscus highlight ellipse
    const topLiqY = Math.min(innerBotY, yFoamTop);
    const [mL, mR] = xAtY(topLiqY, 14);
    ctx.fillStyle = cur.milk + cur.foam > 0.06 ? 'rgba(255, 252, 248, 0.85)' : 'rgba(196, 134, 72, 0.85)';
    ctx.beginPath();
    ctx.ellipse(cx, topLiqY, Math.max(10, (mR - mL) * 0.5), 11, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    // Thick clear glass base refraction block
    const [obL, obR] = xAtY(botY, 0);
    const [mbL, mbR] = xAtY(innerBotY, 0);
    const baseGrad = ctx.createLinearGradient(obL, innerBotY, obR, botY);
    baseGrad.addColorStop(0, 'rgba(255,255,255,0.58)');
    baseGrad.addColorStop(0.3, 'rgba(205,204,200,0.28)');
    baseGrad.addColorStop(0.75, 'rgba(255,255,255,0.52)');
    baseGrad.addColorStop(1, 'rgba(170,168,164,0.34)');
    ctx.fillStyle = baseGrad;
    ctx.beginPath();
    ctx.moveTo(mbL, innerBotY);
    ctx.lineTo(mbR, innerBotY);
    ctx.lineTo(obR, botY);
    ctx.quadraticCurveTo(cx, botY + 18, obL, botY);
    ctx.closePath();
    ctx.fill();

    // Outer glass silhouette walls + crisp vertical specular studio reflections
    const [otL, otR] = xAtY(topY, 0);
    ctx.strokeStyle = 'rgba(20, 18, 16, 0.24)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(otL, topY);
    ctx.lineTo(obL, botY);
    ctx.quadraticCurveTo(cx, botY + 18, obR, botY);
    ctx.lineTo(otR, topY);
    ctx.stroke();

    // Top glass oval rim
    ctx.strokeStyle = 'rgba(20, 18, 16, 0.22)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(cx, topY, topW * 0.5, 13, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Left vertical specular studio highlight streak
    const specGrad = ctx.createLinearGradient(otL + 16, topY, otL + 44, topY);
    specGrad.addColorStop(0, 'rgba(255,255,255,0.55)');
    specGrad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = specGrad;
    ctx.beginPath();
    ctx.moveTo(otL + 16, topY + 14);
    ctx.lineTo(otL + 42, topY + 14);
    ctx.lineTo(obL + 34, botY - 8);
    ctx.lineTo(obL + 12, botY - 8);
    ctx.closePath();
    ctx.fill();

    // Right subtle specular reflection line
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(otR - 18, topY + 16);
    ctx.lineTo(obR - 14, botY - 12);
    ctx.stroke();
  }
  drawGlass();
}

/* ============================================================================
   ACT 5 — LOOPING ROASTERY COOLING TRAY CANVAS + ORDER DRAWER
   ============================================================================ */
function initAct5Roastery() {
  const section = document.getElementById('roastery');
  const canvas = document.getElementById('act5Canvas');
  if (!section || !canvas) return;

  if (window.gsap && window.ScrollTrigger) {
    window.ScrollTrigger.create({
      trigger: section, start: 'top 35%', end: 'bottom top',
      onEnter: () => setNavDarkInk(false),
      onEnterBack: () => setNavDarkInk(false)
    });
  }

  const ctx = canvas.getContext('2d', { alpha: false });
  const total = 48;
  const frames = new Array(total);
  let cssW = 0, cssH = 0, inView = false;

  function resize() {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    cssW = Math.max(320, Math.round(r.width));
    cssH = Math.max(320, Math.round(r.height));
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  for (let i = 0; i < total; i++) {
    const img = new Image();
    img.src = `assets/cinema/roastery/high/${String(i + 1).padStart(3, '0')}.webp`;
    img.onload = () => { frames[i] = img; };
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((es) => { inView = es[0] ? es[0].isIntersecting : false; }, { rootMargin: '400px 0px' }).observe(section);
  }

  // Smooth ping-pong playback (0 -> 47 -> 0) for seamless endless roastery brass-arm sweep
  let phase = 0;
  function tick() {
    requestAnimationFrame(tick);
    if (!inView || document.hidden) return;
    phase = (phase + 0.24) % ((total - 1) * 2);
    const idx = phase < total ? Math.floor(phase) : Math.max(0, (total - 1) * 2 - Math.floor(phase));
    const img = frames[idx] || frames[0];
    if (!img || !img.naturalWidth) return;
    drawAdaptiveCinemaFrame(ctx, img, cssW, cssH, { bgHex: '#14100E', centerRatio: 0.28, zoomMax: 1.36 });
  }
  tick();
}

function initOrderDrawer() {
  const backdrop = document.getElementById('kafaBackdrop');
  const drawer = document.getElementById('orderDrawer');
  const list = document.getElementById('beansList');
  const totalEl = document.getElementById('drawerTotal');

  function renderBeans() {
    if (!list) return;
    list.innerHTML = BEANS_CATALOG.map((b, idx) => `
      <div class="kafa-bag-card">
        <div>
          <div style="font-size:14px;font-weight:500;">${b.name}</div>
          <div style="font-size:12px;color:var(--ink-dark-muted);margin-top:2px;">${b.notes} · ${b.weight}</div>
          <div class="font-mono-tech" style="font-size:12.5px;margin-top:4px;">$${b.price}</div>
        </div>
        <div style="display:inline-flex;align-items:center;border:1px solid rgba(20,18,16,0.2);border-radius:9999px;">
          <button type="button" data-bdec="${idx}" style="width:28px;height:28px;border:none;background:none;cursor:pointer;">-</button>
          <span class="font-mono-tech" style="min-width:22px;text-align:center;font-size:12px;">${b.qty}</span>
          <button type="button" data-binc="${idx}" style="width:28px;height:28px;border:none;background:none;cursor:pointer;">+</button>
        </div>
      </div>
    `).join('');

    const sum = BEANS_CATALOG.reduce((s, b) => s + b.price * b.qty, 0);
    if (totalEl) totalEl.textContent = `$${sum}`;

    list.querySelectorAll('[data-bdec]').forEach((btn) => btn.addEventListener('click', () => {
      const i = Number(btn.dataset.bdec);
      BEANS_CATALOG[i].qty = Math.max(0, BEANS_CATALOG[i].qty - 1);
      renderBeans();
    }));
    list.querySelectorAll('[data-binc]').forEach((btn) => btn.addEventListener('click', () => {
      const i = Number(btn.dataset.binc);
      BEANS_CATALOG[i].qty = Math.min(10, BEANS_CATALOG[i].qty + 1);
      renderBeans();
    }));
  }

  function openDrawer() {
    renderBeans();
    if (backdrop) backdrop.classList.add('is-open');
    if (drawer) { drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false'); }
  }
  function closeDrawer() {
    if (backdrop) backdrop.classList.remove('is-open');
    if (drawer) { drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true'); }
  }

  ['navOrderBtn', 'barOrderBtn', 'finaleOrderBtn'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', openDrawer);
  });
  if (backdrop) backdrop.addEventListener('click', closeDrawer);
  const closeBtn = document.getElementById('closeDrawerBtn');
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);

  const confirmBtn = document.getElementById('confirmBeansBtn');
  if (confirmBtn) {
    confirmBtn.addEventListener('click', () => {
      const count = BEANS_CATALOG.reduce((s, b) => s + b.qty, 0);
      if (!count) { showToast('Select at least one roast bag'); return; }
      closeDrawer();
      showToast(`Reserved ${count} bag${count > 1 ? 's' : ''} for Tuesday roast dispatch`);
    });
  }

  const findBar = document.getElementById('findBarBtn');
  if (findBar) {
    findBar.addEventListener('click', () => showToast('KAFA Espresso Bar · 42 Roastery Lane · Open daily 7am – 6pm'));
  }
}

function initScrollAndPreloader(onReady) {
  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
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
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const tgt = document.querySelector(a.getAttribute('href'));
        if (tgt) { e.preventDefault(); lenis.scrollTo(tgt); }
      });
    });
  }

  const loader = document.getElementById('kafaLoader');
  const fill = document.getElementById('kafaLoaderFill');
  const pct = document.getElementById('kafaLoaderPct');
  let p = 0, ready = false;
  onReady.then(() => { ready = true; });
  const step = () => {
    p = Math.min(ready ? 100 : 88, p + (ready ? 16 : 9));
    if (fill) fill.style.transform = `scaleX(${p / 100})`;
    if (pct) pct.textContent = String(p).padStart(3, '0');
    if (p < 100) requestAnimationFrame(step);
    else setTimeout(() => loader && loader.classList.add('is-done'), 120);
  };
  requestAnimationFrame(step);
}

function boot() {
  const { onReady } = initAct1Journey();
  initScrollAndPreloader(onReady);
  initAct2RoastCurve();
  initAct3DrinkMenu();
  initAct4GlassBuilder();
  initAct5Roastery();
  initOrderDrawer();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
