// ============================================================================
// RAJ'S EVENTS — HARDENED VARIATION 2 FULL 8-PAGE CHOREOGRAPHY ENGINE
// Single-Source-of-Truth Deterministic State Machine:
//  - Zero stuck transition overlays (strict progress-window gating every frame!)
//  - Full continuous silky scroll animations on BOTH Mobile (native 60Hz sticky)
//    & Desktop (Lenis + GSAP ScrollTrigger pins)
//  - Preloaded zero-flash images + swipeable mobile Coverflow + zero memory leaks
// ============================================================================

import {
  CLIENT_INFO,
  HERO_UPDATES,
  WORKS_PORTFOLIO,
  SERVICE_DIVISIONS,
  ALL_SPECIALIZATIONS,
  FIELD_ARCHIVE
} from "./events-data.js";
import { createWebGLEngine } from "./webgl-engine.js";

let engine = null;
let lenis = null;
let isDesktopPinned = false;
let activeWorkIndex = 0;
let activeDivisionIndex = 0;

// Desktop ScrollTrigger refs (used purely as read-only progress sensors!)
const triggers = {
  hero: null,
  works: null,
  emerald: null,
  about: null,
  services: null,
  entry: null
};

let audioCtx = null;
let masterGain = null;
let soundEnabled = false;
let preloaderFinished = false;
let manifestoState = "idle"; // "idle" | "typing" | "done"
let pyroVisible = false;

// ============================================================================
// 1. BOOTSTRAP
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  preloadAllPortfolioImages();

  engine = createWebGLEngine(document.getElementById("webglStage"));

  buildLeftRulerTicks();
  renderHeroUpdates();
  renderWorksCoverflow();
  renderServicesUI();
  renderFieldArchive();

  initPointerGimbal();
  initAmbientAudio();
  initModals();
  initPyroParticles();
  initFinaleReveal();
  initScrollEngine();
  initPreloaderSequence();

  // Single unified requestAnimationFrame / GSAP ticker loop
  const frameTick = (timeSec) => {
    if (lenis && isDesktopPinned) {
      lenis.raf(timeSec * 1000);
    }
    syncAllVisualStates();
    if (engine) engine.renderFrame();
    syncGimbalVisuals();
  };

  if (window.gsap) {
    window.gsap.ticker.add(frameTick);
    window.gsap.ticker.lagSmoothing(0);
  } else {
    const loop = (ms) => {
      frameTick(ms / 1000);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
});

// ============================================================================
// 2. RESILIENT IMAGE PRELOADER (ZERO MISSING / BLANK IMAGES ON 4G MOBILE!)
// ============================================================================
function preloadAllPortfolioImages() {
  const urls = new Set([
    "./assets/work-grand-entry-twilight.webp",
    ...WORKS_PORTFOLIO.map((w) => w.image),
    ...SERVICE_DIVISIONS.map((d) => d.image),
    ...FIELD_ARCHIVE.map((a) => a.image)
  ]);

  urls.forEach((url) => {
    const img = new Image();
    img.decoding = "async";
    img.src = url;
    if (img.decode) {
      img.decode().catch(() => {});
    }
  });

  // Auto-retry any <img> once with cache-bust if a flaky mobile connection drops a frame
  document.addEventListener(
    "error",
    (e) => {
      const el = e.target;
      if (el && el.tagName === "IMG" && !el.dataset.retried) {
        el.dataset.retried = "1";
        const base = el.src.split("?")[0];
        el.src = `${base}?retry=1`;
      }
    },
    true
  );
}

