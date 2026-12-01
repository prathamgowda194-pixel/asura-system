import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { initSolmereWalkthrough } from './walkthrough3d.js';
import { VILLA_CATALOG } from './world3d.js';

gsap.registerPlugin(ScrollTrigger);

/* ============================================================================
   SOLMERE // INTERACTIVE 4-VILLA SELECTION + CONTINUOUS 3D SPLINE WALKTHROUGH
   - Hover any of the 4 3D lakeside villas (or selector pills) -> glows & shows
     live architectural callout badge right above that villa
   - Click any villa -> locks 3D camera spline to that villa and initiates
     continuous hands-free 6-DOF walkthrough across all 4 rooms into Dossier!
   - Scroll wheel / touch scrubs smoothly along the exact same 6-DOF 3D spline
============================================================================ */

const STAGE_BANDS = [
  { maxP: 0.09, stage: 0, tag: '00 // TWILIGHT LAKEFRONT', kicker: 'ALPINE SANCTUARY', title: 'SOLMERE\nESTATE', stopIdx: 0 },
  { maxP: 0.22, stage: 1, tag: '00 // INFINITY TERRACE', kicker: 'EXTERIOR APPROACH', title: 'INFINITY\nTERRACE', stopIdx: 0 },
  { maxP: 0.37, stage: 2, tag: '01 // THE FRONT DOOR', kicker: 'LEVEL 01 · ENTRY PAVILION', title: 'THE FRONT\nDOOR', stopIdx: 1 },
  { maxP: 0.56, stage: 3, tag: '02 // THE GREAT ROOM', kicker: 'LEVEL 01 · HEARTH SALON', title: 'THE GREAT\nROOM', stopIdx: 2 },
  { maxP: 0.77, stage: 4, tag: '03 // KITCHEN & DINING', kicker: 'LEVEL 01 · CULINARY HALL', title: 'THE KITCHEN\n& DINING', stopIdx: 3 },
  { maxP: 1.01, stage: 5, tag: '04 // THE STUDY', kicker: 'LEVEL 02 · ALPINE LIBRARY', title: 'THE\nSTUDY', stopIdx: 4 },
];

const STAGE_TARGET_P = {
  0: 0.0,
  1: 0.15,
  2: 0.30,
  3: 0.46,
  4: 0.70,
  5: 0.86,
};

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

const lenis = new Lenis({
  lerp: 0.09,
  smoothWheel: true,
  wheelMultiplier: 0.92,
  touchMultiplier: 1.3,
});

lenis.on('scroll', ScrollTrigger.update);

const dom = {
  body: document.body,
  track: document.getElementById('walkthrough'),
  viewport: document.getElementById('walkthrough-viewport'),
  canvas: document.getElementById('solmere-3d-canvas'),
  hoverBadge: document.getElementById('villa-hover-badge'),
  vhbKicker: document.getElementById('vhb-kicker'),
  vhbName: document.getElementById('vhb-name'),
  villaPickBtns: Array.from(document.querySelectorAll('[data-pick-villa]')),
  roomTag: document.getElementById('hud-room-tag'),
  calloutKicker: document.getElementById('room-callout-kicker'),
  calloutTitle: document.getElementById('room-callout-title'),
  scrubberFill: document.getElementById('scrubber-fill'),
  stopBtns: Array.from(document.querySelectorAll('.stop-btn')),
  autoTourBtn: document.getElementById('hud-autotour-btn'),
  autoTourLabel: document.getElementById('autotour-label'),
  dossier: document.getElementById('dossier'),
  dossierEyebrow: document.getElementById('dossier-villa-eyebrow'),
  dossierTitle: document.getElementById('dossier-villa-title'),
  dossierArea: document.getElementById('dossier-villa-area'),
  dossierGuests: document.getElementById('dossier-villa-guests'),
  rmChalet: document.getElementById('rm-chalet'),
};

let activeStage = -1;
let autoTourActive = false;
let autoTourScrollY = 0;
let titleSwapTimer = 0;

function stopAutoTour() {
  if (!autoTourActive) return;
  autoTourActive = false;
  dom.autoTourBtn?.classList.remove('is-playing');
  if (dom.autoTourLabel) dom.autoTourLabel.textContent = 'AUTO-TOUR';
}

