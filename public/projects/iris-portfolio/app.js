// ============================================================================
// IRIS STUDIO — COMPLETE 9-PAGE DETERMINISTIC 3D CHOREOGRAPHY ENGINE
// Implements EVERY animation from the approved Master Blueprint:
//  - Page 0: Detaching "." -> Organic Sinusoidal Wave Orbit Preloader
//  - Page 1: Leica Optical Defocus-to-Sharp Focus Snap + Differential Parallax
//  - Page 2A->2B: Starry Night Opposing ABOUT/ME Split + 3D Portal Expansion
//  - Page 3: Horizontal Kinetic Runway + 0.45x Ghost Parallax + Velocity Shear
//  - Page 4: Three.js WebGL Curved S-Wave Ribbon + RGB Chromatic Aberration
//  - Page 5->6: Continuous 6-Card 3D Hexagonal Ring -> Vertical Perspective Drum
//  - Page 7: Expandable Carbon-Black Service Accordion Drawers
//  - Page 8: Matte Darkroom Obsidian LET'S TALK Reveal & Contact Modal
// ============================================================================

import {
  PROFILE,
  EXPERIENCE_CHAPTERS,
  PORTFOLIO_WORKS,
  SERVICES_LIST
} from "./iris-data.js";
import { createSWaveRibbon } from "./swave-webgl.js?v=2";

let lenis = null;
let swaveEngine = null;
let isDesktopPinned = false;
let preloaderDone = false;

// Read-only desktop GSAP ScrollTrigger sensors
const triggers = {
  about: null,
  experience: null,
  landing: null,
  projects: null
};

// Interactive drum & S-wave manual offsets
let drumManualOffset = 0;
let swaveManualOffset = 0;
let activeDrumIndex = 0;
let activeSwaveIndex = 0;
let prevExpX = 0;
let smoothExpVel = 0;

// ============================================================================
// 1. BOOTSTRAP
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  preloadImages();
  renderExperienceChapters();
  renderProjectsHexDrum();
  renderServicesAccordion();

  swaveEngine = createSWaveRibbon(document.getElementById("swaveCanvas"), PORTFOLIO_WORKS);
  initSWaveControls();
  initDrumDragInteraction();
  initHeroPointerParallax();
  initModals();
  initFooterReveal();
  initScrollEngine();
  initPreloaderOrbit();

  // Single unified 60fps render & deterministic state sync loop
  const tick = (timeSec) => {
    if (lenis && isDesktopPinned) lenis.raf(timeSec * 1000);
    syncAllStates();
    if (swaveEngine) swaveEngine.renderFrame();
  };

  if (window.gsap) {
    window.gsap.ticker.add(tick);
    window.gsap.ticker.lagSmoothing(0);
  } else {
    const raf = (ms) => {
      tick(ms / 1000);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }
});

// ============================================================================
// 2. EAGER IMAGE PRELOAD & RETRY GUARD
// ============================================================================
function preloadImages() {
  const urls = [
    "./assets/iris-portrait.webp?v=2",
    "./assets/starry-night-mono.webp",
    "./assets/spotlight-figure.webp",
    ...PORTFOLIO_WORKS.map((w) => w.image)
  ];
  urls.forEach((src) => {
    const img = new Image();
    img.decoding = "async";
    img.src = src;
    if (img.decode) img.decode().catch(() => {});
  });

  document.addEventListener(
    "error",
    (e) => {
      const el = e.target;
      if (el && el.tagName === "IMG" && !el.dataset.retried) {
        el.dataset.retried = "1";
        el.src = `${el.src.split("?")[0]}?r=1`;
      }
    },
    true
  );
}