// ============================================================================
// 3. PAGE 0 — FAST, ZERO-LAG, ZERO-LEAK PRELOADER (0.95s MOBILE / 1.15s DESKTOP)
// ============================================================================
function initPreloaderSequence() {
  const gate = document.getElementById("preloaderGate");
  const canvas = document.getElementById("preloaderCanvas");
  const skipBtn = document.getElementById("preloaderSkipBtn");
  if (!gate || !canvas) return;

  const isMobile = window.innerWidth <= 960;
  const ctx = canvas.getContext("2d");

  // 1x DPR for ultra-fast smooth 60fps preloader with zero mobile GPU spike
  const resize = () => {
    if (preloaderFinished) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize, { passive: true });

  const start = performance.now();
  const TOTAL_MS = isMobile ? 960 : 1180;

  const finishPreloader = () => {
    if (preloaderFinished) return;
    preloaderFinished = true;
    gate.classList.add("is-done");
    document.body.classList.remove("is-preloading");

    // Clean up preloader listeners & release canvas buffer memory immediately!
    window.removeEventListener("resize", resize);
    window.removeEventListener("wheel", finishPreloader);
    window.removeEventListener("touchstart", finishPreloader);
    canvas.width = 1;
    canvas.height = 1;

    // Trigger crisp Page 1 Z-Axis Dolly Pull-Back Reveal
    if (engine && window.gsap) {
      window.gsap.fromTo(
        engine.params,
        { introScale: isMobile ? 1.38 : 1.65 },
        { introScale: 1.0, duration: 0.62, ease: "expo.out" }
      );
    } else if (engine) {
      engine.params.introScale = 1.0;
    }
  };

  // Any intentional user input skips preloader instantaneously without ever trapping scroll
  skipBtn?.addEventListener("click", finishPreloader);
  window.addEventListener("wheel", finishPreloader, { once: true, passive: true });
  window.addEventListener("touchstart", finishPreloader, { once: true, passive: true });

  // Hard failsafe so preloader can NEVER hang even on throttled devices
  setTimeout(finishPreloader, TOTAL_MS + 350);

  function drawFrame(now) {
    if (preloaderFinished) return;
    const p = Math.min(1, (now - start) / TOTAL_MS);

    const w = canvas.width;
    const h = canvas.height;
    const cx = w * 0.5;
    const cy = h * 0.505;
    const minSide = Math.min(w, h);
    ctx.clearRect(0, 0, w, h);

    if (p < 0.54) {
      // Phase A: Liquid-Chrome Mercury Infinity Orb (∞)
      const a = Math.min(1, p / 0.28);
      const radius = minSide * (0.048 + a * 0.032);

      const lensGrad = ctx.createRadialGradient(cx - radius * 0.25, cy - radius * 0.25, radius * 0.1, cx, cy, radius * 1.45);
      lensGrad.addColorStop(0, `rgba(255,255,255,${0.26 * a})`);
      lensGrad.addColorStop(0.55, `rgba(180,200,255,${0.12 * a})`);
      lensGrad.addColorStop(0.86, `rgba(255,255,255,${0.48 * a})`);
      lensGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = lensGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.45, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(a, a);
      const rx = radius * 0.85;
      const ry = radius * 0.44;
      ctx.beginPath();
      for (let i = 0; i <= 64; i++) {
        const theta = (i / 64) * Math.PI * 2;
        const denom = 1 + Math.sin(theta) * Math.sin(theta);
        const x = (rx * Math.cos(theta)) / denom;
        const y = (ry * Math.sin(theta) * Math.cos(theta)) / denom;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();

      ctx.strokeStyle = "rgba(80, 120, 255, 0.55)";
      ctx.lineWidth = Math.max(4, radius * 0.26);
      ctx.stroke();

      const chromeGrad = ctx.createLinearGradient(-rx, -ry, rx, ry);
      chromeGrad.addColorStop(0, "#FFFFFF");
      chromeGrad.addColorStop(0.4, "#94A3B8");
      chromeGrad.addColorStop(0.6, "#FFFFFF");
      chromeGrad.addColorStop(1, "#CBD5E1");
      ctx.strokeStyle = chromeGrad;
      ctx.lineWidth = Math.max(2.5, radius * 0.15);
      ctx.stroke();
      ctx.restore();
    } else if (p < 0.82) {
      // Phase B: Dark Fisheye Optical Lens Sphere
      const b = (p - 0.54) / 0.28;
      const ease = 1 - Math.pow(1 - b, 3);
      const r = minSide * (0.08 + ease * 0.28);

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(4, 5, 10, 0.94)";
      ctx.fill();

      ctx.lineWidth = r * 0.15;
      ctx.strokeStyle = "rgba(255, 248, 244, 0.92)";
      ctx.stroke();

      ctx.strokeStyle = "rgba(255, 255, 255, 0.34)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.45, cy);
      ctx.lineTo(cx + r * 0.45, cy);
      ctx.moveTo(cx, cy - r * 0.45);
      ctx.lineTo(cx, cy + r * 0.45);
      ctx.stroke();
      ctx.restore();
    } else {
      // Phase C: Chromatic Caustic Burst
      const c = (p - 0.82) / 0.18;
      const r = minSide * (0.36 + c * 0.92);
      const grad = ctx.createRadialGradient(cx, cy, r * 0.12, cx, cy, r);
      grad.addColorStop(0, `rgba(255,255,255,${(1 - c * 0.35).toFixed(3)})`);
      grad.addColorStop(0.55, `rgba(216,224,255,${(0.75 * (1 - c * 0.5)).toFixed(3)})`);
      grad.addColorStop(0.8, `rgba(249,115,22,${(0.45 * (1 - c)).toFixed(3)})`);
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }

    if (p < 1) requestAnimationFrame(drawFrame);
    else finishPreloader();
  }

  requestAnimationFrame(drawFrame);
}

// ============================================================================
// 4. DOM BUILDERS & SWIPEABLE COVERFLOW
// ============================================================================
function buildLeftRulerTicks() {
  const container = document.getElementById("rulerTicks");
  if (!container) return;
  let html = "";
  for (let i = 0; i <= 36; i++) {
    html += `<i class="${i % 6 === 0 ? "is-major" : ""}"></i>`;
  }
  container.innerHTML = html;
}

function renderHeroUpdates() {
  const ul = document.getElementById("heroUpdatesList");
  if (!ul) return;
  ul.innerHTML = HERO_UPDATES.map(
    (u) => `
      <li>
        <button type="button" data-book-service="${u.service}">
          <span class="upd-date">${u.date} &mdash;</span>
          <span>${u.text}</span>
        </button>
      </li>
    `
  ).join("");
}

function renderWorksCoverflow() {
  const stage = document.getElementById("worksStage3D");
  if (!stage) return;

  stage.innerHTML = WORKS_PORTFOLIO.map(
    (w, idx) => `
      <article class="work-orbital-card ${idx === 0 ? "is-center" : ""}" data-work-idx="${idx}" tabindex="0" role="button" aria-label="View ${w.title}">
        <img src="${w.image}" alt="${w.title}" decoding="async" />
        <span class="work-flank-caption">${w.shortLabel}</span>
      </article>
    `
  ).join("");

  stage.querySelectorAll(".work-orbital-card").forEach((card) => {
    const idx = Number(card.dataset.workIdx);
    card.addEventListener("click", () => {
      if (idx === activeWorkIndex) openProjectModal(WORKS_PORTFOLIO[idx]);
      else selectWork(idx, isDesktopPinned);
    });
  });

  // Smooth horizontal touch swipe on mobile Coverflow!
  let touchStartX = 0;
  let touchStartY = 0;
  stage.addEventListener(
    "touchstart",
    (e) => {
      if (!e.touches[0]) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    },
    { passive: true }
  );
  stage.addEventListener(
    "touchend",
    (e) => {
      if (!e.changedTouches[0]) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.25) {
        if (dx < 0) selectWork((activeWorkIndex + 1) % WORKS_PORTFOLIO.length, false);
        else selectWork((activeWorkIndex - 1 + WORKS_PORTFOLIO.length) % WORKS_PORTFOLIO.length, false);
      }
    },
    { passive: true }
  );

  document.getElementById("worksPrevBtn")?.addEventListener("click", () => {
    selectWork((activeWorkIndex - 1 + WORKS_PORTFOLIO.length) % WORKS_PORTFOLIO.length, isDesktopPinned);
  });
  document.getElementById("worksNextBtn")?.addEventListener("click", () => {
    selectWork((activeWorkIndex + 1) % WORKS_PORTFOLIO.length, isDesktopPinned);
  });

  layoutWorksCards(0, false);
}

