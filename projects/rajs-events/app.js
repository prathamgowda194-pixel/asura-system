// ============================================================================
// RAJ'S EVENTS — VARIATION 2 FULL 8-PAGE CHOREOGRAPHY ENGINE
// Lenis Inertia Scroll + GSAP ScrollTrigger + Three.js WebGL2 FBO Refraction
// Matches Every Single Approved Storyboard Page (0–7) & Blueprint Animation!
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
let activeWorkIndex = 0;
let activeDivisionIndex = 0;
let worksScrollTrigger = null;
let audioCtx = null;
let masterGain = null;
let soundEnabled = false;
let preloaderFinished = false;
let manifestoTyped = false;

// ============================================================================
// 1. BOOTSTRAP
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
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
  initLenisAndScrollChoreography();
  initPreloaderSequence();

  // Single unified requestAnimationFrame / GSAP ticker render loop
  if (window.gsap) {
    window.gsap.ticker.add((time) => {
      if (lenis) lenis.raf(time * 1000);
      if (engine) engine.renderFrame();
      syncGimbalVisuals();
    });
    window.gsap.ticker.lagSmoothing(0);
  } else {
    const loop = (t) => {
      if (lenis) lenis.raf(t);
      if (engine) engine.renderFrame();
      syncGimbalVisuals();
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
});

// ============================================================================
// 2. PAGE 0 — LIQUID-CHROME MERCURY INFINITY -> FISHEYE -> CAUSTIC BURST
// ============================================================================
function initPreloaderSequence() {
  const gate = document.getElementById("preloaderGate");
  const canvas = document.getElementById("preloaderCanvas");
  const skipBtn = document.getElementById("preloaderSkipBtn");
  if (!gate || !canvas) return;

  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  const resize = () => {
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
  };
  resize();
  window.addEventListener("resize", resize);

  const start = performance.now();
  const TOTAL_MS = 1650; // Crisp cinematic sequence: CAD draw -> Mercury Infinity -> Fisheye -> Burst -> Hero Pullback!

  const finishPreloader = () => {
    if (preloaderFinished) return;
    preloaderFinished = true;
    gate.classList.add("is-done");
    document.body.classList.remove("is-preloading");

    // Trigger Page 1 Z-Axis Dolly Pull-Back Reveal (scale 1.85 -> 1.0!)
    if (engine && window.gsap) {
      window.gsap.fromTo(
        engine.params,
        { introScale: 1.78, prismScale: 1.24 },
        { introScale: 1.0, prismScale: 1.0, duration: 0.72, ease: "expo.out" }
      );
      window.gsap.fromTo(
        "#heroUpdatesFeed",
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.65, delay: 0.18, ease: "power3.out" }
      );
    } else if (engine) {
      engine.params.introScale = 1.0;
    }
  };

  skipBtn?.addEventListener("click", finishPreloader);

  function drawFrame(now) {
    if (preloaderFinished) return;
    const elapsed = now - start;
    const p = Math.min(1, elapsed / TOTAL_MS);

    const w = canvas.width;
    const h = canvas.height;
    const cx = w * 0.5;
    const cy = h * 0.505;
    const minSide = Math.min(w, h);
    ctx.clearRect(0, 0, w, h);

    // Phase A (0.0 -> 0.56): Liquid-Chrome Mercury Infinity Orb (∞) inside glass lens
    if (p < 0.56) {
      const a = Math.min(1, p / 0.28);
      const radius = minSide * (0.048 + a * 0.032);

      // Subtle optical refraction lens sphere behind infinity
      const lensGrad = ctx.createRadialGradient(cx - radius * 0.25, cy - radius * 0.25, radius * 0.1, cx, cy, radius * 1.45);
      lensGrad.addColorStop(0, `rgba(255,255,255,${0.26 * a})`);
      lensGrad.addColorStop(0.55, `rgba(180,200,255,${0.12 * a})`);
      lensGrad.addColorStop(0.86, `rgba(255,255,255,${0.48 * a})`);
      lensGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = lensGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.45, 0, Math.PI * 2);
      ctx.fill();

      // Chrome infinity figure-eight (∞)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(a, a);
      const rx = radius * 0.85;
      const ry = radius * 0.44;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const theta = (i / 80) * Math.PI * 2;
        const denom = 1 + Math.sin(theta) * Math.sin(theta);
        const x = (rx * Math.cos(theta)) / denom;
        const y = (ry * Math.sin(theta) * Math.cos(theta)) / denom;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();

      // Chromatic fringe under-stroke
      ctx.strokeStyle = "rgba(80, 120, 255, 0.58)";
      ctx.lineWidth = Math.max(5, radius * 0.28);
      ctx.stroke();

      // Metallic liquid-chrome stroke
      const chromeGrad = ctx.createLinearGradient(-rx, -ry, rx, ry);
      chromeGrad.addColorStop(0, "#FFFFFF");
      chromeGrad.addColorStop(0.35, "#94A3B8");
      chromeGrad.addColorStop(0.55, "#FFFFFF");
      chromeGrad.addColorStop(1, "#CBD5E1");
      ctx.strokeStyle = chromeGrad;
      ctx.lineWidth = Math.max(3, radius * 0.16);
      ctx.stroke();
      ctx.restore();
    }

    // Phase B (0.56 -> 0.84): Dark Fisheye Glass Sphere with Warm Halo & RGB Rim Dispersion
    else if (p < 0.84) {
      const b = (p - 0.56) / 0.28;
      const ease = 1 - Math.pow(1 - b, 3);
      const r = minSide * (0.08 + ease * 0.28);

      // Thick incandescent warm-white specular halo
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(4, 5, 10, 0.94)";
      ctx.fill();

      ctx.lineWidth = r * 0.16;
      ctx.strokeStyle = "rgba(255, 248, 244, 0.92)";
      ctx.shadowColor = "rgba(59, 130, 246, 0.78)";
      ctx.shadowBlur = r * 0.25;
      ctx.stroke();

      // Internal crosshair reticle inside dark fisheye glass
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.36)";
      ctx.lineWidth = 1.2 * dpr;
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.45, cy);
      ctx.lineTo(cx + r * 0.45, cy);
      ctx.moveTo(cx, cy - r * 0.45);
      ctx.lineTo(cx, cy + r * 0.45);
      ctx.stroke();
      ctx.restore();
    }

    // Phase C (0.84 -> 1.0): Chromatic Caustic Burst Punching Straight Into Page 1!
    else {
      const c = (p - 0.84) / 0.16;
      const r = minSide * (0.36 + c * 0.95);
      const grad = ctx.createRadialGradient(cx, cy, r * 0.12, cx, cy, r);
      grad.addColorStop(0, `rgba(255,255,255,${(1 - c * 0.35).toFixed(3)})`);
      grad.addColorStop(0.55, `rgba(216,224,255,${(0.75 * (1 - c * 0.5)).toFixed(3)})`);
      grad.addColorStop(0.8, `rgba(249,115,22,${(0.45 * (1 - c)).toFixed(3)})`);
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }

    if (p < 1) {
      requestAnimationFrame(drawFrame);
    } else {
      finishPreloader();
    }
  }

  requestAnimationFrame(drawFrame);
}