// ============================================================================
// 3. PAGE 0 — DETACHING "." -> ORGANIC SINUSOIDAL WAVE ORBIT PRELOADER
// ============================================================================
function initPreloaderOrbit() {
  const gate = document.getElementById("irisPreloader");
  const wavePath = document.getElementById("preloaderWavePath");
  const periodEl = document.getElementById("preloaderPeriod");
  const dotA = document.getElementById("orbitDotStart");
  const dotB = document.getElementById("orbitDotEnd");
  const skipBtn = document.getElementById("preloaderSkipBtn");
  if (!gate || !wavePath) return;

  // Generate precise organic sinusoidal circular path matching Storyboard Page 0!
  const pts = [];
  const steps = 160;
  const cx = 160;
  const cy = 160;
  const baseR = 118;
  for (let i = 0; i <= steps; i++) {
    // Open slightly at bottom center (PI/2 ± 0.08 rad) for the two glowing endpoints
    const t = i / steps;
    const angle = Math.PI * 0.5 + 0.08 + t * (Math.PI * 2 - 0.16);
    const waveR = baseR + Math.sin(angle * 12) * 7.5;
    const x = cx + Math.cos(angle) * waveR;
    const y = cy + Math.sin(angle) * waveR;
    pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  wavePath.setAttribute("d", pts.join(" "));
  const totalLen = wavePath.getTotalLength();
  wavePath.style.strokeDasharray = `${totalLen}`;
  wavePath.style.strokeDashoffset = `${totalLen}`;

  const finishPreloader = () => {
    if (preloaderDone) return;
    preloaderDone = true;
    gate.classList.add("is-done");
    document.body.classList.remove("is-preloading");

    // Trigger Page 1 Leica Optical Defocus-to-Sharp Focus Snap!
    requestAnimationFrame(() => {
      document.getElementById("heroTypeStack")?.classList.add("is-focused");
      document.getElementById("heroPortraitWrap")?.classList.add("is-focused");
    });

    window.removeEventListener("wheel", finishPreloader);
    window.removeEventListener("touchstart", finishPreloader);
  };

  skipBtn?.addEventListener("click", finishPreloader);
  window.addEventListener("wheel", finishPreloader, { once: true, passive: true });
  window.addEventListener("touchstart", finishPreloader, { once: true, passive: true });

  const isMob = window.innerWidth <= 960;
  const TOTAL_MS = isMob ? 620 : 1080;
  const start = performance.now();
  setTimeout(finishPreloader, TOTAL_MS + 200);

  function animateOrbit(now) {
    if (preloaderDone) return;
    const p = Math.min(1, (now - start) / TOTAL_MS);

    if (p < 0.14) {
      // Period sits solidly attached
      periodEl?.classList.remove("is-detached");
      wavePath.style.strokeDashoffset = `${totalLen}`;
      if (dotA) dotA.style.opacity = "0";
      if (dotB) dotB.style.opacity = "0";
    } else if (p < 0.66) {
      // Period detaches -> sinusoidal orbit traces smoothly 360° around IRIS!
      periodEl?.classList.add("is-detached");
      const dp = (p - 0.14) / 0.52;
      const ease = 1 - Math.pow(1 - dp, 2.5);
      wavePath.style.strokeDashoffset = `${(totalLen * (1 - ease)).toFixed(1)}`;
      if (dotA) dotA.style.opacity = String(Math.min(1, dp * 2));
      if (dotB) dotB.style.opacity = String(Math.max(0, (dp - 0.72) * 3.5));
    } else if (p < 0.88) {
      // Orbit retracts cleanly back into the trailing period "."
      const rp = (p - 0.66) / 0.22;
      wavePath.style.strokeDashoffset = `${(-totalLen * rp).toFixed(1)}`;
      if (dotA) dotA.style.opacity = String(1 - rp);
      if (dotB) dotB.style.opacity = String(1 - rp);
    } else {
      periodEl?.classList.remove("is-detached");
      wavePath.style.opacity = "0";
    }

    if (p < 1) requestAnimationFrame(animateOrbit);
    else finishPreloader();
  }

  requestAnimationFrame(animateOrbit);
}

// ============================================================================
// 4. DOM BUILDERS (EXPERIENCE, HEX/DRUM PROJECTS, SERVICES ACCORDION)
// ============================================================================
function renderExperienceChapters() {
  const track = document.getElementById("expRunwayTrack");
  if (!track) return;

  track.innerHTML = EXPERIENCE_CHAPTERS.map(
    (ch) => `
      <article class="exp-slide" data-exp-id="${ch.id}">
        <div class="exp-slide-inner">
          <span class="exp-slide-pill">${ch.pill}</span>
          <h2 class="exp-slide-title">${ch.titleLine1}<br />${ch.titleLine2}</h2>
          <p class="exp-slide-summary">${ch.summary}</p>
          <div class="exp-milestones">
            ${ch.milestones
              .map(
                (m) => `
                  <div class="exp-ms-item">
                    <strong>${m.label}</strong>
                    <p>${m.text}</p>
                  </div>
                `
              )
              .join("")}
          </div>
        </div>
      </article>
    `
  ).join("");

  // Interactive LEARNING / FREELANCE pill jumps
  const jumpToChapter = (chapterIndex) => {
    const tr = triggers.experience;
    if (isDesktopPinned && tr) {
      const ratio = chapterIndex / (EXPERIENCE_CHAPTERS.length - 1);
      const dest = tr.start + ratio * (tr.end - tr.start);
      if (lenis) lenis.scrollTo(dest, { duration: 0.9 });
      else window.scrollTo({ top: dest, behavior: "smooth" });
    } else {
      const sec = document.getElementById("page-experience");
      if (!sec) return;
      const top = sec.offsetTop + (chapterIndex / (EXPERIENCE_CHAPTERS.length - 1)) * (sec.offsetHeight - window.innerHeight);
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  document.getElementById("expTabLearning")?.addEventListener("click", () => jumpToChapter(0));
  document.getElementById("expTabFreelance")?.addEventListener("click", () => jumpToChapter(2));
}

function renderProjectsHexDrum() {
  const stage = document.getElementById("worksMorphStage");
  const idxNav = document.getElementById("projectsIndexNav");
  if (!stage || !idxNav) return;

  stage.innerHTML = PORTFOLIO_WORKS.map(
    (w, i) => `
      <article class="morph-case-card" data-case-idx="${i}" tabindex="0" role="button" aria-label="Open ${w.name} case study">
        <img src="${w.image}" alt="${w.name} — ${w.subtitle}" decoding="async" />
        <span class="morph-card-label">${w.num} / ${w.upper}</span>
      </article>
    `
  ).join("");

  idxNav.innerHTML = PORTFOLIO_WORKS.map(
    (w, i) => `
      <button type="button" class="proj-idx-btn ${i === 0 ? "is-active" : ""}" data-jump-case="${i}">
        <span>${w.num}</span><span>${w.name}</span>
      </button>
    `
  ).join("");

  stage.querySelectorAll(".morph-case-card").forEach((card) => {
    const idx = Number(card.dataset.caseIdx);
    card.addEventListener("click", () => openCaseModal(PORTFOLIO_WORKS[idx]));
  });

  idxNav.querySelectorAll(".proj-idx-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = Number(btn.dataset.jumpCase);
      spinDrumToIndex(target);
    });
  });

  document.getElementById("drumPrevBtn")?.addEventListener("click", () => {
    spinDrumToIndex((activeDrumIndex - 1 + PORTFOLIO_WORKS.length) % PORTFOLIO_WORKS.length);
  });
  document.getElementById("drumNextBtn")?.addEventListener("click", () => {
    spinDrumToIndex((activeDrumIndex + 1) % PORTFOLIO_WORKS.length);
  });
}