function layoutWorksCards(targetIdx, syncScroll = false) {
  const cards = document.querySelectorAll(".work-orbital-card");
  const total = cards.length;
  const isMobile = window.innerWidth <= 960;
  const spreadX = isMobile ? window.innerWidth * 0.86 : Math.min(window.innerWidth * 0.41, 560);

  cards.forEach((card, i) => {
    const delta = ((i - targetIdx + total + Math.floor(total / 2)) % total) - Math.floor(total / 2);
    const absD = Math.abs(delta);
    const isCenter = i === targetIdx;
    card.classList.toggle("is-center", isCenter);

    const tx = delta * spreadX;
    const tz = isCenter ? 0 : -220 - (absD - 1) * 120;
    const ry = isCenter ? 0 : delta > 0 ? -28 : 28;
    const sc = isCenter ? 1 : Math.max(0.6, 0.74 - (absD - 1) * 0.1);
    const op = absD > 1 ? 0 : isCenter ? 1 : 0.82;

    if (window.gsap) {
      window.gsap.to(card, {
        x: tx,
        z: tz,
        rotateY: ry,
        scale: sc,
        opacity: op,
        zIndex: 10 - absD,
        duration: 0.58,
        ease: "power3.out",
        overwrite: "auto"
      });
    } else {
      card.style.transform = `translate3d(${tx}px, 0, ${tz}px) rotateY(${ry}deg) scale(${sc})`;
      card.style.opacity = String(op);
      card.style.zIndex = String(10 - absD);
    }
  });

  const item = WORKS_PORTFOLIO[targetIdx];
  if (item) {
    const meta = document.getElementById("worksMetaBlock");
    if (meta && window.gsap) {
      window.gsap.fromTo(
        meta,
        { y: 12, opacity: 0.2 },
        { y: 0, opacity: 1, duration: 0.36, ease: "power3.out", overwrite: "auto" }
      );
    }
    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    set("wmDate", item.date);
    set("wmTag", item.tag);
    set("wmTitle", item.title);
    set("wmSubtitle", item.subtitle);
    set("worksCounter", `${item.num} / 0${WORKS_PORTFOLIO.length}`);
  }

  if (syncScroll && triggers.works && lenis) {
    const prog = targetIdx / Math.max(1, WORKS_PORTFOLIO.length - 1);
    const dest = triggers.works.start + prog * (triggers.works.end - triggers.works.start);
    lenis.scrollTo(dest, { duration: 0.78 });
  }
}

function selectWork(idx, syncScroll = false) {
  if (idx === activeWorkIndex && !syncScroll) return;
  activeWorkIndex = idx;
  layoutWorksCards(idx, syncScroll);
  playClickChime(440 + idx * 45);
}

function renderServicesUI() {
  const matrix = document.getElementById("servicesInlineMatrix");
  if (matrix) {
    matrix.innerHTML = ALL_SPECIALIZATIONS.map(
      (s, i) => `
        <button type="button" class="svc-inline-btn" data-book-service="${s.name}" title="${s.detail}">${s.name}</button>${
          i < ALL_SPECIALIZATIONS.length - 1 ? `<span class="svc-inline-sep" aria-hidden="true">&middot;</span>` : ""
        }
      `
    ).join("");
  }

  const dotsWrap = document.getElementById("servicesDivDots");
  if (dotsWrap) {
    dotsWrap.innerHTML = SERVICE_DIVISIONS.map(
      (d, idx) => `
        <button type="button" class="div-dot-btn ${idx === 0 ? "is-active" : ""}" data-div-idx="${idx}" role="tab" aria-selected="${idx === 0}">
          <i></i><span>${d.num}</span>
        </button>
      `
    ).join("");

    dotsWrap.querySelectorAll(".div-dot-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchServiceDivision(Number(btn.dataset.divIdx)));
    });
  }
}

function switchServiceDivision(idx) {
  if (idx === activeDivisionIndex || !SERVICE_DIVISIONS[idx]) return;
  activeDivisionIndex = idx;
  const d = SERVICE_DIVISIONS[idx];

  // Instant 0ms GPU opacity crossfade between pre-mounted images (ZERO blank network flash!)
  document.querySelectorAll(".svc-stage-img").forEach((imgEl) => {
    imgEl.classList.toggle("is-active", Number(imgEl.dataset.divImg) === idx);
  });

  const badge = document.getElementById("servicesBadgeText");
  const heading = document.getElementById("servicesHeading");
  const ghost = document.getElementById("servicesGhostChar");
  if (badge) badge.textContent = d.badge;
  if (heading) heading.textContent = d.title;
  if (ghost) ghost.textContent = d.ghostChar;

  document.querySelectorAll(".div-dot-btn").forEach((b, i) => {
    b.classList.toggle("is-active", i === idx);
    b.setAttribute("aria-selected", String(i === idx));
  });
}

function renderFieldArchive() {
  const grid = document.getElementById("pmArchiveGrid");
  if (!grid) return;
  grid.innerHTML = FIELD_ARCHIVE.map(
    (item) => `
      <a href="${CLIENT_INFO.instagramUrl}" target="_blank" rel="noopener noreferrer" class="pm-arch-tile" title="${item.title} (${item.tag})">
        <img src="${item.image}" alt="${item.title}" decoding="async" />
        <span>${item.title}</span>
      </a>
    `
  ).join("");
}