// ============================================================================
// 3. DOM BUILDERS (RULER, HERO UPDATES, WORKS COVERFLOW, SERVICES, ARCHIVE)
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
        <img src="${w.image}" alt="${w.title}" loading="eager" />
        <span class="work-flank-caption">${w.shortLabel}</span>
      </article>
    `
  ).join("");

  stage.querySelectorAll(".work-orbital-card").forEach((card) => {
    const idx = Number(card.dataset.workIdx);
    card.addEventListener("click", () => {
      if (idx === activeWorkIndex) {
        openProjectModal(WORKS_PORTFOLIO[idx]);
      } else {
        selectWork(idx, true);
      }
    });
  });

  document.getElementById("worksPrevBtn")?.addEventListener("click", () => {
    selectWork((activeWorkIndex - 1 + WORKS_PORTFOLIO.length) % WORKS_PORTFOLIO.length, true);
  });
  document.getElementById("worksNextBtn")?.addEventListener("click", () => {
    selectWork((activeWorkIndex + 1) % WORKS_PORTFOLIO.length, true);
  });

  layoutWorksCards(0, false);
}

function layoutWorksCards(targetIdx, syncScroll = false) {
  const cards = document.querySelectorAll(".work-orbital-card");
  const total = cards.length;
  const isMobile = window.innerWidth <= 960;
  const spreadX = isMobile ? window.innerWidth * 0.88 : Math.min(window.innerWidth * 0.41, 560);

  cards.forEach((card, i) => {
    // Circular orbital delta so BOTH left & right flanks always appear symmetrically around active card!
    let delta = ((i - targetIdx + total + Math.floor(total / 2)) % total) - Math.floor(total / 2);
    const absD = Math.abs(delta);
    const isCenter = i === targetIdx;
    card.classList.toggle("is-center", isCenter);

    const tx = delta * spreadX;
    const tz = isCenter ? 0 : -230 - (absD - 1) * 140;
    const ry = isCenter ? 0 : delta > 0 ? -30 : 30;
    const sc = isCenter ? 1 : Math.max(0.58, 0.72 - (absD - 1) * 0.1);
    const op = absD > 1 ? 0 : isCenter ? 1 : 0.82;

    if (window.gsap) {
      window.gsap.to(card, {
        x: tx,
        z: tz,
        rotateY: ry,
        scale: sc,
        opacity: op,
        zIndex: 10 - absD,
        duration: 0.65,
        ease: "power3.out",
        overwrite: "auto"
      });
    } else {
      card.style.transform = `translate3d(${tx}px, 0, ${tz}px) rotateY(${ry}deg) scale(${sc})`;
      card.style.opacity = op;
      card.style.zIndex = String(10 - absD);
    }
  });

  const item = WORKS_PORTFOLIO[targetIdx];
  if (item) {
    const meta = document.getElementById("worksMetaBlock");
    if (meta && window.gsap) {
      window.gsap.fromTo(
        meta,
        { y: 14, opacity: 0.15 },
        { y: 0, opacity: 1, duration: 0.42, ease: "power3.out", overwrite: "auto" }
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

    if (engine) {
      engine.params.cardTintHex = item.tintHex;
    }
  }

  if (syncScroll && worksScrollTrigger && lenis) {
    const prog = targetIdx / Math.max(1, WORKS_PORTFOLIO.length - 1);
    const dest = worksScrollTrigger.start + prog * (worksScrollTrigger.end - worksScrollTrigger.start);
    lenis.scrollTo(dest, { duration: 0.85 });
  }
}

function selectWork(idx, syncScroll = false) {
  if (idx === activeWorkIndex && !syncScroll) return;
  activeWorkIndex = idx;
  layoutWorksCards(idx, syncScroll);
  playClickChime(440 + idx * 45);
}

function renderServicesUI() {
  // All 9 Client Specializations rendered as crisp inline triggers (Exact Storyboard Page 5!)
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

  // Division switcher dots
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

  const img = document.getElementById("servicesStageImg");
  const badge = document.getElementById("servicesBadgeText");
  const heading = document.getElementById("servicesHeading");
  const ghost = document.getElementById("servicesGhostChar");

  if (img) {
    img.style.opacity = "0.2";
    setTimeout(() => {
      img.src = d.image;
      img.alt = d.title;
      img.style.opacity = "1";
    }, 150);
  }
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
        <img src="${item.image}" alt="${item.title}" loading="lazy" />
        <span>${item.title}</span>
      </a>
    `
  ).join("");
}

