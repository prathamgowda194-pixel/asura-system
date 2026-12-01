import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { initSolmereWalkthrough } from './walkthrough3d.js';
import { VILLA_CATALOG } from './world3d.js';

gsap.registerPlugin(ScrollTrigger);

/* ============================================================================
   SOLMERE // INTERACTIVE 4-VILLA SELECTION + CONTINUOUS 3D SPLINE WALKTHROUGH
   - Hover any of the 4 3D lakeside villas -> glows & shows live callout badge
   - Click any villa (or selector pill) -> locks 3D camera spline to that villa
     and initiates continuous cinematic walkthrough across all 4 3D rooms!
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

function stopAutoTour() {
  if (!autoTourActive) return;
  autoTourActive = false;
  dom.autoTourBtn?.classList.remove('is-playing');
  if (dom.autoTourLabel) dom.autoTourLabel.textContent = 'AUTO-TOUR';
}

function startContinuousAutoTour() {
  autoTourActive = true;
  dom.autoTourBtn?.classList.add('is-playing');
  if (dom.autoTourLabel) dom.autoTourLabel.textContent = 'PAUSE TOUR';
}

// Cancel hands-free auto-tour immediately if user manually wheels or touch-scrolls
window.addEventListener('wheel', stopAutoTour, { passive: true });
window.addEventListener('touchstart', (e) => {
  if (!e.target.closest('[data-pick-villa], #hud-autotour-btn')) stopAutoTour();
}, { passive: true });

function syncSelectedVillaUI(villaCfg) {
  dom.villaPickBtns.forEach((btn) => {
    btn.classList.toggle('is-selected', Number(btn.dataset.pickVilla) === villaCfg.index);
  });

  // Dynamically update Act 3 Architectural Dossier to reflect the chosen villa!
  if (dom.dossierEyebrow) {
    dom.dossierEyebrow.textContent = `SOLMERE ${villaCfg.kicker}`;
  }
  if (dom.dossierTitle) {
    const words = villaCfg.name.split(' ');
    dom.dossierTitle.innerHTML = `${words[0]}<br>${words.slice(1).join(' ')}`;
  }
  if (dom.dossierArea) dom.dossierArea.textContent = villaCfg.area;
  if (dom.dossierGuests) dom.dossierGuests.textContent = villaCfg.guests;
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

  dom.calloutTitle.classList.add('is-swapping');
  window.setTimeout(() => {
    dom.calloutTitle.innerHTML = band.title.replace('\n', '<br>');
    dom.calloutTitle.classList.remove('is-swapping');
  }, 110);

  dom.stopBtns.forEach((btn, i) => {
    btn.classList.toggle('is-active', i === band.stopIdx);
  });
}

const walkEngine = initSolmereWalkthrough(dom.canvas, dom.viewport, {
  onVillaHover(villaCfg, sx, sy) {
    if (!villaCfg || activeStage > 0) {
      dom.hoverBadge.classList.remove('is-visible');
      return;
    }
    dom.vhbKicker.textContent = villaCfg.kicker;
    dom.vhbName.textContent = villaCfg.name;
    const clampedX = clamp(sx, 120, window.innerWidth - 120);
    const clampedY = clamp(sy, 90, window.innerHeight - 140);
    dom.hoverBadge.style.transform = `translate3d(calc(${clampedX.toFixed(1)}px - 50%), calc(${clampedY.toFixed(1)}px - 105%), 0)`;
    dom.hoverBadge.classList.add('is-visible');
  },

  onVillaClick(villaCfg) {
    syncSelectedVillaUI(villaCfg);
    dom.hoverBadge.classList.remove('is-visible');
    // Launch continuous hands-free cinematic 3D walkthrough straight into the clicked villa!
    startContinuousAutoTour();
  },

  onFrameProgress(smoothP) {
    syncHudStage(smoothP);
  },
});

// Drive continuous 3D camera spline from scroll progress
ScrollTrigger.create({
  trigger: dom.track,
  start: 'top top',
  end: 'bottom bottom',
  scrub: true,
  onUpdate: (self) => {
    const p = clamp(self.progress, 0, 1);
    dom.scrubberFill.style.width = `${(p * 100).toFixed(1)}%`;
    if (walkEngine) walkEngine.setTargetProgress(p);
  },
});

// Ticker: advances Lenis + optional hands-free cinematic Auto-Tour when a villa is clicked!
let prevTick = performance.now();
gsap.ticker.add((time) => {
  lenis.raf(time * 1000);

  const now = performance.now();
  const dt = Math.min((now - prevTick) / 1000, 0.05);
  prevTick = now;

  if (autoTourActive) {
    const maxTrackScroll = Math.max(1, dom.track.offsetHeight - window.innerHeight);
    const dossierTop = dom.dossier.offsetTop;
    // Traverse entire 4-room 3D walkthrough in ~16 seconds smoothly into The Lantern Dossier
    const speedPxPerSec = maxTrackScroll / 16.5;
    const nextY = window.scrollY + speedPxPerSec * dt;

    if (nextY >= dossierTop + 8) {
      lenis.scrollTo(dossierTop, { immediate: true });
      stopAutoTour();
    } else {
      lenis.scrollTo(nextY, { immediate: true });
    }
  }
});
gsap.ticker.lagSmoothing(0);

// Lakefront 4-Villa Direct Selector Buttons (Click to select & start continuous 3D tour!)
dom.villaPickBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const idx = Number(btn.dataset.pickVilla || 1);
    const cfg = walkEngine ? walkEngine.selectVilla(idx) : VILLA_CATALOG[idx];
    syncSelectedVillaUI(cfg);
    startContinuousAutoTour();
  });
});

// Auto-Tour Toggle Button in Interior HUD
dom.autoTourBtn?.addEventListener('click', () => {
  if (autoTourActive) stopAutoTour();
  else startContinuousAutoTour();
});

// Direct Room Jump Navigation
function jumpToStage(stageIdx) {
  stopAutoTour();
  const targetP = STAGE_TARGET_P[stageIdx] ?? 0;
  const maxScroll = Math.max(1, dom.track.offsetHeight - window.innerHeight);
  const y = dom.track.offsetTop + targetP * maxScroll;
  lenis.scrollTo(y, { duration: 1.25 });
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
    lenis.scrollTo(dom.dossier, { duration: 1.2 });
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
    lenis.scrollTo(target, { duration: 1.15 });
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