function spinDrumToIndex(idx) {
  const tr = triggers.projects;
  if (isDesktopPinned && tr) {
    // Jump cleanly into Phase 6 Drum range (p = 0.56 -> 0.98) at exact face index!
    const drumRatio = idx / Math.max(1, PORTFOLIO_WORKS.length - 1);
    const targetP = 0.56 + drumRatio * 0.41;
    const dest = tr.start + targetP * (tr.end - tr.start);
    drumManualOffset = 0;
    if (lenis) lenis.scrollTo(dest, { duration: 0.85 });
    else window.scrollTo({ top: dest, behavior: "smooth" });
  } else {
    drumManualOffset = idx - activeDrumIndex + drumManualOffset;
  }
}

function renderServicesAccordion() {
  const wrap = document.getElementById("servicesAccordion");
  if (!wrap) return;

  // Row 3 (index 2: LANDING PAGE DESIGN) defaults expanded in solid carbon-black matching Storyboard Page 7!
  wrap.innerHTML = SERVICES_LIST.map(
    (s, i) => `
      <article class="svc-drawer ${i === 2 ? "is-open" : ""}" data-svc-idx="${i}">
        <button type="button" class="svc-drawer-head" aria-expanded="${i === 2}">
          <span class="svc-num">${s.num}</span>
          <span class="svc-name">${s.title}</span>
          <span class="svc-plus" aria-hidden="true">+</span>
        </button>
        <div class="svc-drawer-body">
          <div class="svc-drawer-body-inner">
            <div class="svc-drawer-content">
              <p class="svc-desc">${s.desc}</p>
              <div class="svc-foot-row">
                <span class="svc-deliverables">DELIVERABLES: ${s.deliverables}</span>
                <button type="button" class="svc-inquire-btn" data-inquire-service="${s.title}">INQUIRE NOW &nearr;</button>
              </div>
            </div>
          </div>
        </div>
      </article>
    `
  ).join("");

  wrap.querySelectorAll(".svc-drawer-head").forEach((head) => {
    head.addEventListener("click", () => {
      const parent = head.closest(".svc-drawer");
      const wasOpen = parent.classList.contains("is-open");
      wrap.querySelectorAll(".svc-drawer").forEach((d) => {
        d.classList.remove("is-open");
        d.querySelector(".svc-drawer-head")?.setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        parent.classList.add("is-open");
        head.setAttribute("aria-expanded", "true");
      }
    });
  });
}

// ============================================================================
// 5. PAGE 4 S-WAVE CONTROLS & PAGE 6 DRUM POINTER DRAG INTERACTION
// ============================================================================
function initSWaveControls() {
  const wrap = document.getElementById("swaveWrap");
  const stepSwave = (dir) => {
    swaveManualOffset += dir;
  };

  document.getElementById("swavePrevBtn")?.addEventListener("click", () => stepSwave(-1));
  document.getElementById("swaveNextBtn")?.addEventListener("click", () => stepSwave(1));
  document.getElementById("swaveInspectBtn")?.addEventListener("click", () => openCaseModal(PORTFOLIO_WORKS[activeSwaveIndex]));
  document.getElementById("swaveOpenCaseBtn")?.addEventListener("click", () => openCaseModal(PORTFOLIO_WORKS[activeSwaveIndex]));

  // Horizontal thumb swipe on mobile S-wave canvas
  if (wrap) {
    let sx = 0;
    let sy = 0;
    wrap.addEventListener(
      "touchstart",
      (e) => {
        if (!e.touches[0]) return;
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
      },
      { passive: true }
    );
    wrap.addEventListener(
      "touchend",
      (e) => {
        if (!e.changedTouches[0]) return;
        const dx = e.changedTouches[0].clientX - sx;
        const dy = e.changedTouches[0].clientY - sy;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          stepSwave(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }
}

function initDrumDragInteraction() {
  const stage = document.getElementById("worksMorphStage");
  if (!stage) return;

  let dragging = false;
  let lastY = 0;
  stage.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "touch") return;
    dragging = true;
    lastY = e.clientY;
  });
  window.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dy = e.clientY - lastY;
    lastY = e.clientY;
    drumManualOffset -= dy * 0.008;
  });
  window.addEventListener("pointerup", () => {
    dragging = false;
  });
}