// ============================================================================
// 4. LENIS + GSAP SCROLLTRIGGER 8-PAGE CHOREOGRAPHY (EXACT BLUEPRINT!)
// ============================================================================
function initLenisAndScrollChoreography() {
  if (window.Lenis) {
    lenis = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4
    });
    if (window.ScrollTrigger) {
      lenis.on("scroll", window.ScrollTrigger.update);
    }
  }

  // Smooth anchor scrolling for top nav links
  document.querySelectorAll("[data-nav-target]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const sel = link.getAttribute("data-nav-target");
      const targetEl = sel ? document.querySelector(sel) : null;
      if (!targetEl) return;
      if (lenis) lenis.scrollTo(targetEl, { duration: 1.2 });
      else targetEl.scrollIntoView({ behavior: "smooth" });
    });
  });

  if (!window.gsap || !window.ScrollTrigger) return;
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);

  const hudHeader = document.getElementById("hudHeader");
  const hudGimbal = document.getElementById("hudGimbal");
  const hudRuler = document.getElementById("hudRuler");
  const hudAudio = document.getElementById("hudAudio");
  const rulerNeedle = document.getElementById("rulerNeedle");
  const rulerLabel = document.getElementById("rulerLabel");
  const heroUpdates = document.getElementById("heroUpdatesFeed");
  const parabolicWipe = document.getElementById("parabolicWipe");
  const chromaticTear = document.getElementById("chromaticTear");
  const chromaticSlit = document.getElementById("chromaticSlit");
  const chromaticSideTag = document.getElementById("chromaticSideTag");
  const manifestoShell = document.getElementById("manifestoShell");
  const exposureFlash = document.getElementById("exposureFlash");
  const entryPortal = document.getElementById("entryPortalFrame");
  const entryOverlay = document.getElementById("entryContentOverlay");

  // Continuous Scroll Ruler + Atomic HUD Light/Dark Polarity Guard
  const aboutSec = document.getElementById("page-about");
  const navLinks = document.querySelectorAll(".hud-nav a");

  const updateHUD = () => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    if (rulerNeedle) rulerNeedle.style.top = `${(ratio * 100).toFixed(2)}%`;

    // Check exact geometry of Page 4 White Manifesto (plus active Parabolic Wipe overlap!)
    let isLight = false;
    if (aboutSec) {
      const r = aboutSec.getBoundingClientRect();
      isLight = r.top <= 48 && r.bottom > 48;
    }
    hudHeader?.classList.toggle("is-light-hud", isLight);
    hudRuler?.classList.toggle("is-light-hud", isLight);
    hudAudio?.classList.toggle("is-light-hud", isLight);

    // Update active section indicator & left ruler label
    let labelText = "TOP";
    let activeNav = "hero";
    if (ratio < 0.16) {
      labelText = "TOP";
      activeNav = "hero";
    } else if (ratio < 0.42) {
      labelText = "WORKS";
      activeNav = "works";
    } else if (ratio < 0.62) {
      labelText = "ABOUT";
      activeNav = "about";
    } else if (ratio < 0.80) {
      labelText = "SERVICES";
      activeNav = "works";
    } else if (ratio < 0.92) {
      labelText = "ENTRY";
      activeNav = "entry";
    } else {
      labelText = "CLOSE";
      activeNav = "entry";
    }
    if (rulerLabel) rulerLabel.textContent = labelText;
    navLinks.forEach((a) => a.classList.toggle("is-active", a.dataset.section === activeNav));

    // Show Pointer Perspective gimbal on Hero & Works (matches Storyboard Pages 1 & 2!)
    hudGimbal?.classList.toggle("is-hidden-hud", ratio > 0.40);
    hudRuler?.classList.toggle("is-hidden-hud", ratio > 0.81);
  };
  window.addEventListener("scroll", updateHUD, { passive: true });
  updateHUD();

  const mm = gsap.matchMedia();

  // --------------------------------------------------------------------------
  // DESKTOP PINNED 3D CHOREOGRAPHY (PIN SECTIONS DIRECTLY — ZERO OVERLAP!)
  // --------------------------------------------------------------------------
  mm.add("(min-width: 961px)", () => {
    // PAGE 1: Hero RAJ'S -> WORKS Typographic Dissolve + Prism Iridescent Y-Spin
    ScrollTrigger.create({
      trigger: "#page-hero",
      pin: true,
      start: "top top",
      end: "+=1300",
      scrub: 0.45,
      anticipatePin: 1,
      onUpdate: (self) => {
        const p = self.progress;
        if (engine) {
          const ep = engine.params;
          ep.stripeIntensity = Math.max(0, 1 - p * 1.45);
          ep.heroTextOpacity = Math.max(0, 1 - p * 2.1);
          ep.heroTextScale = 1 + p * 0.22;
          ep.worksTextOpacity = Math.max(0, Math.min(1, (p - 0.36) * 2.4)) * Math.max(0, 1 - (p - 0.78) * 4.5);
          ep.servicesTextOpacity = 0;
          ep.emeraldMix = 0;
          ep.lilacMix = 0;
          ep.cardGlow = 0;
          ep.gridOpacity = 1;

          ep.prismOpacity = 1;
          ep.prismScale = 1.0 - p * 0.08;
          ep.prismPosY = -0.06;
          ep.prismPosZ = 0.55 - p * 0.65;
          ep.prismRotY = p * Math.PI * 1.15;
          ep.prismRotX = p * 0.14;
          ep.prismEmerald = 0;
          ep.prismDispersion = 0.022 + Math.sin(p * Math.PI) * 0.055;
          ep.prismTintMix = 0;
        }
        if (heroUpdates) {
          heroUpdates.style.opacity = String(Math.max(0, 1 - p * 2.8));
          heroUpdates.style.transform = `translate3d(0, ${(-p * 26).toFixed(1)}px, 0)`;
        }
      }
    });

    // PAGE 2: Pinned 3D Cylindrical Coverflow Works Showcase (5 Productions!)
    worksScrollTrigger = ScrollTrigger.create({
      trigger: "#page-works",
      pin: true,
      start: "top top",
      end: "+=2400",
      scrub: 0.5,
      anticipatePin: 1,
      onUpdate: (self) => {
        const p = self.progress;
        const targetIdx = Math.min(WORKS_PORTFOLIO.length - 1, Math.round(p * (WORKS_PORTFOLIO.length - 1)));
        if (targetIdx !== activeWorkIndex) {
          activeWorkIndex = targetIdx;
          layoutWorksCards(targetIdx, false);
        }
        if (engine) {
          const ep = engine.params;
          ep.stripeIntensity = 0;
          ep.heroTextOpacity = 0;
          ep.worksTextOpacity = 0;
          ep.servicesTextOpacity = 0;
          ep.emeraldMix = 0;
          ep.lilacMix = 0;
          ep.cardGlow = 1.0;
          ep.gridOpacity = 1.0;

          // Crystal prism peeks gracefully right behind the center card apex (Exact Storyboard Page 2!)
          ep.prismOpacity = 0.96;
          ep.prismScale = 0.92;
          ep.prismPosY = 0.44;
          ep.prismPosZ = -0.55;
          ep.prismRotY = p * Math.PI * 2.0;
          ep.prismRotX = 0.08;
          ep.prismEmerald = 0;
          ep.prismDispersion = 0.028;
          ep.prismTintMix = 0.35;
        }
      }
    });

    // PAGE 3: Pinned Emerald Matrix Crystal Prism Interlude + Curved Parabolic White Curtain Wipe (3 -> 4!)
    ScrollTrigger.create({
      trigger: "#page-emerald",
      pin: true,
      start: "top top",
      end: "+=1200",
      scrub: 0.45,
      anticipatePin: 1,
      onUpdate: (self) => {
        const p = self.progress;
        const emIn = Math.min(1, p * 4.5);
        const fill = document.getElementById("emeraldProgressFill");
        if (fill) fill.style.width = `${Math.round(p * 100)}%`;

        if (engine) {
          const ep = engine.params;
          ep.stripeIntensity = 0;
          ep.heroTextOpacity = 0;
          ep.worksTextOpacity = 0;
          ep.servicesTextOpacity = 0;
          ep.cardGlow = 0;
          ep.lilacMix = 0;
          ep.emeraldMix = emIn;
          ep.gridOpacity = 1;

          ep.prismOpacity = 1;
          ep.prismScale = 1.05;
          ep.prismPosY = 0.0;
          ep.prismPosZ = 0.45;
          ep.prismRotY = -0.32 + p * Math.PI * 1.45;
          ep.prismRotX = -0.10 + Math.sin(p * Math.PI) * 0.22;
          ep.prismEmerald = emIn;
          ep.prismDispersion = 0.032;
          ep.prismTintMix = 0;
        }

        // Final 28% of Page 3 pin: Curved 3D Parabolic White Curtain sweeps smoothly bottom-up into Page 4!
        if (parabolicWipe) {
          if (p > 0.72) {
            const wp = (p - 0.72) / 0.28;
            const yPct = 106 - wp * 114;
            parabolicWipe.style.transform = `translate3d(0, ${yPct.toFixed(2)}%, 0)`;
          } else {
            parabolicWipe.style.transform = "translate3d(0, 106%, 0)";
          }
        }
      },
      onLeave: () => {
        if (parabolicWipe) parabolicWipe.style.transform = "translate3d(0, 106%, 0)";
      },
      onLeaveBack: () => {
        if (parabolicWipe) parabolicWipe.style.transform = "translate3d(0, 106%, 0)";
      }
    });

    // PAGE 4: Pinned Pure White Black-Box Manifesto -> Blur Dissolve -> Rainbow Crystal Slit Tear (4 -> 5!)
    ScrollTrigger.create({
      trigger: "#page-about",
      pin: true,
      start: "top top",
      end: "+=1500",
      scrub: 0.45,
      anticipatePin: 1,
      onEnter: () => {
        if (parabolicWipe) parabolicWipe.style.transform = "translate3d(0, 106%, 0)";
        runManifestoTypewriter();
      },
      onEnterBack: () => {
        runManifestoTypewriter();
      },
      onUpdate: (self) => {
        const p = self.progress;
        if (engine) {
          engine.params.prismOpacity = 0;
          engine.params.emeraldMix = 0;
        }

        const embossed = document.getElementById("aboutEmbossedPrism");
        if (embossed) {
          embossed.style.transform = `translate(-50%, -50%) perspective(800px) rotateY(${(-10 + p * 26).toFixed(1)}deg)`;
        }

        if (manifestoShell) {
          if (p > 0.52) {
            const bp = Math.min(1, (p - 0.52) / 0.16);
            manifestoShell.style.opacity = String(1 - bp);
            manifestoShell.style.filter = `blur(${(bp * 12).toFixed(1)}px)`;
          } else {
            manifestoShell.style.opacity = "1";
            manifestoShell.style.filter = "none";
          }
        }

        if (chromaticTear && chromaticSlit && chromaticSideTag) {
          if (p > 0.62 && p < 0.98) {
            chromaticTear.style.visibility = "visible";
            const cp = (p - 0.62) / 0.36;
            if (cp < 0.38) {
              const sp = cp / 0.38;
              chromaticTear.style.opacity = String(Math.min(1, sp * 1.4));
              chromaticSlit.style.transform = `rotate(17deg) scaleX(${(0.35 + sp * 1.4).toFixed(2)})`;
              chromaticSlit.style.filter = "blur(0.8px) saturate(1.45)";
              chromaticSideTag.style.opacity = String(Math.sin(sp * Math.PI));
            } else {
              const ep = (cp - 0.38) / 0.62;
              const scaleX = 1.75 + Math.pow(ep, 2.2) * 145;
              const fadeOut = ep > 0.72 ? 1 - (ep - 0.72) / 0.28 : 1;
              chromaticTear.style.opacity = String(Math.max(0, fadeOut));
              chromaticSlit.style.transform = `rotate(${(17 - ep * 12).toFixed(1)}deg) scaleX(${scaleX.toFixed(1)})`;
              chromaticSlit.style.filter = `blur(${(1 + ep * 18).toFixed(1)}px) saturate(1.85)`;
              chromaticSideTag.style.opacity = "0";
            }
          } else {
            chromaticTear.style.opacity = "0";
            chromaticTear.style.visibility = "hidden";
          }
        }
      },
      onLeave: () => {
        if (chromaticTear) {
          chromaticTear.style.opacity = "0";
          chromaticTear.style.visibility = "hidden";
        }
      },
      onLeaveBack: () => {
        if (chromaticTear) {
          chromaticTear.style.opacity = "0";
          chromaticTear.style.visibility = "hidden";
        }
      }
    });

    // PAGE 5: Pinned Services Giant Marquee + 3D Split-Stage Division Scrub + Exposure Flash (5 -> 6)
    ScrollTrigger.create({
      trigger: "#page-services",
      pin: true,
      start: "top top",
      end: "+=1700",
      scrub: 0.5,
      anticipatePin: 1,
      onUpdate: (self) => {
        const p = self.progress;
        const targetDiv = Math.min(SERVICE_DIVISIONS.length - 1, Math.floor(p * SERVICE_DIVISIONS.length * 0.99));
        if (targetDiv !== activeDivisionIndex) {
          switchServiceDivision(targetDiv);
        }

        if (engine) {
          const ep = engine.params;
          ep.stripeIntensity = 0;
          ep.heroTextOpacity = 0;
          ep.worksTextOpacity = 0;
          ep.emeraldMix = 0;
          ep.cardGlow = 0;
          ep.prismOpacity = 0;
          ep.gridOpacity = 1;

          ep.servicesTextOpacity = 0.16 * (1 - Math.max(0, (p - 0.85) * 6));
          ep.servicesTextScale = 1.24 - Math.min(1, p * 3.5) * 0.24;
          ep.servicesTextX = 0.5 - p * 1.6;
          ep.lilacMix = p > 0.82 ? (p - 0.82) / 0.18 : 0;
        }

        const plane = document.getElementById("servicesPlane3D");
        if (plane) {
          const ry = 15 - p * 11;
          plane.style.transform = `rotateY(${ry.toFixed(2)}deg) rotateX(1.5deg)`;
        }

        if (exposureFlash) {
          if (p > 0.88) {
            const fp = (p - 0.88) / 0.12;
            exposureFlash.style.opacity = String(Math.sin(fp * Math.PI) * 0.62);
          } else {
            exposureFlash.style.opacity = "0";
          }
        }
      },
      onLeave: () => {
        if (exposureFlash) exposureFlash.style.opacity = "0";
      }
    });

    // PAGE 6: Pinned Floating 3D Portal -> 100% Full-Bleed "grand entry" (locks full bleed by p=0.55!)
    if (entryPortal) {
      ScrollTrigger.create({
        trigger: "#page-grand-entry",
        pin: true,
        start: "top top",
        end: "+=1400",
        scrub: 0.5,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          // Expand smoothly from p=0 -> p=0.55, then HOLD full-bleed 100% through p=1.0!
          const exp = Math.min(1, p / 0.55);
          const ease = 1 - Math.pow(1 - exp, 2.2);
          const sc = 0.48 + ease * 0.52;
          const xp = (1 - ease) * 16;
          const ry = (1 - ease) * -26;
          const br = (1 - ease) * 14;
          entryPortal.style.transform = `translate3d(${xp.toFixed(2)}%, 0, 0) scale(${sc.toFixed(4)}) rotateY(${ry.toFixed(2)}deg)`;
          entryPortal.style.borderRadius = `${br.toFixed(1)}px`;

          if (engine) {
            engine.params.servicesTextOpacity = 0;
            engine.params.prismOpacity = 0;
            engine.params.lilacMix = Math.max(0, 1 - exp * 1.4);
          }
          if (entryOverlay) {
            const textP = Math.max(0, Math.min(1, (p - 0.36) / 0.24));
            entryOverlay.style.opacity = String(textP);
            entryOverlay.style.transform = `translate3d(0, ${((1 - textP) * 22).toFixed(1)}px, 0)`;
          }
        }
      });
    }

    return () => {
      worksScrollTrigger = null;
    };
  });

  // Mobile fallback triggers — cleanly resets hero WebGL state so zero bleed occurs on mobile!
  mm.add("(max-width: 960px)", () => {
    const resetMobileHero = () => {
      if (!engine) return;
      const ep = engine.params;
      ep.stripeIntensity = 1;
      ep.heroTextOpacity = 1;
      ep.heroTextScale = 1;
      ep.worksTextOpacity = 0;
      ep.servicesTextOpacity = 0;
      ep.emeraldMix = 0;
      ep.lilacMix = 0;
      ep.cardGlow = 0;
      ep.gridOpacity = 1;
      ep.prismOpacity = 1;
      ep.prismScale = 1;
      ep.prismPosY = -0.04;
      ep.prismPosZ = 0.45;
      ep.prismRotY = 0;
      ep.prismRotX = 0;
      ep.prismEmerald = 0;
      ep.prismDispersion = 0.022;
      ep.prismTintMix = 0;
    };
    resetMobileHero();

    ScrollTrigger.create({
      trigger: "#page-hero",
      start: "top 60%",
      end: "bottom 40%",
      onEnter: resetMobileHero,
      onEnterBack: resetMobileHero
    });

    ScrollTrigger.create({
      trigger: "#page-works",
      start: "top 60%",
      end: "bottom 40%",
      onEnter: () => {
        if (engine) {
          engine.params.stripeIntensity = 0;
          engine.params.heroTextOpacity = 0;
          engine.params.worksTextOpacity = 0;
          engine.params.prismPosY = 0.52;
          engine.params.cardGlow = 0.85;
        }
      },
      onLeaveBack: resetMobileHero
    });

    ScrollTrigger.create({
      trigger: "#page-emerald",
      start: "top 65%",
      end: "bottom 35%",
      onEnter: () => {
        if (engine) {
          engine.params.emeraldMix = 1;
          engine.params.prismEmerald = 1;
          engine.params.prismOpacity = 1;
          engine.params.prismPosY = 0;
        }
      },
      onLeave: () => {
        if (engine) {
          engine.params.emeraldMix = 0;
          engine.params.prismEmerald = 0;
          engine.params.prismOpacity = 0;
        }
      },
      onLeaveBack: () => {
        if (engine) {
          engine.params.emeraldMix = 0;
          engine.params.prismEmerald = 0;
        }
      }
    });

    ScrollTrigger.create({
      trigger: "#page-about",
      start: "top 75%",
      once: true,
      onEnter: () => runManifestoTypewriter()
    });

    if (entryPortal) {
      entryPortal.style.transform = "none";
      entryPortal.style.borderRadius = "0px";
    }
    if (entryOverlay) {
      entryOverlay.style.opacity = "1";
      entryOverlay.style.transform = "none";
    }
  });

  // PAGE 7: Obsidian Curtain Finale — Staggered Vertical Curtain Drop + Triangle Glide Lock-In!
  gsap.from("#finaleCurtainLines i", {
    scaleY: 0,
    duration: 0.85,
    stagger: 0.05,
    ease: "power3.out",
    scrollTrigger: {
      trigger: "#page-finale",
      start: "top 82%",
      once: true
    }
  });

  gsap.from("#finaleTriangle", {
    xPercent: 45,
    y: 60,
    opacity: 0,
    duration: 0.95,
    ease: "expo.out",
    scrollTrigger: {
      trigger: "#page-finale",
      start: "top 84%",
      once: true
    }
  });

  gsap.from("#finaleCadBackdrop", {
    opacity: 0,
    scale: 0.92,
    duration: 1.0,
    ease: "power2.out",
    scrollTrigger: {
      trigger: "#page-finale",
      start: "top 80%",
      once: true
    }
  });

  gsap.from("#finaleContactCol > *", {
    y: 22,
    duration: 0.72,
    stagger: 0.08,
    ease: "power3.out",
    scrollTrigger: {
      trigger: "#page-finale",
      start: "top 84%",
      once: true
    }
  });
}