function startContinuousAutoTour(resetIfAtEnd = true) {
  const dossierTop = dom.dossier ? dom.dossier.offsetTop : 5000;
  if (resetIfAtEnd && window.scrollY >= dossierTop - 24) {
    window.scrollTo(0, 0);
    lenis.scrollTo(0, { immediate: true, force: true });
    autoTourScrollY = 0;
  } else {
    autoTourScrollY = window.scrollY;
  }
  autoTourActive = true;
  dom.autoTourBtn?.classList.add('is-playing');
  if (dom.autoTourLabel) dom.autoTourLabel.textContent = 'PAUSE TOUR';
}

// Cancel hands-free auto-tour immediately if user manually wheels or touch-scrolls
window.addEventListener('wheel', stopAutoTour, { passive: true });
window.addEventListener(
  'touchstart',
  (e) => {
    if (!e.target.closest('[data-pick-villa], #hud-autotour-btn')) stopAutoTour();
  },
  { passive: true }
);

function showVillaHoverBadge(villaCfg, sx, sy) {
  if (!villaCfg || activeStage > 0) {
    dom.hoverBadge.classList.remove('is-visible');
    return;
  }
  dom.vhbKicker.textContent = villaCfg.kicker;
  dom.vhbName.textContent = villaCfg.name;
  const clampedX = clamp(sx, 125, window.innerWidth - 125);
  const clampedY = clamp(sy, 92, window.innerHeight - 145);
  dom.hoverBadge.style.transform = `translate3d(calc(${clampedX.toFixed(1)}px - 50%), calc(${clampedY.toFixed(1)}px - 105%), 0)`;
  dom.hoverBadge.classList.add('is-visible');
}

function syncSelectedVillaUI(villaCfg) {
  dom.villaPickBtns.forEach((btn) => {
    btn.classList.toggle('is-selected', Number(btn.dataset.pickVilla) === villaCfg.index);
  });

  if (dom.dossierEyebrow) {
    dom.dossierEyebrow.textContent = `SOLMERE ${villaCfg.kicker}`;
  }
  if (dom.dossierTitle) {
    const words = villaCfg.name.split(' ');
    dom.dossierTitle.innerHTML = `${words[0]}<br>${words.slice(1).join(' ')}`;
  }
  if (dom.dossierArea) dom.dossierArea.textContent = villaCfg.area;
  if (dom.dossierGuests) dom.dossierGuests.textContent = villaCfg.guests;

  if (dom.rmChalet) {
    const matchOpt = Array.from(dom.rmChalet.options).find((o) =>
      o.value.toUpperCase().includes(villaCfg.name.toUpperCase())
    );
    if (matchOpt) dom.rmChalet.value = matchOpt.value;
  }
}

function syncHudStage(p) {
  let band = STAGE_BANDS[0];
  for (const b of STAGE_BANDS) {
    if (p <= b.maxP) {
      band = b;
      break;
    }
  }

  if (band.stage === activeStage) return;
  activeStage = band.stage;
  dom.body.dataset.stage = String(band.stage);

  if (band.stage > 0) {
    dom.hoverBadge.classList.remove('is-visible');
  }

  dom.roomTag.textContent = band.tag;
  dom.calloutKicker.textContent = band.kicker;

  if (titleSwapTimer) window.clearTimeout(titleSwapTimer);
  dom.calloutTitle.classList.add('is-swapping');
  const nextHtml = band.title.replace('\n', '<br>');
  titleSwapTimer = window.setTimeout(() => {
    dom.calloutTitle.innerHTML = nextHtml;
    dom.calloutTitle.classList.remove('is-swapping');
    titleSwapTimer = 0;
  }, 90);

  dom.stopBtns.forEach((btn, i) => {
    btn.classList.toggle('is-active', i === band.stopIdx);
  });
}

let walkEngine = null;
let pendingVillaIdx = 1;
let currentScrollProgress = 0;

const layoutMetrics = {
  trackTop: 0,
  maxTrackScroll: 6000,
  dossierTop: 6800,
};

