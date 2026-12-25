// ============================================================================
// RAJ'S EVENTS® — VARIATION 3 COBALT & ACID-LIME 3D SCROLL ENGINE
// Implements EVERY 30fps Animation from the INDIGO+ Reference Blueprint:
//  - Page 0: Acid-Lime Ribbon Preloader + Vertical Curtain Peel-Up Wipe
//  - Page 1: Line-Slot Masked Baseline Reveal, Pop-Art Wedge Burst, 3D Deck
//            Parallax & Magnetic Dual-Pill Hover Icon Swap
//  - Page 2->3: Glossy Cobalt Liquid Drip Ceiling, Shared-Element 4-Card Deck
//               -> 8-Card 360° Polar Starburst Explosion + Orbital Rotation
//  - Page 4: 5-Stage Masked Horizontal 3D Prop Carousel + Acid-Lime Pill Step
//  - Page 5: Progressive Word-by-Word Ink Illumination + Multi-Plane 3D Z-Tunnel
//  - Page 6: 3-Layer Sky-Occluded Curved Corner LED Rooftop Billboard + Review Flip
//  - Page 7: Organic Ribbon Stroke Draw + Monumental Edge-to-Edge Wordmark
// ============================================================================

import {
  CLIENT,
  EVENT_CARDS,
  DIFFERENCE_ROWS,
  TUNNEL_CARDS,
  BILLBOARD_SHOWCASE
} from "./data.js";

let lenis = null;
let isDesktopPinned = false;
let isTallPortraitDesktop = false;
let preloaderDone = false;

// Read-only GSAP ScrollTrigger progress sensors (Desktop only)
const sensors = {
  wheel: null,
  diff: null,
  tunnel: null,
  billboard: null
};

// Interactive overrides
let manualDiffRow = -1;
let activeDiffRow = 0;
let activeBillboardIdx = 0;
let manualBillboardLock = false;
let lastScrollY = 0;
let smoothScrollVel = 0;

// ============================================================================
// 1. BOOTSTRAP
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  preloadAssets();
  renderHeroDeck();
  renderPolarWheel();
  renderDifferenceRows();
  renderTunnelCards();
  renderBillboardReviews();
  initHeroPointerParallax();
  initMagneticCtaPhysics();
  initBillboardControls();
  initModalsAndForms();
  initNavigationLinks();
  initScrollArchitecture();
  initPreloaderCurtain();

  // Unified 60fps deterministic state loop (zero stuck transitions even under rapid fling!)
  const tick = (timeSec) => {
    if (lenis && isDesktopPinned) lenis.raf(timeSec * 1000);
    syncAllScrollStates();
  };

  if (window.gsap) {
    window.gsap.ticker.add(tick);
    window.gsap.ticker.lagSmoothing(0);
  } else {
    const loop = (ms) => {
      tick(ms / 1000);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
});