// ============================================================================
// 5. SCROLL ENGINE SETUP (DESKTOP LENIS+PIN vs MOBILE NATIVE 60HZ STICKY!)
// ============================================================================
function initScrollEngine() {
  const isFineDesktop = window.innerWidth > 960 && (!window.matchMedia || window.matchMedia("(pointer: fine)").matches);

  // Only enable Lenis smoothWheel on desktop fine-pointer mice; keep native 120Hz OS touch inertia on mobile!
  if (window.Lenis && isFineDesktop) {
    lenis = new window.Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false
    });
    if (window.ScrollTrigger) {
      lenis.on("scroll", window.ScrollTrigger.update);
    }
  }

  // Precision anchor scrolling: lands cleanly at exact trigger start (0 for Events, full-bleed for Grand Entry!)
  document.querySelectorAll("[data-nav-target]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const sel = link.getAttribute("data-nav-target");
      if (!sel) return;
      let dest = null;
      if (sel === "#page-hero") {
        dest = 0;
      } else if (isDesktopPinned) {
        if (sel === "#page-works" && triggers.works) dest = triggers.works.start;
        else if (sel === "#page-about" && triggers.about) dest = triggers.about.start + 120;
        else if (sel === "#page-grand-entry" && triggers.entry) {
          dest = triggers.entry.start + (triggers.entry.end - triggers.entry.start) * 0.62;
        }
      }
      if (dest !== null) {
        if (lenis && isDesktopPinned) lenis.scrollTo(dest, { duration: 0.9 });
        else window.scrollTo({ top: dest, behavior: "smooth" });
        return;
      }
      const targetEl = document.querySelector(sel);
      if (!targetEl) return;
      if (lenis && isDesktopPinned) lenis.scrollTo(targetEl, { duration: 0.9 });
      else targetEl.scrollIntoView({ behavior: "smooth" });
    });
  });

  if (!window.gsap || !window.ScrollTrigger) return;
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true, limitCallbacks: true });

  const mm = gsap.matchMedia();

  // Desktop (>= 961px): Clean GSAP Section Pins acting purely as progress sensors!
  mm.add("(min-width: 961px)", () => {
    isDesktopPinned = true;
    triggers.hero = ScrollTrigger.create({ trigger: "#page-hero", pin: true, start: "top top", end: "+=1250", anticipatePin: 1 });
    triggers.works = ScrollTrigger.create({ trigger: "#page-works", pin: true, start: "top top", end: "+=2300", anticipatePin: 1 });
    triggers.emerald = ScrollTrigger.create({ trigger: "#page-emerald", pin: true, start: "top top", end: "+=1150", anticipatePin: 1 });
    triggers.about = ScrollTrigger.create({ trigger: "#page-about", pin: true, start: "top top", end: "+=1450", anticipatePin: 1 });
    triggers.services = ScrollTrigger.create({ trigger: "#page-services", pin: true, start: "top top", end: "+=1600", anticipatePin: 1 });
    triggers.entry = ScrollTrigger.create({ trigger: "#page-grand-entry", pin: true, start: "top top", end: "+=1300", anticipatePin: 1 });

    return () => {
      isDesktopPinned = false;
      Object.keys(triggers).forEach((k) => (triggers[k] = null));
    };
  });

  // Mobile (<= 960px): Native 60fps CSS sticky progress — zero pin lag, 100% continuous animations!
  mm.add("(max-width: 960px)", () => {
    isDesktopPinned = false;
    Object.keys(triggers).forEach((k) => (triggers[k] = null));
  });
}

// ============================================================================
// 6. PURE DETERMINISTIC SINGLE-SOURCE-OF-TRUTH VISUAL STATE MACHINE
//    Runs every frame — mathematically IMPOSSIBLE for transitions to stick,
//    bleed across pages, break on fast scrolls, or fail on mobile!
// ============================================================================
const DOM = {};
function getDom() {
  if (!DOM.ready) {
    DOM.ready = true;
    DOM.hero = document.getElementById("page-hero");
    DOM.works = document.getElementById("page-works");
    DOM.emerald = document.getElementById("page-emerald");
    DOM.about = document.getElementById("page-about");
    DOM.services = document.getElementById("page-services");
    DOM.entry = document.getElementById("page-grand-entry");
    DOM.finale = document.getElementById("page-finale");

    DOM.hudHeader = document.getElementById("hudHeader");
    DOM.hudGimbal = document.getElementById("hudGimbal");
    DOM.hudRuler = document.getElementById("hudRuler");
    DOM.hudAudio = document.getElementById("hudAudio");
    DOM.rulerNeedle = document.getElementById("rulerNeedle");
    DOM.rulerLabel = document.getElementById("rulerLabel");
    DOM.navLinks = Array.from(document.querySelectorAll(".hud-nav a"));

    DOM.heroUpdates = document.getElementById("heroUpdatesFeed");
    DOM.emeraldFill = document.getElementById("emeraldProgressFill");
    DOM.parabolicWipe = document.getElementById("parabolicWipe");
    DOM.aboutPrism = document.getElementById("aboutEmbossedPrism");
    DOM.manifestoShell = document.getElementById("manifestoShell");
    DOM.chromaticTear = document.getElementById("chromaticTear");
    DOM.chromaticSlit = document.getElementById("chromaticSlit");
    DOM.chromaticSideTag = document.getElementById("chromaticSideTag");
    DOM.servicesPlane = document.getElementById("servicesPlane3D");
    DOM.exposureFlash = document.getElementById("exposureFlash");
    DOM.entryPortal = document.getElementById("entryPortalFrame");
    DOM.entryOverlay = document.getElementById("entryContentOverlay");
  }
  return DOM;
}

// Helper: normalized sticky scroll progress [0..1] for mobile sticky sections
function stickyProgress(sectionEl) {
  if (!sectionEl) return { active: false, p: 0, inView: false, rect: null };
  const r = sectionEl.getBoundingClientRect();
  const vh = window.innerHeight || 1;
  const scrollable = Math.max(1, r.height - vh);
  const p = Math.max(0, Math.min(1, -r.top / scrollable));
  const active = r.top <= vh * 0.35 && r.bottom >= vh * 0.35;
  const inView = r.top < vh && r.bottom > 0;
  return { active, p, inView, rect: r };
}

function readSectionProgress(key, el) {
  const tr = triggers[key];
  if (isDesktopPinned && tr) {
    const r = el ? el.getBoundingClientRect() : null;
    return { active: tr.isActive, p: tr.progress, inView: tr.isActive || (r && r.top < window.innerHeight && r.bottom > 0), rect: r };
  }
  return stickyProgress(el);
}