function refreshLayoutMetrics() {
  layoutMetrics.trackTop = dom.track ? dom.track.offsetTop : 0;
  layoutMetrics.maxTrackScroll = Math.max(1, (dom.track ? dom.track.offsetHeight : 6800) - window.innerHeight);
  layoutMetrics.dossierTop = dom.dossier ? dom.dossier.offsetTop : layoutMetrics.maxTrackScroll + window.innerHeight;
}
refreshLayoutMetrics();
window.addEventListener('resize', refreshLayoutMetrics, { passive: true });
window.addEventListener('load', refreshLayoutMetrics);

// Defer 3D scene boot by 1 frame so initial HTML/DOM load completes in <15ms!
window.setTimeout(() => {
  walkEngine = initSolmereWalkthrough(dom.canvas, dom.viewport, {
    onVillaHover(villaCfg, sx, sy) {
      showVillaHoverBadge(villaCfg, sx, sy);
    },

    onVillaClick(villaCfg) {
      pendingVillaIdx = villaCfg.index;
      syncSelectedVillaUI(villaCfg);
      dom.hoverBadge.classList.remove('is-visible');
      startContinuousAutoTour(true);
    },

    onFrameProgress(smoothP) {
      syncHudStage(smoothP);
    },
  });

  if (walkEngine) {
    walkEngine.selectVilla(pendingVillaIdx);
    walkEngine.setTargetProgress(currentScrollProgress, true);
  }
}, 16);

// Drive continuous 3D camera spline from scroll progress + guarantee HUD sync
ScrollTrigger.create({
  trigger: dom.track,
  start: 'top top',
  end: 'bottom bottom',
  scrub: true,
  onUpdate: (self) => {
    const p = clamp(self.progress, 0, 1);
    currentScrollProgress = p;
    dom.scrubberFill.style.width = `${(p * 100).toFixed(1)}%`;
    if (walkEngine) walkEngine.setTargetProgress(p);
    syncHudStage(p);
  },
});

// Single Unified Ticker: advances Lenis, Auto-Tour & 3D Walkthrough with zero contention
let prevTick = performance.now();
gsap.ticker.add((time) => {
  const now = performance.now();
  const dt = clamp((now - prevTick) / 1000, 0.004, 0.05);
  prevTick = now;

  if (autoTourActive) {
    const { trackTop, maxTrackScroll, dossierTop } = layoutMetrics;
    const speedPxPerSec = maxTrackScroll / 15.5;
    autoTourScrollY += speedPxPerSec * dt;

    if (autoTourScrollY >= dossierTop + 4) {
      autoTourScrollY = dossierTop;
      currentScrollProgress = 1;
      window.scrollTo(0, dossierTop);
      lenis.scrollTo(dossierTop, { immediate: true, force: true });
      dom.scrubberFill.style.width = '100%';
      walkEngine?.setTargetProgress(1);
      syncHudStage(1);
      ScrollTrigger.update();
      stopAutoTour();
    } else {
      const roundedY = Math.round(autoTourScrollY);
      window.scrollTo(0, roundedY);
      lenis.scrollTo(autoTourScrollY, { immediate: true, force: true });

      const p = clamp((autoTourScrollY - trackTop) / maxTrackScroll, 0, 1);
      currentScrollProgress = p;
      dom.scrubberFill.style.width = `${(p * 100).toFixed(1)}%`;
      walkEngine?.setTargetProgress(p);
      syncHudStage(p);
      ScrollTrigger.update();
    }
  } else {
    lenis.raf(time * 1000);
  }

  walkEngine?.tick(now);
});
gsap.ticker.lagSmoothing(0);

// Lakefront 4-Villa Selector Pills: Hover highlights 3D Villa, Click flies inside!
dom.villaPickBtns.forEach((btn) => {
  const idx = Number(btn.dataset.pickVilla || 0);
  const cfg = VILLA_CATALOG[idx] || VILLA_CATALOG[1];

  const onEnter = () => {
    if (activeStage > 0) return;
    walkEngine?.setExternalHoverVilla(idx);
    const peak = walkEngine?.projectVillaPeak(idx) || {
      sx: ((idx + 0.5) / 4) * window.innerWidth,
      sy: window.innerHeight * 0.36,
    };
    showVillaHoverBadge(cfg, peak.sx, peak.sy);
  };

  const onLeave = () => {
    walkEngine?.setExternalHoverVilla(-1);
    dom.hoverBadge.classList.remove('is-visible');
  };

  btn.addEventListener('pointerenter', onEnter);
  btn.addEventListener('focus', onEnter);
  btn.addEventListener('pointerleave', onLeave);
  btn.addEventListener('blur', onLeave);

  btn.addEventListener('click', () => {
    pendingVillaIdx = idx;
    const chosen = walkEngine ? walkEngine.selectVilla(idx) : cfg;
    walkEngine?.setExternalHoverVilla(-1);
    dom.hoverBadge.classList.remove('is-visible');
    syncSelectedVillaUI(chosen);
    startContinuousAutoTour(true);
  });
});