function initHeroPointerParallax() {
  const portrait = document.getElementById("heroPortraitWrap");
  const stack = document.getElementById("heroTypeStack");
  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch" || !preloaderDone || window.scrollY > window.innerHeight * 0.8) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      if (portrait) portrait.style.transform = `translate3d(calc(-50% + ${(nx * 10).toFixed(1)}px), ${(ny * 6).toFixed(1)}px, 0)`;
      if (stack) stack.style.transform = `translate3d(${(-nx * 12).toFixed(1)}px, ${(-ny * 6).toFixed(1)}px, 0)`;
    },
    { passive: true }
  );
}

// ============================================================================
// 6. SCROLL ENGINE (DESKTOP LENIS + PIN SENSORS vs MOBILE 60HZ NATIVE STICKY)
// ============================================================================
function initScrollEngine() {
  const isFineDesktop = window.innerWidth > 960 && (!window.matchMedia || window.matchMedia("(pointer: fine)").matches);

  if (window.Lenis && isFineDesktop) {
    lenis = new window.Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false
    });
    if (window.ScrollTrigger) {
      lenis.on("scroll", window.ScrollTrigger.update);
    }
  }

  // Exact top-nav anchor jump targeting clean pin starts
  document.querySelectorAll("[data-scroll-to]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const sel = el.getAttribute("data-scroll-to");
      if (!sel) return;
      let dest = null;
      if (sel === "#page-home") {
        dest = 0;
      } else if (isDesktopPinned) {
        if (sel === "#page-about" && triggers.about) dest = triggers.about.start + (triggers.about.end - triggers.about.start) * 0.65;
        else if (sel === "#page-experience" && triggers.experience) dest = triggers.experience.start + 60;
        else if (sel === "#page-landing-pages" && triggers.landing) dest = triggers.landing.start + (triggers.landing.end - triggers.landing.start) * 0.25;
        else if (sel === "#page-projects" && triggers.projects) dest = triggers.projects.start + 40;
      }

      if (dest !== null) {
        if (lenis && isDesktopPinned) lenis.scrollTo(dest, { duration: 0.95 });
        else window.scrollTo({ top: dest, behavior: "smooth" });
        return;
      }
      const target = document.querySelector(sel);
      if (!target) return;
      if (lenis && isDesktopPinned) lenis.scrollTo(target, { duration: 0.95 });
      else target.scrollIntoView({ behavior: "smooth" });
    });
  });

  if (!window.gsap || !window.ScrollTrigger) return;
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true, limitCallbacks: true });

  const mm = gsap.matchMedia();
  mm.add("(min-width: 961px)", () => {
    isDesktopPinned = true;
    triggers.about = ScrollTrigger.create({ trigger: "#page-about", pin: true, start: "top top", end: "+=1650", anticipatePin: 1 });
    triggers.experience = ScrollTrigger.create({ trigger: "#page-experience", pin: true, start: "top top", end: "+=2050", anticipatePin: 1 });
    triggers.landing = ScrollTrigger.create({ trigger: "#page-landing-pages", pin: true, start: "top top", end: "+=2200", anticipatePin: 1 });
    triggers.projects = ScrollTrigger.create({ trigger: "#page-projects", pin: true, start: "top top", end: "+=3100", anticipatePin: 1 });
    return () => {
      isDesktopPinned = false;
      Object.keys(triggers).forEach((k) => (triggers[k] = null));
    };
  });

  mm.add("(max-width: 960px)", () => {
    isDesktopPinned = false;
    Object.keys(triggers).forEach((k) => (triggers[k] = null));
  });
}