function syncAllVisualStates() {
  const d = getDom();
  const vh = window.innerHeight || 1;

  const sHero = readSectionProgress("hero", d.hero);
  const sWorks = readSectionProgress("works", d.works);
  const sEmerald = readSectionProgress("emerald", d.emerald);
  const sAbout = readSectionProgress("about", d.about);
  const sServices = readSectionProgress("services", d.services);
  const sEntry = readSectionProgress("entry", d.entry);
  const finaleRect = d.finale ? d.finale.getBoundingClientRect() : null;
  const inFinale = finaleRect ? finaleRect.top <= vh * 0.55 : false;

  // Determine exact single active stage deterministically (bottom-up priority only when scrolled past!)
  let stage = "hero";
  if (inFinale) stage = "finale";
  else if (sEntry.active || (sEntry.rect && sEntry.rect.top <= vh * 0.35)) stage = "entry";
  else if (sServices.active || (sServices.rect && sServices.rect.top <= vh * 0.35)) stage = "services";
  else if (sAbout.active || (sAbout.rect && sAbout.rect.top <= vh * 0.35)) stage = "about";
  else if (sEmerald.active || (sEmerald.rect && sEmerald.rect.top <= vh * 0.35)) stage = "emerald";
  else if (sWorks.active || (sWorks.rect && sWorks.rect.top <= vh * 0.35)) stage = "works";

  // --------------------------------------------------------------------------
  // A. DETERMINISTIC WEBGL SCENE PARAMETERS (ZERO STATE BLEED!)
  // --------------------------------------------------------------------------
  if (engine) {
    const ep = engine.params;
    const isMob = !isDesktopPinned;

    // Clean baseline defaults every single frame
    ep.stripeIntensity = 0;
    ep.heroTextOpacity = 0;
    ep.heroTextScale = 1;
    ep.worksTextOpacity = 0;
    ep.servicesTextOpacity = 0;
    ep.servicesTextScale = 1;
    ep.servicesTextX = 0;
    ep.emeraldMix = 0;
    ep.lilacMix = 0;
    ep.cardGlow = 0;
    ep.gridOpacity = 1;
    ep.prismOpacity = 0;
    ep.prismScale = 1;
    ep.prismPosX = 0;
    ep.prismPosY = -0.05;
    ep.prismPosZ = 0.52;
    ep.prismRotX = 0;
    ep.prismRotY = 0;
    ep.prismEmerald = 0;
    ep.prismDispersion = 0.022;
    ep.prismTintMix = 0;
    ep.canvasCovered = false;

    if (stage === "hero") {
      const p = sHero.p;
      ep.stripeIntensity = Math.max(0, 1 - p * 1.45);
      ep.heroTextOpacity = Math.max(0, 1 - p * 2.05);
      ep.heroTextScale = 1 + p * 0.22;
      ep.worksTextOpacity = Math.max(0, Math.min(1, (p - 0.38) * 2.4)) * Math.max(0, 1 - (p - 0.80) * 5.0);
      ep.prismOpacity = 1;
      ep.prismScale = 1.0 - p * 0.08;
      ep.prismPosY = isMob ? -0.04 : -0.06;
      ep.prismPosZ = 0.52 - p * 0.58;
      ep.prismRotY = p * Math.PI * 1.15;
      ep.prismRotX = p * 0.14;
      ep.prismDispersion = 0.022 + Math.sin(p * Math.PI) * 0.052;
    } else if (stage === "works") {
      const p = sWorks.p;
      if (isDesktopPinned) {
        const targetIdx = Math.min(WORKS_PORTFOLIO.length - 1, Math.round(p * (WORKS_PORTFOLIO.length - 1)));
        if (targetIdx !== activeWorkIndex) {
          activeWorkIndex = targetIdx;
          layoutWorksCards(targetIdx, false);
        }
      }
      const activeItem = WORKS_PORTFOLIO[activeWorkIndex];
      if (activeItem) ep.cardTintHex = activeItem.tintHex;

      ep.cardGlow = 1.0;
      ep.prismOpacity = isMob ? 0.85 : 0.96;
      ep.prismScale = isMob ? 0.86 : 0.92;
      ep.prismPosY = isMob ? 0.56 : 0.44;
      ep.prismPosZ = -0.55;
      ep.prismRotY = (isMob ? activeWorkIndex * 0.55 : p * Math.PI * 2.0);
      ep.prismRotX = 0.08;
      ep.prismDispersion = 0.028;
      ep.prismTintMix = 0.35;
    } else if (stage === "emerald") {
      const p = sEmerald.p;
      const emIn = Math.min(1, 0.25 + p * 3.2);
      ep.emeraldMix = emIn;
      ep.prismOpacity = 1;
      ep.prismScale = isMob ? 1.0 : 1.05;
      ep.prismPosY = 0;
      ep.prismPosZ = 0.45;
      ep.prismRotY = -0.32 + p * Math.PI * 1.45;
      ep.prismRotX = -0.10 + Math.sin(p * Math.PI) * 0.22;
      ep.prismEmerald = emIn;
      ep.prismDispersion = 0.032;
    } else if (stage === "about") {
      // Pure opaque white page covers canvas completely -> sleep WebGL GPU!
      ep.canvasCovered = true;
    } else if (stage === "services") {
      const p = sServices.p;
      ep.servicesTextOpacity = 0.16 * (1 - Math.max(0, (p - 0.85) * 6));
      ep.servicesTextScale = 1.22 - Math.min(1, p * 3.2) * 0.22;
      ep.servicesTextX = 0.45 - p * 1.4;
      ep.lilacMix = p > 0.82 ? (p - 0.82) / 0.18 : 0;

      // Scrub divisions cleanly on both desktop and mobile!
      const targetDiv = Math.min(SERVICE_DIVISIONS.length - 1, Math.floor(p * SERVICE_DIVISIONS.length * 0.99));
      if (targetDiv !== activeDivisionIndex && (isDesktopPinned || p > 0.05)) {
        switchServiceDivision(targetDiv);
      }
    } else if (stage === "entry") {
      const p = sEntry.p;
      const exp = Math.min(1, p / 0.52);
      ep.lilacMix = Math.max(0, 1 - exp * 1.5);
      // Once full-bleed portal locks 100%, sleep WebGL GPU to save battery!
      if (exp >= 0.99) ep.canvasCovered = true;
    } else if (stage === "finale") {
      // Solid obsidian finale covers canvas -> sleep WebGL GPU!
      ep.canvasCovered = true;
    }
  }

  // --------------------------------------------------------------------------
  // B. DETERMINISTIC DOM & TRANSITION OVERLAY UPDATES (ZERO STUCK OVERLAYS!)
  // --------------------------------------------------------------------------

  // 1. Page 1 Hero Updates fade
  if (d.heroUpdates) {
    const p = stage === "hero" ? sHero.p : 1;
    d.heroUpdates.style.opacity = String(Math.max(0, 1 - p * 2.6));
    d.heroUpdates.style.transform = `translate3d(0, ${(-p * 22).toFixed(1)}px, 0)`;
  }

  // 2. Page 3 Emerald Progress Bar + Curved Parabolic White Wipe (STRICTLY GATED!)
  if (d.emeraldFill) {
    d.emeraldFill.style.width = `${Math.round((stage === "emerald" ? sEmerald.p : 0) * 100)}%`;
  }
  if (d.parabolicWipe) {
    const showWipe = stage === "emerald" && sEmerald.p > 0.72 && sEmerald.p < 0.992;
    if (showWipe) {
      const wp = (sEmerald.p - 0.72) / 0.272;
      const yPct = 104 - wp * 112;
      d.parabolicWipe.style.visibility = "visible";
      d.parabolicWipe.style.opacity = "1";
      d.parabolicWipe.style.transform = `translate3d(0, ${yPct.toFixed(2)}%, 0)`;
    } else {
      d.parabolicWipe.style.visibility = "hidden";
      d.parabolicWipe.style.opacity = "0";
      d.parabolicWipe.style.transform = "translate3d(0, 110%, 0)";
    }
  }

  // 3. Page 4 White Manifesto Typewriter + Blur Dissolve + Rainbow Crystal Slit Tear (STRICTLY GATED!)
  if (stage === "about" || (sAbout.inView && sAbout.rect && sAbout.rect.top < vh * 0.7)) {
    startManifestoTypewriter();
  }
  if (d.aboutPrism) {
    const p = stage === "about" ? sAbout.p : 0;
    d.aboutPrism.style.transform = `translate(-50%, -50%) perspective(800px) rotateY(${(-10 + p * 26).toFixed(1)}deg)`;
  }
  if (d.manifestoShell) {
    if (stage === "about" && sAbout.p > 0.54) {
      const bp = Math.min(1, (sAbout.p - 0.54) / 0.16);
      d.manifestoShell.style.opacity = String(1 - bp);
      d.manifestoShell.style.filter = `blur(${(bp * 10).toFixed(1)}px)`;
    } else {
      d.manifestoShell.style.opacity = "1";
      d.manifestoShell.style.filter = "none";
    }
  }
  if (d.chromaticTear && d.chromaticSlit && d.chromaticSideTag) {
    const showTear = stage === "about" && sAbout.p > 0.62 && sAbout.p < 0.975;
    if (showTear) {
      const cp = (sAbout.p - 0.62) / 0.355;
      d.chromaticTear.style.visibility = "visible";
      if (cp < 0.38) {
        const sp = cp / 0.38;
        d.chromaticTear.style.opacity = String(Math.min(1, sp * 1.4));
        d.chromaticSlit.style.transform = `rotate(17deg) scaleX(${(0.35 + sp * 1.4).toFixed(2)})`;
        d.chromaticSlit.style.filter = "blur(0.6px) saturate(1.45)";
        d.chromaticSideTag.style.opacity = String(Math.sin(sp * Math.PI));
      } else {
        const ep = (cp - 0.38) / 0.62;
        const scaleX = 1.75 + Math.pow(ep, 2.2) * 140;
        const fadeOut = ep > 0.72 ? 1 - (ep - 0.72) / 0.28 : 1;
        d.chromaticTear.style.opacity = String(Math.max(0, fadeOut));
        d.chromaticSlit.style.transform = `rotate(${(17 - ep * 12).toFixed(1)}deg) scaleX(${scaleX.toFixed(1)})`;
        d.chromaticSlit.style.filter = `blur(${(1 + ep * 14).toFixed(1)}px) saturate(1.8)`;
        d.chromaticSideTag.style.opacity = "0";
      }
    } else {
      d.chromaticTear.style.visibility = "hidden";
      d.chromaticTear.style.opacity = "0";
      d.chromaticSideTag.style.opacity = "0";
    }
  }

  // 4. Page 5 Services 3D Stage Tilt + Exposure Flash (STRICTLY GATED!)
  if (d.servicesPlane) {
    const p = stage === "services" ? sServices.p : 0;
    const ry = isDesktopPinned ? 15 - p * 11 : 6 - p * 8;
    d.servicesPlane.style.transform = `rotateY(${ry.toFixed(2)}deg) rotateX(1.2deg)`;
  }
  if (d.exposureFlash) {
    const showFlash = stage === "services" && sServices.p > 0.87 && sServices.p < 0.99;
    if (showFlash) {
      const fp = (sServices.p - 0.87) / 0.12;
      d.exposureFlash.style.visibility = "visible";
      d.exposureFlash.style.opacity = String((Math.sin(fp * Math.PI) * 0.55).toFixed(3));
    } else {
      d.exposureFlash.style.visibility = "hidden";
      d.exposureFlash.style.opacity = "0";
    }
  }

  // 5. Page 6 Floating 3D Portal -> Full-Bleed Expansion (Works on BOTH Desktop & Mobile!)
  if (d.entryPortal && d.entryOverlay) {
    const p = stage === "entry" ? sEntry.p : stage === "finale" ? 1 : 0;
    const exp = Math.min(1, p / 0.52);
    const ease = 1 - Math.pow(1 - exp, 2.2);

    if (isDesktopPinned) {
      const sc = 0.48 + ease * 0.52;
      const xp = (1 - ease) * 16;
      const ry = (1 - ease) * -26;
      const br = (1 - ease) * 14;
      d.entryPortal.style.transform = `translate3d(${xp.toFixed(2)}%, 0, 0) scale(${sc.toFixed(4)}) rotateY(${ry.toFixed(2)}deg)`;
      d.entryPortal.style.borderRadius = `${br.toFixed(1)}px`;
    } else {
      // Smooth mobile portal bloom (scale 0.86 -> 1.0, radius 18px -> 0px)
      const sc = 0.86 + ease * 0.14;
      const br = (1 - ease) * 18;
      d.entryPortal.style.transform = `scale(${sc.toFixed(4)})`;
      d.entryPortal.style.borderRadius = `${br.toFixed(1)}px`;
    }

    const textP = Math.max(0, Math.min(1, (p - 0.28) / 0.28));
    d.entryOverlay.style.opacity = String(textP.toFixed(3));
    d.entryOverlay.style.transform = `translate3d(0, ${((1 - textP) * 20).toFixed(1)}px, 0)`;
  }

  // 6. Page 7 Finale fallback reveal near bottom of page
  if (d.finale && !d.finale.classList.contains("is-revealed")) {
    const nearBottom = window.scrollY + vh >= document.documentElement.scrollHeight - 200;
    if (inFinale || nearBottom) d.finale.classList.add("is-revealed");
  }

  // 7. Atomic HUD Light/Dark Polarity (Exact physical overlap of white #page-about behind top 64px header!)
  const aboutUnderHeader = !!(sAbout.rect && sAbout.rect.top <= 48 && sAbout.rect.bottom > 48);
  const isLightHud = aboutUnderHeader && !(stage === "about" && sAbout.p > 0.78);
  d.hudHeader?.classList.toggle("is-light-hud", isLightHud);
  d.hudRuler?.classList.toggle("is-light-hud", isLightHud);
  d.hudAudio?.classList.toggle("is-light-hud", isLightHud);

  const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
  const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
  if (d.rulerNeedle) d.rulerNeedle.style.top = `${(ratio * 100).toFixed(2)}%`;

  const labelMap = {
    hero: "TOP",
    works: "WORKS",
    emerald: "WORKS",
    about: "ABOUT",
    services: "SERVICES",
    entry: "ENTRY",
    finale: "CLOSE"
  };
  const navMap = {
    hero: "hero",
    works: "works",
    emerald: "works",
    about: "about",
    services: "works",
    entry: "entry",
    finale: "entry"
  };
  if (d.rulerLabel) d.rulerLabel.textContent = labelMap[stage] || "TOP";
  d.navLinks.forEach((a) => a.classList.toggle("is-active", a.dataset.section === navMap[stage]));
  d.hudGimbal?.classList.toggle("is-hidden-hud", stage !== "hero" && stage !== "works");
  d.hudRuler?.classList.toggle("is-hidden-hud", stage === "entry" || stage === "finale");
}