// ============================================================================
// 2. EAGER ASSET PRELOADING & RETRY GUARD
// ============================================================================
function preloadAssets() {
  const urls = [
    ...EVENT_CARDS.map((c) => c.image),
    "./assets/prop-01-playbook.webp",
    "./assets/rooftop-billboard-cutout.webp",
    ...BILLBOARD_SHOWCASE.filter((b) => !b.useNativeScreen).map((b) => b.image)
  ];

  urls.forEach((src) => {
    const im = new Image();
    im.decoding = "async";
    im.src = src;
    if (im.decode) im.decode().catch(() => {});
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
// 3. PAGE 0 — ACID-LIME PRELOADER CURTAIN PEEL-UP WIPE
// ============================================================================
function initPreloaderCurtain() {
  const gate = document.getElementById("rajsPreloader");
  const fill = document.getElementById("preloaderBarFill");
  const pctEl = document.getElementById("preloaderPct");
  const star = document.getElementById("preloaderStarburst");
  const skipBtn = document.getElementById("preloaderSkipBtn");
  if (!gate) {
    document.body.classList.remove("is-preloading");
    document.body.classList.add("hero-ready");
    return;
  }

  const finish = () => {
    if (preloaderDone) return;
    preloaderDone = true;
    if (fill) fill.style.transform = "scaleX(1)";
    if (pctEl) pctEl.textContent = "100%";
    gate.classList.add("is-peeled");
    document.body.classList.remove("is-preloading");

    // Fire Page 1 line-slot masked baseline reveal right as curtain lifts!
    setTimeout(() => {
      document.body.classList.add("hero-ready");
    }, 140);

    window.removeEventListener("wheel", finish);
    window.removeEventListener("touchstart", finish);
  };

  skipBtn?.addEventListener("click", finish);
  window.addEventListener("wheel", finish, { once: true, passive: true });
  window.addEventListener("touchstart", finish, { once: true, passive: true });

  const isMob = window.innerWidth <= 960;
  const TOTAL_MS = isMob ? 640 : 920;
  const start = performance.now();
  setTimeout(finish, TOTAL_MS + 180);

  function frame(now) {
    if (preloaderDone) return;
    const raw = Math.min(1, (now - start) / TOTAL_MS);
    const eased = 1 - Math.pow(1 - raw, 2.4);
    if (fill) fill.style.transform = `scaleX(${eased.toFixed(4)})`;
    if (pctEl) pctEl.textContent = `${Math.round(eased * 100)}%`;
    if (star) star.style.transform = `rotate(${(eased * 90).toFixed(1)}deg)`;
    if (raw < 1) {
      requestAnimationFrame(frame);
    } else {
      finish();
    }
  }
  requestAnimationFrame(frame);
}

// ============================================================================
// 4. DOM BUILDERS (HERO DECK, 8-CARD POLAR WHEEL, PAGE 4 TABLE, PAGE 5 TUNNEL, PAGE 6 REVIEWS)
// ============================================================================
function renderHeroDeck() {
  const deck = document.getElementById("heroCardDeck");
  if (!deck) return;
  deck.innerHTML = EVENT_CARDS.slice(0, 4)
    .map(
      (c, i) => `
      <article class="hero-deck-card" data-slot="${i}" data-open-specialty="${c.id}" tabindex="0" role="button" aria-label="View ${c.title}">
        <img src="${c.image}" alt="${c.title}" decoding="async" />
        ${
          i === 0
            ? `<div class="deck-card-tag">
                <span class="deck-card-handle">&#10022; ${CLIENT.instagramHandle}</span>
                <span class="deck-card-metric">${c.heroBadge}</span>
              </div>`
            : ""
        }
      </article>`
    )
    .join("");
}

function renderPolarWheel() {
  const ring = document.getElementById("polarWheelRing");
  if (!ring) return;
  ring.innerHTML = EVENT_CARDS.map(
    (c, i) => `
      <article class="wheel-card" data-wheel-idx="${i}" data-open-specialty="${c.id}" tabindex="0" role="button" aria-label="Explore ${c.title}">
        <img src="${c.image}" alt="${c.title}" decoding="async" />
        <span class="wheel-card-pill">${c.label}</span>
      </article>`
  ).join("");
}

function renderDifferenceRows() {
  const host = document.getElementById("diffTableRows");
  if (!host) return;
  host.innerHTML = DIFFERENCE_ROWS.map(
    (r, i) => `
      <button type="button" class="diff-row ${i === 0 ? "is-active" : ""}" data-diff-idx="${i}" role="row">
        <span class="diff-row-benefit" role="cell">${r.benefit}</span>
        <span class="diff-cell-check" role="cell"><span class="diff-check-badge">&#10003;</span></span>
        <span class="diff-cell-cross" role="cell">&times;</span>
      </button>`
  ).join("");

  host.addEventListener("click", (e) => {
    const row = e.target.closest(".diff-row");
    if (!row) return;
    const idx = Number(row.dataset.diffIdx);
    manualDiffRow = idx;
    setActiveDifferenceRow(idx);
  });

  host.addEventListener("pointerenter", (e) => {
    if (window.innerWidth <= 960) return;
    const row = e.target.closest(".diff-row");
    if (!row) return;
    const idx = Number(row.dataset.diffIdx);
    manualDiffRow = idx;
    setActiveDifferenceRow(idx);
  }, true);
}

function setActiveDifferenceRow(idx) {
  const clamped = Math.max(0, Math.min(DIFFERENCE_ROWS.length - 1, idx));
  if (clamped === activeDiffRow && document.querySelector(".diff-row.is-active")?.dataset.diffIdx === String(clamped)) {
    return;
  }
  activeDiffRow = clamped;

  document.querySelectorAll(".diff-row").forEach((el, i) => {
    el.classList.toggle("is-active", i === clamped);
  });

  const track = document.getElementById("propCarouselTrack");
  if (track) {
    track.style.transform = `translate3d(${-clamped * 20}%, 0, 0)`;
  }

  document.querySelectorAll(".prop-slide").forEach((el, i) => {
    el.classList.toggle("is-active", i === clamped);
  });

  const counter = document.getElementById("diffStepCounter");
  const nameEl = document.getElementById("diffStepName");
  if (counter) counter.textContent = `0${clamped + 1} / 0${DIFFERENCE_ROWS.length}`;
  if (nameEl) nameEl.textContent = DIFFERENCE_ROWS[clamped].propTitle;
}

function renderTunnelCards() {
  const backPlane = document.getElementById("tunnelPlaneBack");
  const frontPlane = document.getElementById("tunnelPlaneFront");
  if (!backPlane || !frontPlane) return;

  TUNNEL_CARDS.forEach((tc, idx) => {
    const el = document.createElement("article");
    el.className = "tunnel-card";
    el.dataset.tunnelIdx = String(idx);
    el.dataset.openSpecialty = tc.cardId;
    el.setAttribute("tabindex", "0");
    el.setAttribute("role", "button");
    el.setAttribute("aria-label", `Explore ${tc.label}`);
    el.innerHTML = `
      <img src="${tc.image}" alt="${tc.label}" decoding="async" />
      ${tc.plane === "front" ? `<span class="tunnel-card-pill">&#10022; ${tc.label}</span>` : ""}
    `;
    (tc.plane === "front" ? frontPlane : backPlane).appendChild(el);
  });
}

function renderBillboardReviews() {
  const track = document.getElementById("bbReviewsTrack");
  if (!track) return;
  // Reorder so Slide 0 ("Exceeded every expectation!") starts dead-center in column 3 (index 2) matching Storyboard Page 6!
  const displayOrder = [4, 1, 0, 2, 3];
  track.innerHTML = displayOrder
    .map((dataIdx) => {
      const item = BILLBOARD_SHOWCASE[dataIdx];
      return `
        <article class="bb-review-card ${dataIdx === 0 ? "is-active" : ""}" data-bb-idx="${dataIdx}" tabindex="0" role="button">
          <div class="bb-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
          <p class="bb-review-copy"><strong>${item.headline}</strong> &mdash; ${item.quote}</p>
          <div class="bb-review-foot">
            <span>&mdash; ${item.author}</span>
            <span>&#10003; Verified</span>
          </div>
        </article>`;
    })
    .join("");

  track.addEventListener("click", (e) => {
    const card = e.target.closest(".bb-review-card");
    if (!card) return;
    manualBillboardLock = true;
    setActiveBillboard(Number(card.dataset.bbIdx));
  });
}

function setActiveBillboard(idx) {
  const total = BILLBOARD_SHOWCASE.length;
  const wrapped = ((idx % total) + total) % total;
  activeBillboardIdx = wrapped;
  const item = BILLBOARD_SHOWCASE[wrapped];

  document.querySelectorAll(".bb-review-card").forEach((card) => {
    card.classList.toggle("is-active", Number(card.dataset.bbIdx) === wrapped);
  });

  const overlay = document.getElementById("bbLedOverlay");
  const img = document.getElementById("bbLedOverlayImg");
  const tag = document.getElementById("bbLedTagPill");
  if (overlay && img) {
    if (item.useNativeScreen) {
      overlay.classList.remove("is-visible");
    } else {
      img.src = item.image;
      if (tag) tag.textContent = `${item.tag} · ${CLIENT.phoneRaw}`;
      overlay.classList.add("is-visible");
    }
  }
}

function initBillboardControls() {
  document.getElementById("bbPrevBtn")?.addEventListener("click", () => {
    manualBillboardLock = true;
    setActiveBillboard(activeBillboardIdx - 1);
  });
  document.getElementById("bbNextBtn")?.addEventListener("click", () => {
    manualBillboardLock = true;
    setActiveBillboard(activeBillboardIdx + 1);
  });
}

// ============================================================================
// 5. HERO POINTER 3D PARALLAX (DESKTOP ONLY)
// ============================================================================
function initHeroPointerParallax() {
  const hero = document.getElementById("page-hero");
  const deck = document.getElementById("heroCardDeck");
  const ribbon = document.getElementById("heroBgRibbon");
  if (!hero || !deck) return;

  hero.addEventListener("pointermove", (e) => {
    if (window.innerWidth <= 960) return;
    const r = hero.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    deck.style.transform = `rotateY(${(nx * 10).toFixed(2)}deg) rotateX(${(-ny * 8).toFixed(2)}deg)`;
    if (ribbon) {
      ribbon.style.transform = `translate3d(${(-nx * 24).toFixed(1)}px, ${(-ny * 16).toFixed(1)}px, 0)`;
    }
  });

  hero.addEventListener("pointerleave", () => {
    deck.style.transform = "rotateY(0deg) rotateX(0deg)";
    if (ribbon) ribbon.style.transform = "translate3d(0, 0, 0)";
  });
}

// ============================================================================
// 5B. EXACT REFERENCE MAGNETIC DUAL-PILL CTA PHYSICS (PIXEL-EXACT SWAP MEASURE)
// ============================================================================
function initMagneticCtaPhysics() {
  const cta = document.getElementById("heroMagneticCta");
  if (!cta) return;
  const circle = cta.querySelector(".swap-icon-circle");
  const pill = cta.querySelector(".swap-label-pill");

  const measureSwap = () => {
    if (!circle || !pill) return;
    const gap = 10;
    const iconShift = pill.offsetWidth + gap;
    const pillShift = -(circle.offsetWidth + gap);
    cta.style.setProperty("--swap-icon-x", `${iconShift}px`);
    cta.style.setProperty("--swap-pill-x", `${pillShift}px`);
  };

  measureSwap();
  window.addEventListener("resize", measureSwap);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(measureSwap);
  }

  cta.addEventListener("pointermove", (e) => {
    if (window.innerWidth <= 960) return;
    const r = cta.getBoundingClientRect();
    const dx = ((e.clientX - r.left) / r.width - 0.5) * 10;
    const dy = ((e.clientY - r.top) / r.height - 0.5) * 6;
    cta.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  });

  cta.addEventListener("pointerleave", () => {
    cta.style.transform = "translate3d(0, 0, 0)";
  });
}

// ============================================================================
// 6. SCROLL ENGINE — WIDESCREEN DESKTOP PIN / MOBILE STICKY / TALL PORTRAIT-DESKTOP
// ============================================================================
function initScrollArchitecture() {
  const setup = () => {
    // Cleanup prior sensors
    Object.keys(sensors).forEach((k) => {
      if (sensors[k]) {
        sensors[k].kill();
        sensors[k] = null;
      }
    });
    if (lenis) {
      lenis.destroy();
      lenis = null;
    }

    // Detect tall portrait-desktop (Android Chrome "Desktop Site" mode: e.g. 980x2050!)
    isTallPortraitDesktop =
      window.innerWidth > 960 && window.innerHeight > window.innerWidth * 1.1;

    const desktopWidescreen = window.innerWidth > 960 && !isTallPortraitDesktop;
    isDesktopPinned = desktopWidescreen;

    const wheelSection = document.getElementById("page-strategy-wheel");
    if (wheelSection) {
      wheelSection.style.minHeight = "";
    }

    if (desktopWidescreen && window.Lenis) {
      lenis = new window.Lenis({
        lerp: 0.088,
        smoothWheel: true,
        smoothTouch: false
      });
      if (window.ScrollTrigger) {
        lenis.on("scroll", window.ScrollTrigger.update);
      }
    }

    if (desktopWidescreen && window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);

      sensors.wheel = window.ScrollTrigger.create({
        trigger: "#strategyWheelSticky",
        start: "top top",
        end: "+=2400",
        pin: true,
        scrub: true,
        anticipatePin: 1
      });

      sensors.diff = window.ScrollTrigger.create({
        trigger: "#page-difference",
        start: "top top",
        end: "+=2300",
        pin: true,
        scrub: true,
        anticipatePin: 1,
        onLeaveBack: () => {
          manualDiffRow = -1;
        },
        onUpdate: () => {
          manualDiffRow = -1;
        }
      });

      sensors.tunnel = window.ScrollTrigger.create({
        trigger: "#page-tunnel",
        start: "top top",
        end: "+=2600",
        pin: true,
        scrub: true,
        anticipatePin: 1
      });

      sensors.billboard = window.ScrollTrigger.create({
        trigger: "#page-billboard",
        start: "top top",
        end: "+=1100",
        pin: true,
        scrub: true,
        anticipatePin: 1
      });

      window.ScrollTrigger.refresh();
    } else if (window.innerWidth <= 960 && wheelSection) {
      // Mobile native CSS sticky track sizing
      wheelSection.style.minHeight = "245svh";
    }

    syncAllScrollStates();
  };

  setup();

  let resizeTimer = null;
  let lastWidth = window.innerWidth;
  let lastHeight = window.innerHeight;
  window.addEventListener("resize", () => {
    if (Math.abs(window.innerWidth - lastWidth) < 28 && Math.abs(window.innerHeight - lastHeight) < 80) {
      return;
    }
    lastWidth = window.innerWidth;
    lastHeight = window.innerHeight;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(setup, 220);
  });
}

// Helper: deterministic 0..1 progress on mobile sticky OR tall portrait-desktop natural pass
function getSectionProgress(sectionEl) {
  if (!sectionEl) return 0;
  const r = sectionEl.getBoundingClientRect();
  if (isTallPortraitDesktop) {
    // Natural viewport transit progress (0 as section enters lower viewport -> 1 as it leaves upper viewport)
    const span = window.innerHeight * 0.85 + r.height * 0.5;
    return clamp01((window.innerHeight * 0.78 - r.top) / Math.max(1, span));
  }
  const travel = Math.max(1, r.height - window.innerHeight);
  return clamp01(-r.top / travel);
}

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothstep(a, b, x) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

// ============================================================================
// 7. UNIFIED DETERMINISTIC 60FPS STATE SYNCHRONIZER (ZERO STUCK TRANSITIONS!)
// ============================================================================
function syncAllScrollStates() {
  const scrollY = window.scrollY || window.pageYOffset || 0;
  const rawVel = scrollY - lastScrollY;
  lastScrollY = scrollY;
  smoothScrollVel += (rawVel - smoothScrollVel) * 0.16;

  syncHeaderPolarityAndNav();
  syncPage2And3StrategyWheel();
  syncPage4DifferenceProps();
  syncPage5TunnelFlythrough();
  syncPage6BillboardParallax();
  syncPage7FooterReveal();
}

function syncHeaderPolarityAndNav() {
  const header = document.getElementById("siteHeader");
  if (!header) return;

  const probeY = 46;
  const heroRect = document.getElementById("page-hero")?.getBoundingClientRect();
  const wheelRect = document.getElementById("page-strategy-wheel")?.getBoundingClientRect();
  const diffRect = document.getElementById("page-difference")?.getBoundingClientRect();
  const tunnelRect = document.getElementById("page-tunnel")?.getBoundingClientRect();
  const bbRect = document.getElementById("page-billboard")?.getBoundingClientRect();
  const footRect = document.getElementById("page-footer")?.getBoundingClientRect();

  // Page 7 Footer takes immediate priority so bottom-of-page header is ALWAYS crisp dark-on-light!
  const onFooter = footRect && footRect.top <= 110;

  // Light off-white surface sections -> dark navy header text!
  const onLightSurface =
    onFooter ||
    (wheelRect && wheelRect.top <= probeY && wheelRect.bottom > probeY) ||
    (diffRect && diffRect.top <= probeY && diffRect.bottom > probeY) ||
    (tunnelRect && tunnelRect.top <= probeY && tunnelRect.bottom > probeY);

  // Page 6 blue sky & Page 1 cobalt hero -> crisp white header text!
  const onSkyOrHero =
    !onFooter &&
    ((heroRect && heroRect.bottom > probeY) ||
      (bbRect && bbRect.top <= probeY && bbRect.bottom > probeY));

  header.classList.toggle("is-light-surface", Boolean(onLightSurface && !onSkyOrHero));

  // Highlight active nav link
  let activeKey = "services";
  if (footRect && footRect.top < window.innerHeight * 0.55) activeKey = "contact";
  else if (tunnelRect && tunnelRect.top < window.innerHeight * 0.45 && tunnelRect.bottom > 100) activeKey = "work";
  else if (diffRect && diffRect.top < window.innerHeight * 0.45 && diffRect.bottom > 100) activeKey = "about";

  document.querySelectorAll(".header-nav-links a[data-nav]").forEach((a) => {
    a.classList.toggle("is-active", a.dataset.nav === activeKey);
  });
}

function syncLiquidDripVelocity() {
  const drip = document.getElementById("liquidDripCeiling");
  if (!drip) return;
  // Subtle organic liquid gravity stretch driven by vertical scroll velocity!
  const stretch = 1 + clamp01(Math.abs(smoothScrollVel) / 70) * 0.14;
  drip.style.transform = `scaleY(${stretch.toFixed(3)})`;
}

// PAGES 2 -> 3: SHARED-ELEMENT 4-CARD DECK -> 8-CARD 360° RADIAL PINWHEEL + CEILING DRIP RETRACTION
function syncPage2And3StrategyWheel() {
  const section = document.getElementById("page-strategy-wheel");
  if (!section) return;

  const p = isDesktopPinned && sensors.wheel
    ? sensors.wheel.progress
    : getSectionProgress(section);

  const isMob = window.innerWidth <= 960;

  // Phase 1 (0.00 -> 0.28): Page 2 Strategy Headline + Cobalt Ceiling Drips + Centered Compact 4-Card Fan
  // Phase 2 (0.28 -> 0.68): Drips & Headline exit upward, 4-Card Fan unfurls into 8-Card 360° Polar Pinwheel + Hub Iris-Pops!
  // Phase 3 (0.68 -> 1.00): Complete 8-Card Pinwheel Rotates Clockwise around Level Center Hub!
  const exitStrategy = smoothstep(0.24, 0.44, p);
  const bloomWheel = smoothstep(0.28, 0.68, p);
  const hubReveal = smoothstep(0.42, 0.66, p);
  const orbitSpin = smoothstep(0.60, 1.0, p) * 34;

  // Glossy Liquid Paint Drip Ceiling (Hangs directly over Page 2, stretches slightly on scroll speed, lifts away cleanly as Page 3 Wheel blooms!)
  const drip = document.getElementById("liquidDripCeiling");
  if (drip) {
    const stretch = 1 + clamp01(Math.abs(smoothScrollVel) / 70) * 0.14;
    const liftPct = exitStrategy * -112;
    drip.style.transform = `translate3d(0, ${liftPct.toFixed(1)}%, 0) scaleY(${stretch.toFixed(3)})`;
  }

  // Page 2 Headline + Flank Bar
  const hlWrap = document.getElementById("strategyHeadlineWrap");
  const flankBar = document.getElementById("strategyFlankBar");
  const kicker = document.getElementById("wheelTopKicker");

  if (hlWrap) {
    hlWrap.style.opacity = String(1 - exitStrategy);
    hlWrap.style.transform = `translate3d(-50%, ${(-exitStrategy * 90).toFixed(1)}px, 0)`;
  }
  if (flankBar) {
    flankBar.style.opacity = String(1 - exitStrategy);
    flankBar.style.transform = `translate3d(0, ${(-exitStrategy * 28).toFixed(1)}px, 0)`;
  }
  if (kicker) {
    kicker.style.opacity = String(hubReveal);
    kicker.style.transform = `translate3d(-50%, ${((1 - hubReveal) * 14).toFixed(1)}px, 0)`;
  }

  // Page 2 headline line-by-line baseline emergence as Page 2 enters viewport
  const r = section.getBoundingClientRect();
  const enterT = clamp01((window.innerHeight - r.top) / (window.innerHeight * 0.65));
  document.querySelectorAll(".st-line").forEach((line, idx) => {
    const lineT = smoothstep(idx * 0.12, 0.50 + idx * 0.12, enterT);
    line.style.transform = `translate3d(0, ${((1 - lineT) * 112).toFixed(1)}%, 0)`;
  });

  // Polar 8-Card Wheel Physics (clamped cleanly for Desktop, Mobile & Tall Portrait-Desktop!)
  const radius = isMob
    ? Math.min(window.innerWidth * 0.355, 138)
    : isTallPortraitDesktop
      ? Math.min(window.innerWidth * 0.19, 196)
      : Math.min(window.innerHeight * 0.255, window.innerWidth * 0.165, 218);

  const fanOffsets = [
    { x: 0, y: isMob ? 42 : 76, rot: 3, z: 10 },
    { x: isMob ? -40 : -72, y: isMob ? 50 : 86, rot: -8, z: 8 },
    { x: isMob ? -76 : -132, y: isMob ? 58 : 98, rot: -17, z: 6 },
    { x: isMob ? 44 : 80, y: isMob ? 52 : 90, rot: 12, z: 7 },
    { x: 0, y: isMob ? 48 : 84, rot: 0, z: 4 },
    { x: 0, y: isMob ? 48 : 84, rot: 0, z: 3 },
    { x: 0, y: isMob ? 48 : 84, rot: 0, z: 2 },
    { x: 0, y: isMob ? 48 : 84, rot: 0, z: 1 }
  ];

  const ring = document.getElementById("polarWheelRing");
  if (ring) {
    ring.style.transform = `rotate(${orbitSpin.toFixed(2)}deg)`;
  }

  document.querySelectorAll(".wheel-card").forEach((card, i) => {
    // 8 evenly spaced polar angles starting at -135° (Grand Entry top-left -> Sound & DJ top-center -> Chapra top-right...)
    const angleDeg = -135 + i * 45;
    const angleRad = (angleDeg * Math.PI) / 180;
    const targetX = Math.cos(angleRad) * radius;
    const targetY = Math.sin(angleRad) * radius;
    const targetRot = angleDeg + 90;

    const fan = fanOffsets[i];
    const x = lerp(fan.x, targetX, bloomWheel);
    const y = lerp(fan.y, targetY, bloomWheel);
    const rot = lerp(fan.rot, targetRot, bloomWheel);
    const scale = i < 4 ? lerp(1.02, 0.94, bloomWheel) : lerp(0.68, 0.94, bloomWheel);
    const alpha = i < 4 ? 1 : smoothstep(0.05, 0.35, bloomWheel);

    card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
    card.style.opacity = alpha.toFixed(3);
    card.style.zIndex = String(i < 4 ? Math.round(lerp(fan.z, 6, bloomWheel)) : 5);
  });

  const hub = document.getElementById("wheelCenterHub");
  if (hub) {
    const hubScale = lerp(0.55, 1.0, hubReveal);
    hub.style.opacity = hubReveal.toFixed(3);
    hub.style.transform = `translate3d(-50%, -50%, 0) scale(${hubScale.toFixed(3)})`;
  }
}

// PAGE 4: 5-STAGE DIFFERENCE TABLE + HORIZONTAL 3D PROP CAROUSEL
function syncPage4DifferenceProps() {
  const section = document.getElementById("page-difference");
  if (!section) return;

  const p = isDesktopPinned && sensors.diff
    ? sensors.diff.progress
    : getSectionProgress(section);

  const crest = document.getElementById("diffTopCrest");
  if (crest) {
    crest.style.transform = `translateX(-50%) rotate(${(p * 36).toFixed(1)}deg)`;
  }

  if (manualDiffRow >= 0) return;

  const r = section.getBoundingClientRect();
  const inView = r.top <= window.innerHeight * 0.35 && r.bottom >= window.innerHeight * 0.25;
  if (!inView) return;

  const rowIdx = Math.min(DIFFERENCE_ROWS.length - 1, Math.floor(p * DIFFERENCE_ROWS.length));
  setActiveDifferenceRow(rowIdx);
}

// PAGE 5: 3D Z-DEPTH SPATIAL TUNNEL FLY-THROUGH + WORD-BY-WORD ILLUMINATION
function syncPage5TunnelFlythrough() {
  const section = document.getElementById("page-tunnel");
  if (!section) return;

  const p = isDesktopPinned && sensors.tunnel
    ? sensors.tunnel.progress
    : getSectionProgress(section);

  // 1. Progressive Line Unmask + Word-by-Word Ink Illumination (Muted Silver -> Midnight Navy)
  const lines = document.querySelectorAll("#tunnelStatement .ts-line");
  lines.forEach((lineEl, lineIdx) => {
    const show = lineIdx === 0 ? 1 : smoothstep(lineIdx * 0.16 - 0.04, lineIdx * 0.16 + 0.12, p);
    lineEl.style.opacity = show.toFixed(3);
    lineEl.style.transform = `translate3d(0, ${((1 - show) * 22).toFixed(1)}px, 0)`;
  });

  const words = document.querySelectorAll("#tunnelStatement .ts-word");
  const totalWords = words.length;
  // At p=0, first 2 words ("END-TO-END EVENT") start illuminated matching Storyboard Page 5!
  const litCutoff = Math.max(2, Math.round(p * (totalWords + 2)));
  words.forEach((w, i) => {
    w.classList.toggle("is-lit", i < litCutoff);
  });

  // 2. Multi-Plane 3D Z-Axis Tunnel Card Flight + Optical Depth-of-Field Rack Focus
  const isMob = window.innerWidth <= 960;
  const spreadScale = isMob ? 0.68 : 1.0;

  document.querySelectorAll(".tunnel-card").forEach((cardEl) => {
    const idx = Number(cardEl.dataset.tunnelIdx);
    const tc = TUNNEL_CARDS[idx];
    if (!tc) return;

    // Stagger 4 waves cleanly across scroll progress 0..1
    const waveStart = tc.wave * 0.17 - 0.08;
    const waveLen = 0.56;
    const t = clamp01((p - waveStart) / waveLen);

    // At very beginning (p < 0.04) show Wave 0 softly positioned so first frame is never empty
    const effectiveT = tc.wave === 0 ? Math.max(0.26, t) : t;

    const xVw = lerp(tc.startX, tc.endX, effectiveT) * spreadScale;
    const yVh = lerp(tc.startY, tc.endY, effectiveT) * (isMob ? 0.85 : 1.0);
    const scale = tc.plane === "front"
      ? lerp(0.50, 1.18, effectiveT)
      : lerp(0.42, 0.86, effectiveT);

    // Optical rack focus: back plane retains subtle cinematic depth-of-field blur; front plane snaps razor-sharp!
    const blurPx = tc.plane === "front"
      ? Math.max(0, (1 - smoothstep(0.18, 0.55, effectiveT)) * 8)
      : lerp(9, 2.2, smoothstep(0.15, 0.65, effectiveT));

    const fadeIn = smoothstep(0.0, 0.22, effectiveT);
    const fadeOut = 1 - smoothstep(0.84, 1.0, effectiveT);
    const opacity = fadeIn * fadeOut;

    cardEl.style.transform = `translate3d(${xVw.toFixed(2)}vw, ${yVh.toFixed(2)}vh, 0) scale(${scale.toFixed(3)}) rotate(${tc.rot}deg)`;
    cardEl.style.opacity = opacity.toFixed(3);
    cardEl.style.filter = blurPx > 0.25 ? `blur(${blurPx.toFixed(1)}px)` : "none";
  });
}

// PAGE 6: 3-LAYER SKY-OCCLUDED ROOFTOP BILLBOARD PARALLAX
function syncPage6BillboardParallax() {
  const section = document.getElementById("page-billboard");
  if (!section) return;

  const r = section.getBoundingClientRect();
  const enterT = clamp01((window.innerHeight - r.top) / (window.innerHeight * 0.88));
  const pinP = isDesktopPinned && sensors.billboard ? sensors.billboard.progress : 0;

  // Layer 2: Giant White "BETTER THAN / IMAGINED." rises cleanly out from behind the dark curved rooftop ridge!
  const skyText = document.getElementById("bbSkyHeadlineWrap");
  if (skyText) {
    const riseY = lerp(38, 0, smoothstep(0.12, 0.90, enterT)) - pinP * 10;
    skyText.style.transform = `translate3d(0, ${riseY.toFixed(1)}px, 0)`;
  }

  // Layer 1: Subtle slow blue-sky drift
  const sky = document.getElementById("bbSkyLayer");
  if (sky) {
    sky.style.transform = `translate3d(0, ${(pinP * -18).toFixed(1)}px, 0)`;
  }

  // Auto-cycle active billboard & center review card during desktop pin scroll (unless user clicked arrows!)
  if (isDesktopPinned && !manualBillboardLock && sensors.billboard && pinP > 0.08 && pinP < 0.96) {
    const autoIdx = Math.min(BILLBOARD_SHOWCASE.length - 1, Math.floor(pinP * BILLBOARD_SHOWCASE.length));
    if (autoIdx !== activeBillboardIdx) {
      setActiveBillboard(autoIdx);
    }
  }
}

// PAGE 7: FOOTER MONUMENTAL WORDMARK & RIBBON STROKE DRAW
function syncPage7FooterReveal() {
  const footer = document.getElementById("page-footer");
  if (!footer) return;
  const r = footer.getBoundingClientRect();
  const visible = r.top < window.innerHeight * 0.82;
  footer.classList.toggle("is-revealed", visible);

  const path = document.getElementById("footerRibbonPath");
  if (path) {
    if (!path.dataset.len) {
      const len = path.getTotalLength();
      path.dataset.len = String(len);
      path.style.strokeDasharray = String(len);
    }
    const len = Number(path.dataset.len);
    const t = clamp01((window.innerHeight - r.top) / (window.innerHeight * 0.95));
    path.style.strokeDashoffset = (len * (1 - t)).toFixed(1);
  }
}

// ============================================================================
// 8. SMOOTH NAVIGATION, SPECIALTY MODAL & WHATSAPP BOOKING FLOW
// ============================================================================
function initNavigationLinks() {
  document.querySelectorAll("[data-scroll-to]").forEach((el) => {
    el.addEventListener("click", (e) => {
      const target = document.querySelector(el.dataset.scrollTo);
      if (!target) return;
      e.preventDefault();
      if (lenis && isDesktopPinned) {
        lenis.scrollTo(target, { offset: 0, duration: 1.05 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  document.getElementById("headerCityBtn")?.addEventListener("click", () => {
    showToast("Serving all of Bengaluru & Destination Events · +91 74116 37807");
  });
}

function initModalsAndForms() {
  const specModal = document.getElementById("specialtyModal");
  const bookModal = document.getElementById("bookingModal");
  const selectEl = document.getElementById("bmSpecialtySelect");

  // Open Specialty Preview Modal when clicking any event card
  document.addEventListener("click", (e) => {
    const specTrigger = e.target.closest("[data-open-specialty]");
    if (specTrigger) {
      const card = EVENT_CARDS.find((c) => c.id === specTrigger.dataset.openSpecialty);
      if (card && specModal) {
        document.getElementById("smImage").src = card.image;
        document.getElementById("smImage").alt = card.title;
        document.getElementById("smBadge").textContent = card.label;
        document.getElementById("smStats").textContent = card.stats;
        document.getElementById("smTitle").textContent = card.title;
        document.getElementById("smDesc").textContent = card.description;
        document.getElementById("smBookBtn").dataset.prefill = card.specialty;
        specModal.hidden = false;
      }
      return;
    }

    const bookTrigger = e.target.closest("[data-open-booking]");
    if (bookTrigger) {
      e.preventDefault();
      openBooking(bookTrigger.dataset.openBooking);
      return;
    }

    const closeBtn = e.target.closest("[data-close-modal]");
    if (closeBtn) {
      const target = document.getElementById(closeBtn.dataset.closeModal);
      if (target) target.hidden = true;
    }
  });

  document.getElementById("smBookBtn")?.addEventListener("click", (e) => {
    if (specModal) specModal.hidden = true;
    openBooking(e.currentTarget.dataset.prefill || "Wedding Planners");
  });

  [specModal, bookModal].forEach((m) => {
    m?.addEventListener("click", (e) => {
      if (e.target === m) m.hidden = true;
    });
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (specModal) specModal.hidden = true;
      if (bookModal) bookModal.hidden = true;
    }
  });

  function openBooking(specialty) {
    if (selectEl && specialty) {
      const match = [...selectEl.options].find((o) =>
        o.value.toLowerCase().includes(specialty.toLowerCase())
      );
      if (match) selectEl.value = match.value;
    }
    if (bookModal) bookModal.hidden = false;
  }

  // WhatsApp Booking Form Submit
  document.getElementById("bookingForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const msg = [
      "Hi RAJ'S EVENTS! I'd like to get the best deal for my event:",
      `Name: ${fd.get("name")}`,
      `Phone: ${fd.get("phone")}`,
      `Specialty: ${fd.get("specialty")}`,
      fd.get("date") ? `Date: ${fd.get("date")}` : "",
      fd.get("notes") ? `Vision: ${fd.get("notes")}` : ""
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = `${CLIENT.whatsappBase}?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    if (bookModal) bookModal.hidden = true;
    e.currentTarget.reset();
    showToast("Opening WhatsApp quote to RAJ'S EVENTS (+91 74116 37807)!");
  });

  // Footer Quick Lead Form
  document.getElementById("footerQuoteForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("footerContactInput");
    const val = input?.value.trim();
    if (!val) return;
    const waUrl = `${CLIENT.whatsappBase}?text=${encodeURIComponent(
      `Hi RAJ'S EVENTS! Please reach out to me at ${val} for an event quote & best deal.`
    )}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    input.value = "";
    showToast("Quote request ready on WhatsApp (+91 74116 37807)!");
  });
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("rajsToast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-shown");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-shown"), 3400);
}