// ============================================================================
// 7. PURE DETERMINISTIC SINGLE-SOURCE-OF-TRUTH VISUAL STATE MACHINE
// ============================================================================
const D = {};
function dom() {
  if (!D.init) {
    D.init = true;
    D.header = document.getElementById("siteHeader");
    D.navLinks = Array.from(document.querySelectorAll(".nav-pill a"));

    D.home = document.getElementById("page-home");
    D.heroStack = document.getElementById("heroTypeStack");
    D.heroPortrait = document.getElementById("heroPortraitWrap");

    D.about = document.getElementById("page-about");
    D.starry = document.getElementById("starryBackdrop");
    D.aboutBox = document.getElementById("aboutPortalBox");
    D.spotlight = document.getElementById("spotlightScene");
    D.aboutBio = document.getElementById("aboutBioOverlay");
    D.splitAbout = document.getElementById("splitAbout");
    D.splitMe = document.getElementById("splitMe");
    D.aboutFoot = document.getElementById("aboutOuterFoot");

    D.exp = document.getElementById("page-experience");
    D.expTrack = document.getElementById("expRunwayTrack");
    D.expGhostTop = document.querySelector(".exp-ghost-top");
    D.expGhostBot = document.querySelector(".exp-ghost-bottom");
    D.expFill = document.getElementById("expProgressFill");
    D.expCrumb = document.getElementById("expBreadcrumb");
    D.expTabL = document.getElementById("expTabLearning");
    D.expTabF = document.getElementById("expTabFreelance");
    D.expTitles = Array.from(document.querySelectorAll(".exp-slide-title"));

    D.landing = document.getElementById("page-landing-pages");
    D.featuredTag = document.getElementById("featuredIntroTag");
    D.landingAnchor = document.getElementById("landingAnchorTitle");
    D.swaveTitle = document.getElementById("swaveTitle");
    D.swaveSub = document.getElementById("swaveSub");
    D.swaveTopIdx = document.getElementById("swaveTopIdx");

    D.projects = document.getElementById("page-projects");
    D.hexHub = document.getElementById("hexCenterHub");
    D.hexBottom = document.getElementById("hexBottomMeta");
    D.drumLeft = document.getElementById("drumLeftTitle");
    D.drumName = document.getElementById("drumActiveName");
    D.drumMeta = document.getElementById("drumActiveMeta");
    D.drumPill = document.getElementById("drumBottomPill");
    D.morphCards = Array.from(document.querySelectorAll(".morph-case-card"));
    D.projIdxBtns = Array.from(document.querySelectorAll(".proj-idx-btn"));

    D.services = document.getElementById("page-services");
    D.contact = document.getElementById("page-contact");
    D.contactPanel = document.getElementById("contactPanel");
  }
  return D;
}