// ============================================================================
// 7. ZERO-LEAK rAF MANIFESTO TYPEWRITER (PAGE 4)
// ============================================================================
function startManifestoTypewriter() {
  if (manifestoState !== "idle") return;
  manifestoState = "typing";

  const lines = [
    document.getElementById("mLine1"),
    document.getElementById("mLine2"),
    document.getElementById("mLine3")
  ].filter(Boolean);

  const texts = lines.map((el) => el.dataset.text || "");
  const totalChars = texts.reduce((acc, t) => acc + t.length, 0);
  const CHAR_MS = 22;
  const startTime = performance.now();

  function step(now) {
    const charsShown = Math.floor((now - startTime) / CHAR_MS);
    let remaining = charsShown;

    for (let i = 0; i < lines.length; i++) {
      const t = texts[i];
      const count = Math.max(0, Math.min(t.length, remaining));
      lines[i].textContent = t.slice(0, count);
      remaining -= t.length + 4; // subtle line pause
    }

    if (charsShown < totalChars + 14) {
      requestAnimationFrame(step);
    } else {
      manifestoState = "done";
      document.getElementById("aboutSubCaption")?.classList.add("is-visible");
    }
  }

  requestAnimationFrame(step);
}

// ============================================================================
// 8. PAGE 7 DETERMINISTIC INTERSECTION OBSERVER REVEAL
// ============================================================================
function initFinaleReveal() {
  const finale = document.getElementById("page-finale");
  if (!finale) return;
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            finale.classList.add("is-revealed");
            io.disconnect();
          }
        });
      },
      { threshold: 0.12 }
    );
    io.observe(finale);
  } else {
    finale.classList.add("is-revealed");
  }
}