// Sequential Character-by-Character Terminal Typewriter Inside Growing Black Boxes (Page 4!)
function runManifestoTypewriter() {
  if (manifestoTyped) return;
  manifestoTyped = true;

  const lines = [
    document.getElementById("mLine1"),
    document.getElementById("mLine2"),
    document.getElementById("mLine3")
  ].filter(Boolean);

  let delay = 60;
  lines.forEach((el) => {
    const fullText = el.dataset.text || "";
    el.textContent = "";
    for (let c = 1; c <= fullText.length; c++) {
      const charDelay = delay;
      setTimeout(() => {
        el.textContent = fullText.slice(0, c);
      }, charDelay);
      delay += 22;
    }
    delay += 110;
  });

  setTimeout(() => {
    document.getElementById("aboutSubCaption")?.classList.add("is-visible");
  }, delay + 60);
}

// ============================================================================
// 5. POINTER PERSPECTIVE 3D GIMBAL & BACKDROP PARALLAX
// ============================================================================
function initPointerGimbal() {
  window.addEventListener("pointermove", (e) => {
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    if (engine) engine.setPointer(nx, ny);

    // Subtle atmospheric depth parallax on Page 6 Grand Entry dreamscape
    const entryImg = document.getElementById("entryBackdropImg");
    if (entryImg) {
      entryImg.style.transform = `translate3d(${(-nx * 14).toFixed(1)}px, ${(-ny * 9).toFixed(1)}px, 0)`;
    }
  });

  document.getElementById("resetGimbalBtn")?.addEventListener("click", () => {
    if (engine) engine.resetPointer();
    playClickChime(520);
    showToast("3D Pointer Perspective centered");
  });
}