function readProgress(key, el) {
  const tr = triggers[key];
  const r = el ? el.getBoundingClientRect() : null;
  const vh = window.innerHeight || 1;
  if (isDesktopPinned && tr) {
    return { p: tr.progress, inView: tr.isActive || (r && r.top < vh && r.bottom > 0), rect: r };
  }
  if (!r) return { p: 0, inView: false, rect: null };
  const scrollable = Math.max(1, r.height - vh);
  const p = Math.max(0, Math.min(1, -r.top / scrollable));
  return { p, inView: r.top < vh && r.bottom > 0, rect: r };
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / Math.max(0.0001, edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function syncAllStates() {
  const d = dom();
  const vh = window.innerHeight || 1;
  const vw = window.innerWidth || 1;

  // 1. Page 1 Differential Vertical Parallax Peel (Hero -> Page 2A)
  if (d.home && preloaderDone) {
    const hr = d.home.getBoundingClientRect();
    if (hr.bottom > 0 && hr.top < vh) {
      const scrolled = Math.max(0, -hr.top);
      if (scrolled > 2) {
        if (d.heroStack) d.heroStack.style.transform = `translate3d(0, ${(-scrolled * 0.34).toFixed(1)}px, 0)`;
        if (d.heroPortrait) d.heroPortrait.style.transform = `translate3d(-50%, ${(scrolled * 0.16).toFixed(1)}px, 0)`;
      }
    }
  }

  // 2. Page 2A -> 2B About Me: Starry Night Opposing Split + 3D Portal Expansion!
  const sAbout = readProgress("about", d.about);
  if (d.aboutBox && sAbout.inView) {
    const p = sAbout.p;
    const splitP = smoothstep(0.04, 0.34, p);
    const expandP = smoothstep(0.10, 0.56, p);
    const bioP = smoothstep(0.50, 0.72, p);

    // Opposing horizontal split: ABOUT <- left | right -> ME
    if (d.splitAbout) {
      d.splitAbout.style.transform = `translate3d(${(-splitP * 54).toFixed(2)}vw, 0, 0)`;
      d.splitAbout.style.opacity = String((1 - splitP * 1.15).toFixed(3));
    }
    if (d.splitMe) {
      d.splitMe.style.transform = `translate3d(${(splitP * 54).toFixed(2)}vw, 0, 0)`;
      d.splitMe.style.opacity = String((1 - splitP * 1.15).toFixed(3));
    }

    // Portal expansion from vertical obsidian card -> wide darkroom frame
    const startW = vw <= 960 ? 64 : 26;
    const endW = vw <= 960 ? 94 : 91;
    const startH = vw <= 960 ? 52 : 64;
    const endH = vw <= 960 ? 84 : 84;
    d.aboutBox.style.width = `${(startW + (endW - startW) * expandP).toFixed(2)}vw`;
    d.aboutBox.style.height = `${(startH + (endH - startH) * expandP).toFixed(2)}vh`;

    if (d.starry) {
      d.starry.style.transform = `scale(${(1.05 - expandP * 0.05).toFixed(4)})`;
      d.starry.style.opacity = String((1 - expandP * 0.88).toFixed(3));
    }
    if (d.spotlight) {
      d.spotlight.style.opacity = String((0.26 + expandP * 0.74).toFixed(3));
    }
    if (d.aboutBio) {
      d.aboutBio.style.opacity = String(bioP.toFixed(3));
      d.aboutBio.style.transform = `translate3d(0, ${((1 - bioP) * 16).toFixed(1)}px, 0)`;
      d.aboutBio.classList.toggle("is-interactive", bioP > 0.5);
    }
    if (d.aboutFoot) {
      d.aboutFoot.style.opacity = String(bioP.toFixed(3));
    }
  }

  // 3. Page 3 Experience: Pinned Horizontal Kinetic Runway + 0.45x Ghost Parallax + Velocity Echo!
  const sExp = readProgress("experience", d.exp);
  if (d.expTrack && sExp.inView) {
    const p = sExp.p;
    const maxShiftVw = (EXPERIENCE_CHAPTERS.length - 1) * 100;
    const targetX = -p * maxShiftVw;

    // Velocity-driven subtle horizontal shear & directional ghost shadow
    const rawVel = targetX - prevExpX;
    prevExpX = targetX;
    smoothExpVel += (rawVel - smoothExpVel) * 0.22;
    const clampedSkew = Math.max(-5.5, Math.min(5.5, smoothExpVel * 1.4));
    const echoPx = Math.max(-14, Math.min(14, smoothExpVel * 3.8));

    d.expTrack.style.transform = `translate3d(${targetX.toFixed(2)}vw, 0, 0) skewX(${clampedSkew.toFixed(2)}deg)`;
    d.expTitles.forEach((t) => {
      t.style.textShadow = Math.abs(echoPx) > 0.6 ? `${echoPx.toFixed(1)}px 0 0 rgba(255,255,255,0.22)` : "none";
    });

    if (d.expGhostTop) d.expGhostTop.style.transform = `translate3d(${(-p * 34).toFixed(2)}vw, 0, 0)`;
    if (d.expGhostBot) d.expGhostBot.style.transform = `translate3d(${(-p * 44).toFixed(2)}vw, 0, 0)`;
    if (d.expFill) d.expFill.style.width = `${(p * 100).toFixed(1)}%`;

    const chIdx = Math.min(EXPERIENCE_CHAPTERS.length - 1, Math.round(p * (EXPERIENCE_CHAPTERS.length - 1)));
    const ch = EXPERIENCE_CHAPTERS[chIdx];
    if (ch && d.expCrumb) d.expCrumb.textContent = ch.breadcrumb;
    const isFreelance = ch && ch.tab === "FREELANCE";
    d.expTabL?.classList.toggle("is-active", !isFreelance);
    d.expTabF?.classList.toggle("is-active", isFreelance);
  }

  // 4. Page 4 Landing Pages: Three.js WebGL Curved S-Wave Ribbon!
  const sLand = readProgress("landing", d.landing);
  if (swaveEngine) {
    swaveEngine.state.active = sLand.inView;
    if (sLand.inView) {
      const p = sLand.p;
      const introMix = smoothstep(0.0, 0.18, p);
      if (d.featuredTag) d.featuredTag.style.opacity = String((1 - introMix).toFixed(3));
      if (d.landingAnchor) d.landingAnchor.style.opacity = String(introMix.toFixed(3));

      const basePos = Math.max(0, (p - 0.12) / 0.88) * (PORTFOLIO_WORKS.length - 1);
      swaveEngine.state.targetWaveMix = introMix;
      swaveEngine.state.targetScrollPos = basePos + swaveManualOffset;

      const idx = swaveEngine.getActiveIndex();
      if (idx !== activeSwaveIndex) {
        activeSwaveIndex = idx;
        const w = PORTFOLIO_WORKS[idx];
        if (w) {
          if (d.swaveTitle) d.swaveTitle.textContent = w.category;
          if (d.swaveSub) d.swaveSub.textContent = `${w.subtitle} · ${w.num} / 0${PORTFOLIO_WORKS.length}`;
          if (d.swaveTopIdx) d.swaveTopIdx.textContent = `${w.num} / 0${PORTFOLIO_WORKS.length}`;
        }
      }
    }
  }

  // 5 & 6. Pages 5 -> 6: Continuous 6-Card 3D Hexagonal Ring -> Vertical Perspective Tilt-Drum Morph!
  const sProj = readProgress("projects", d.projects);
  if (d.morphCards.length && sProj.inView) {
    const p = sProj.p;
    const total = d.morphCards.length;
    const isMob = vw <= 960;

    // Phase 5 (0.00 -> 0.34): Planar 60° Hexagonal Ring Spin
    // Morph (0.34 -> 0.54): Smooth 3D Un-Hinge & Drum Assembly
    // Phase 6 (0.54 -> 1.00): Interactive 3D Vertical Perspective Tilt-Drum
    const morph = smoothstep(0.34, 0.54, p);
    const hexSpin = (p / 0.34) * 42; // gentle orbital rotation in deg
    const drumScrollIdx = Math.max(0, (p - 0.54) / 0.44) * (total - 1) + drumManualOffset;

    const hexR = isMob ? Math.min(vw * 0.33, 145) : Math.min(vw * 0.185, vh * 0.30, 260);
    const hexScale = isMob ? 0.36 : 0.43;
    const drumRadius = isMob ? 230 : 340;

    d.morphCards.forEach((card, i) => {
      // Hexagon planar coordinates (60° spacing around WORKS '26)
      const hexDeg = i * 60 - 90 + hexSpin;
      const hexRad = (hexDeg * Math.PI) / 180;
      const hx = Math.cos(hexRad) * hexR;
      const hy = Math.sin(hexRad) * hexR;
      const hrz = hexDeg + 90;

      // Vertical 3D perspective drum coordinates (60° X-rotation steps)
      let delta = i - drumScrollIdx;
      while (delta > total / 2) delta -= total;
      while (delta < -total / 2) delta += total;

      const drumDeg = delta * 56;
      const drumRad = (drumDeg * Math.PI) / 180;
      const dx = 0;
      const dy = Math.sin(drumRad) * drumRadius;
      const dz = (Math.cos(drumRad) - 1) * drumRadius;
      const drx = -drumDeg * 0.85;
      const dScale = Math.max(0.76, 1 - Math.abs(delta) * 0.12);
      const dOpacity = Math.abs(delta) > 1.7 ? 0 : Math.max(0.28, 1 - Math.abs(delta) * 0.38);

      // Smooth 3D geometric interpolation between Hexagon (morph=0) & Vertical Drum (morph=1)!
      const x = hx * (1 - morph) + dx * morph;
      const y = hy * (1 - morph) + dy * morph;
      const z = dz * morph;
      const rx = drx * morph;
      const rz = hrz * (1 - morph);
      const sc = hexScale * (1 - morph) + dScale * morph;
      const op = 1 * (1 - morph) + dOpacity * morph;
      const zIdx = morph > 0.5 ? Math.round(20 - Math.abs(delta) * 6) : 10;

      card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rx.toFixed(1)}deg) rotateZ(${rz.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
      card.style.opacity = String(op.toFixed(3));
      card.style.zIndex = String(zIdx);
      card.style.pointerEvents = op > 0.4 ? "auto" : "none";
    });

    // Cross-fade Hexagon UI -> Vertical Drum UI cleanly during morph
    if (d.hexHub) {
      d.hexHub.style.opacity = String((1 - morph * 1.4).toFixed(3));
      d.hexHub.style.transform = `translate(-50%, -50%) scale(${(1 - morph * 0.2).toFixed(3)})`;
    }
    if (d.hexBottom) d.hexBottom.style.opacity = String(Math.max(0, 1 - morph * 1.6).toFixed(3));
    if (d.drumLeft) d.drumLeft.style.opacity = String(smoothstep(0.45, 0.62, p).toFixed(3));
    if (d.drumPill) d.drumPill.style.opacity = String(smoothstep(0.45, 0.62, p).toFixed(3));

    const roundedIdx = ((Math.round(drumScrollIdx) % total) + total) % total;
    if (roundedIdx !== activeDrumIndex) {
      activeDrumIndex = roundedIdx;
      const activeWork = PORTFOLIO_WORKS[roundedIdx];
      if (activeWork) {
        if (d.drumName) d.drumName.textContent = activeWork.upper;
        if (d.drumMeta) d.drumMeta.innerHTML = `CASE STUDY &mdash; ${activeWork.num}<br />${activeWork.year} / ARCHIVE`;
      }
      d.projIdxBtns.forEach((b, bi) => b.classList.toggle("is-active", bi === roundedIdx));
    }
  }

  // 7. Page 8 Footer Reveal Fallback
  if (d.contact && !d.contact.classList.contains("is-revealed")) {
    const cr = d.contact.getBoundingClientRect();
    if (cr.top < vh * 0.72) d.contact.classList.add("is-revealed");
  }

  // 8. Atomic Header Dark/Light Polarity & Active Nav Highlight (Exact Physical Overlap!)
  const aboutDark = !!(sAbout.rect && sAbout.rect.top <= 48 && sAbout.rect.bottom > 48);
  const expDark = !!(sExp.rect && sExp.rect.top <= 48 && sExp.rect.bottom > 48);
  const footerDark = !!(d.contactPanel && d.contactPanel.getBoundingClientRect().top <= 48);
  d.header?.classList.toggle("is-dark-hud", aboutDark || expDark || footerDark);

  let activeNav = "home";
  const sr = d.services ? d.services.getBoundingClientRect() : null;
  if (sr && sr.top <= vh * 0.45) activeNav = "services";
  else if (sProj.rect && sProj.rect.top <= vh * 0.45) activeNav = "projects";
  else if (sLand.rect && sLand.rect.top <= vh * 0.45) activeNav = "landing";
  else if (sExp.rect && sExp.rect.top <= vh * 0.45) activeNav = "experience";
  else if (sAbout.rect && sAbout.rect.top <= vh * 0.45) activeNav = "about";

  d.navLinks.forEach((a) => a.classList.toggle("is-active", a.dataset.nav === activeNav));
}

function initFooterReveal() {
  const el = document.getElementById("page-contact");
  if (!el) return;
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          el.classList.add("is-revealed");
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
  } else {
    el.classList.add("is-revealed");
  }
}

// ============================================================================
// 8. MODALS (CASE STUDY PREVIEW & DIRECT INQUIRY)
// ============================================================================
function initModals() {
  const caseModal = document.getElementById("caseModal");
  const contactModal = document.getElementById("contactModal");

  const closeAll = () => {
    if (caseModal) caseModal.hidden = true;
    if (contactModal) contactModal.hidden = true;
    if (lenis) lenis.start();
  };

  document.getElementById("closeCaseModal")?.addEventListener("click", closeAll);
  document.getElementById("closeContactModal")?.addEventListener("click", closeAll);
  [caseModal, contactModal].forEach((m) => {
    m?.addEventListener("click", (e) => {
      if (e.target === m) closeAll();
    });
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAll();
  });

  document.getElementById("aboutContactBtn")?.addEventListener("click", () => openContactModal());
  document.getElementById("servicesTopContactBtn")?.addEventListener("click", () => openContactModal());
  document.getElementById("openContactModalBtn")?.addEventListener("click", () => openContactModal());

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-inquire-service]");
    if (btn) openContactModal(btn.dataset.inquireService);
  });

  document.getElementById("inquiryForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const name = String(fd.get("name") || "").trim();
    const service = String(fd.get("service") || "Custom Project").trim();
    e.target.reset();
    closeAll();
    showToast(`Thank you, ${name} — IRIS Studio received your ${service} brief.`);
  });
}