// ============================================================================
// 9. POINTER PERSPECTIVE GIMBAL & PARALLAX
// ============================================================================
function initPointerGimbal() {
  // Fine-pointer parallax only (keeps mobile touch scroll 100% crisp)
  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch") return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      if (engine) engine.setPointer(nx, ny);

      const entryImg = document.getElementById("entryBackdropImg");
      if (entryImg && pyroVisible) {
        entryImg.style.transform = `translate3d(${(-nx * 14).toFixed(1)}px, ${(-ny * 9).toFixed(1)}px, 0)`;
      }
    },
    { passive: true }
  );

  document.getElementById("resetGimbalBtn")?.addEventListener("click", () => {
    if (engine) engine.resetPointer();
    playClickChime(520);
    showToast("3D Pointer Perspective centered");
  });
}

function syncGimbalVisuals() {
  if (!engine || !isDesktopPinned) return;
  const { x, y } = engine.getPointer();
  const cross = document.getElementById("gimbalCrosshair");
  const eqX = document.getElementById("gimbalEqX");
  const eqY = document.getElementById("gimbalEqY");
  if (cross) cross.setAttribute("transform", `translate(${(x * 12).toFixed(1)}, ${(y * 12).toFixed(1)})`);
  if (eqX) eqX.setAttribute("ry", (11 + Math.abs(y) * 14).toFixed(1));
  if (eqY) eqY.setAttribute("rx", (11 + Math.abs(x) * 14).toFixed(1));
}