function syncGimbalVisuals() {
  if (!engine) return;
  const { x, y } = engine.getPointer();
  const cross = document.getElementById("gimbalCrosshair");
  const eqX = document.getElementById("gimbalEqX");
  const eqY = document.getElementById("gimbalEqY");
  if (cross) cross.setAttribute("transform", `translate(${(x * 12).toFixed(1)}, ${(y * 12).toFixed(1)})`);
  if (eqX) eqX.setAttribute("ry", (11 + Math.abs(y) * 14).toFixed(1));
  if (eqY) eqY.setAttribute("rx", (11 + Math.abs(x) * 14).toFixed(1));
}

// ============================================================================
// 6. PAGE 6 SUBTLE RISING COLD-PYRO SPARKLE PARTICLES
// ============================================================================
function initPyroParticles() {
  const canvas = document.getElementById("pyroParticlesCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const resize = () => {
    canvas.width = canvas.offsetWidth || window.innerWidth;
    canvas.height = canvas.offsetHeight || window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);

  const sparks = Array.from({ length: 42 }, () => ({
    x: Math.random(),
    y: 0.62 + Math.random() * 0.38,
    vy: 0.0007 + Math.random() * 0.0014,
    vx: (Math.random() - 0.5) * 0.00045,
    size: 1.1 + Math.random() * 2.0,
    alpha: Math.random()
  }));

  function tick() {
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
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

// ============================================================================
// 7. WEB AUDIO API AMBIENT CINEMA SOUND ENGINE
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

      // Subtle architectural crystalline chord pad (D2 + A2 + E3)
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
// 8. MODALS: CASE STUDY LIGHTBOX & DIRECT WHATSAPP BEST-DEAL QUOTE FORM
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

  // Global triggers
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