function openCaseModal(work) {
  const modal = document.getElementById("caseModal");
  if (!modal || !work) return;
  document.getElementById("cmImg").src = work.image;
  document.getElementById("cmImg").alt = work.name;
  document.getElementById("cmKicker").textContent = `${work.num} / ${work.year} · ${work.category.toUpperCase()}`;
  document.getElementById("cmTitle").textContent = work.upper;
  document.getElementById("cmOverview").textContent = work.overview;
  document.getElementById("cmRole").textContent = work.role.toUpperCase();
  const liveLink = document.getElementById("cmLiveLink");
  if (liveLink) liveLink.href = work.liveUrl;

  const inqBtn = document.getElementById("cmInquireBtn");
  if (inqBtn) {
    inqBtn.onclick = () => {
      modal.hidden = true;
      openContactModal("3D Web Design");
    };
  }
  modal.hidden = false;
  if (lenis) lenis.stop();
}

function openContactModal(preset = "") {
  const modal = document.getElementById("contactModal");
  const sel = document.getElementById("inqServiceSelect");
  if (preset && sel) {
    for (const opt of sel.options) {
      if (opt.value.toLowerCase().includes(preset.toLowerCase().split(" ")[0])) {
        sel.value = opt.value;
        break;
      }
    }
  }
  if (modal) modal.hidden = false;
  if (lenis) lenis.stop();
}

let toastTimer = null;
function showToast(msg) {
  const t = document.getElementById("irisToast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("is-shown");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("is-shown"), 3200);
}