// Auto-Tour Toggle Button in Interior HUD
dom.autoTourBtn?.addEventListener('click', () => {
  if (autoTourActive) stopAutoTour();
  else startContinuousAutoTour(true);
});

// Direct Room Jump Navigation
function jumpToStage(stageIdx) {
  stopAutoTour();
  const targetP = STAGE_TARGET_P[stageIdx] ?? 0;
  const maxScroll = Math.max(1, dom.track.offsetHeight - window.innerHeight);
  const y = dom.track.offsetTop + targetP * maxScroll;
  walkEngine?.setTargetProgress(targetP);
  syncHudStage(targetP);
  lenis.scrollTo(y, { duration: 1.15, force: true });
}

document.querySelectorAll('[data-jump-stage]').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    jumpToStage(Number(el.dataset.jumpStage || 0));
  });
});

document.querySelectorAll('[data-jump-dossier]').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    stopAutoTour();
    lenis.scrollTo(dom.dossier, { duration: 1.15, force: true });
  });
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    if (anchor.hasAttribute('data-jump-stage')) return;
    const id = anchor.getAttribute('href');
    if (!id || id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    stopAutoTour();
    lenis.scrollTo(target, { duration: 1.1, force: true });
  });
});

// Blueprint Sheet staggered reveal
document.querySelectorAll('.bp-row').forEach((row) => {
  gsap.fromTo(
    row.children,
    { y: 26, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: row,
        start: 'top 84%',
        toggleActions: 'play none none reverse',
      },
    }
  );
});

// 3D Perspective Card Tilt & Specular Radial Sheen on Dossier Showcase Cards
document.querySelectorAll('.int-thumb, .mat-chip').forEach((card) => {
  card.addEventListener('pointermove', (e) => {
    const rect = card.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height);
    const rx = (0.5 - ny) * 8.5;
    const ry = (nx - 0.5) * 10.0;
    card.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(4px)`;
    card.style.setProperty('--glare-x', `${(nx * 100).toFixed(1)}%`);
    card.style.setProperty('--glare-y', `${(ny * 100).toFixed(1)}%`);
  });

  card.addEventListener('pointerleave', () => {
    card.style.transform = '';
  });
});

/* ============================================================================
   RESERVATION CONCIERGE MODAL
============================================================================ */

const modal = document.getElementById('reserve-modal');
const rmTitle = document.getElementById('rm-title');
const rmClose = document.getElementById('rm-close');
const rmForm = document.getElementById('reserve-form');
const rmStatus = document.getElementById('rm-status');

function openModal(label) {
  stopAutoTour();
  rmTitle.textContent = label || 'Request Private Stay';
  rmStatus.textContent = '';
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  lenis.stop();
}

function closeModal() {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  lenis.start();
}

document.querySelectorAll('[data-open-modal]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    openModal(btn.dataset.openModal);
  });
});

rmClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
});

rmForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const fd = new FormData(rmForm);
  const name = String(fd.get('name') || '').trim();
  const email = String(fd.get('email') || '').trim();
  const chalet = String(fd.get('chalet') || 'The Lantern');
  if (!name || !email) {
    rmStatus.textContent = 'Please provide your full name and email address.';
    return;
  }
  rmStatus.textContent = `CONFIRMED // Private dossier & dates for ${chalet} sent to ${name} (${email}).`;
  rmForm.reset();
});

syncSelectedVillaUI(VILLA_CATALOG[1]);
syncHudStage(0);
window.addEventListener('load', () => ScrollTrigger.refresh());