// ============================================================================
// 10. INTERSECTION-GATED COLD-PYRO SPARK PARTICLES (ZERO IDLE CPU LEAK!)
// ============================================================================
function initPyroParticles() {
  const section = document.getElementById("page-grand-entry");
  const canvas = document.getElementById("pyroParticlesCanvas");
  if (!section || !canvas) return;

  const ctx = canvas.getContext("2d");
  let rafId = 0;

  const resize = () => {
    canvas.width = canvas.offsetWidth || window.innerWidth;
    canvas.height = canvas.offsetHeight || window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize, { passive: true });

  const count = window.innerWidth <= 960 ? 22 : 38;
  const sparks = Array.from({ length: count }, () => ({
    x: 0.14 + Math.random() * 0.72,
    y: 0.62 + Math.random() * 0.38,
    vy: 0.0008 + Math.random() * 0.0014,
    vx: (Math.random() - 0.5) * 0.00045,
    size: 1.1 + Math.random() * 1.9,
    alpha: Math.random()
  }));

  function tick() {
    if (!pyroVisible || document.hidden) {
      rafId = 0;
      return;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of sparks) {
      s.y -= s.vy;
      s.x += s.vx;
      s.alpha -= 0.006;
      if (s.y < 0.45 || s.alpha <= 0) {
        s.x = 0.14 + Math.random() * 0.72;
        s.y = 0.88 + Math.random() * 0.12;
        s.alpha = 0.7 + Math.random() * 0.3;
      }
      ctx.fillStyle = `rgba(255, 232, 178, ${(s.alpha * 0.78).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(s.x * canvas.width, s.y * canvas.height, s.size, 0, Math.PI * 2);
      ctx.fill();
    }
    rafId = requestAnimationFrame(tick);
  }

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        pyroVisible = entries[0]?.isIntersecting || false;
        if (pyroVisible && !rafId) {
          resize();
          rafId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.02 }
    );
    io.observe(section);
  }
}

// ============================================================================
// 11. WEB AUDIO API AMBIENT SOUND ENGINE
// ============================================================================
function initAmbientAudio() {
  const enableBtn = document.getElementById("enableSoundBtn");
  const muteBtn = document.getElementById("muteSoundBtn");

  const startSound = () => {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return;
    if (!audioCtx) {
      audioCtx = new AudioCtor();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.0001;
      masterGain.connect(audioCtx.destination);

      [73.42, 110.0, 164.81].forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = i === 0 ? "sine" : "triangle";
        osc.frequency.value = freq;
        g.gain.value = i === 0 ? 0.032 : 0.012;
        osc.connect(g);
        g.connect(masterGain);
        osc.start();
      });
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    masterGain.gain.setTargetAtTime(0.45, audioCtx.currentTime, 0.25);
    soundEnabled = true;
    if (enableBtn) {
      enableBtn.textContent = "Sound ON";
      enableBtn.classList.add("is-sound-on");
    }
    if (muteBtn) muteBtn.textContent = "Mute";
    playClickChime(580);
    showToast("Ambient studio audio enabled");
  };

  const muteSound = () => {
    if (masterGain && audioCtx) {
      masterGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.15);
    }
    soundEnabled = false;
    if (enableBtn) {
      enableBtn.textContent = "Enable Sound";
      enableBtn.classList.remove("is-sound-on");
    }
    if (muteBtn) muteBtn.textContent = "Continue Muted";
  };

  enableBtn?.addEventListener("click", () => {
    if (soundEnabled) muteSound();
    else startSound();
  });
  muteBtn?.addEventListener("click", muteSound);
}

function playClickChime(freq = 520) {
  if (!soundEnabled || !audioCtx) return;
  const osc = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  g.gain.setValueAtTime(0.035, audioCtx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.18);
  osc.connect(g);
  g.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.2);
}

// ============================================================================
// 12. MODALS: CASE STUDY LIGHTBOX & DIRECT WHATSAPP BEST-DEAL QUOTE FORM
// ============================================================================
function initModals() {
  const projectModal = document.getElementById("projectModal");
  const quoteModal = document.getElementById("quoteModal");

  const closeAll = () => {
    if (projectModal) projectModal.hidden = true;
    if (quoteModal) quoteModal.hidden = true;
    if (lenis) lenis.start();
  };

  document.getElementById("closeProjectModal")?.addEventListener("click", closeAll);
  document.getElementById("closeQuoteModal")?.addEventListener("click", closeAll);

  [projectModal, quoteModal].forEach((m) => {
    m?.addEventListener("click", (e) => {
      if (e.target === m) closeAll();
    });
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAll();
  });

  document.getElementById("openQuoteBtn")?.addEventListener("click", () => openQuoteModal());
  document.getElementById("bookGrandEntryBtn")?.addEventListener("click", () => openQuoteModal("Grand Welcome Entry"));
  document.getElementById("finaleWhatsAppBtn")?.addEventListener("click", () => openQuoteModal());
  document.getElementById("openArchiveModalBtn")?.addEventListener("click", () => openProjectModal(WORKS_PORTFOLIO[activeWorkIndex]));
  document.getElementById("servicesArchiveBtn")?.addEventListener("click", () => openProjectModal(WORKS_PORTFOLIO[3]));

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-book-service]");
    if (btn) openQuoteModal(btn.dataset.bookService);
  });

  document.getElementById("quoteForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const name = String(fd.get("name") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    const service = String(fd.get("service") || "Wedding Planners").trim();
    const date = String(fd.get("date") || "Flexible Date").trim();
    const notes = String(fd.get("notes") || "").trim();

    const msg =
      `Hello RAJ'S EVENTS!%0A` +
      `Name: ${encodeURIComponent(name)}%0A` +
      `Phone: ${encodeURIComponent(phone)}%0A` +
      `Specialization: ${encodeURIComponent(service)}%0A` +
      `Event Date: ${encodeURIComponent(date)}%0A` +
      (notes ? `Vision / Details: ${encodeURIComponent(notes)}%0A` : "") +
      `Please share your best deal!`;

    window.open(`${CLIENT_INFO.whatsappUrl}?text=${msg}`, "_blank", "noopener,noreferrer");
    closeAll();
    showToast("Opening WhatsApp chat with Raj's Events (+91 74116 37807)");
  });
}

function openProjectModal(work) {
  const modal = document.getElementById("projectModal");
  if (!modal || !work) return;
  document.getElementById("pmImg").src = work.image;
  document.getElementById("pmImg").alt = work.title;
  document.getElementById("pmKicker").textContent = `${work.date} · ${work.tag}`;
  document.getElementById("pmTitle").textContent = work.title;
  document.getElementById("pmOverview").textContent = work.overview;
  document.getElementById("pmHighlights").innerHTML = work.highlights.map((h) => `<li>${h}</li>`).join("");

  const bookBtn = document.getElementById("pmBookBtn");
  if (bookBtn) {
    bookBtn.onclick = () => {
      modal.hidden = true;
      openQuoteModal(work.service);
    };
  }
  modal.hidden = false;
  if (lenis) lenis.stop();
  playClickChime(600);
}

function openQuoteModal(presetService = "") {
  const modal = document.getElementById("quoteModal");
  const sel = document.getElementById("quoteServiceSelect");
  if (presetService && sel) {
    for (const opt of sel.options) {
      if (opt.value.toLowerCase() === presetService.toLowerCase()) {
        sel.value = opt.value;
        break;
      }
    }
  }
  if (modal) modal.hidden = false;
  if (lenis) lenis.stop();
  playClickChime(640);
}

let toastTimer = null;
function showToast(text) {
  const el = document.getElementById("toastBar");
  if (!el) return;
  el.textContent = text;
  el.classList.add("is-shown");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-shown"), 2800);
}
