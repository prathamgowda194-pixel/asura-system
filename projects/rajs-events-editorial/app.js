// ============================================================================
// RAJ'S EVENTS — BOTANICAL EDITORIAL BENTO CHOREOGRAPHY ENGINE (v1)
// Interactive Stage Arch Portal + Live Cold-Pyro Sparks Canvas · Scroll-Spun
// Botanical Stamp · Peeking Cards · Interactive 6-Slice Photographic Wheel ·
// Washi-Taped Real Polaroid Fan · Triple-Circle Parallax · Event Bundle Builder
// ============================================================================

import {
  CLIENT,
  HERO_SCENES,
  SERVICES,
  ANATOMY_SLICES,
  EVERGREEN_STAGES,
  ALL_WORKS,
  HOST_REVIEWS
} from "./data.js";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

let heroSceneIndex = 0;
let heroTimer = null;
let activeAnatomyIdx = 0;
let activeWorkFilter = "all";
let showAllWorksGrid = false;
let workPageIndex = 0;
let currentFilteredWorks = [...ALL_WORKS];
let lightboxIndex = 0;
let metricsAnimated = false;
const selectedBundle = new Set();

document.addEventListener("DOMContentLoaded", () => {
  initHeroPortal();
  initHeroSparkCanvas();
  renderServicesBento();
  renderEventAnatomyWheel();
  renderRealPolaroids();
  initEvergreenShowcase();
  renderWorksAndReviews();
  initWorksControls();
  renderFooterParade();
  initBundleSystem();
  initMobileDrawer();
  initModalsAndBooking();
  initObservers();
  initEditorialCursorAndMagnetics();
  initSmoothScrollAndAnchors();
  initScrollChoreography();
  bind3DTiltCards(document);
});

// ============================================================================
// 1. HERO INTERACTIVE GRAND STAGE ARCH PORTAL + LIVE COLD-PYRO SPARKS CANVAS
// ============================================================================
function initHeroPortal() {
  const portal = document.getElementById("heroArchPortal");
  const img = document.getElementById("heroPortalImg");
  const title = document.getElementById("heroPortalTitle");
  const sub = document.getElementById("heroPortalSub");
  const switcher = document.getElementById("portalSwitcher");
  if (!portal || !switcher) return;

  switcher.innerHTML = HERO_SCENES.map(
    (sc, i) =>
      `<button type="button" class="portal-dot ${i === 0 ? "is-active" : ""}" data-scene-idx="${i}" aria-label="Show ${sc.label}"></button>`
  ).join("");

  const applyScene = (idx) => {
    heroSceneIndex = ((idx % HERO_SCENES.length) + HERO_SCENES.length) % HERO_SCENES.length;
    const sc = HERO_SCENES[heroSceneIndex];
    if (img) {
      img.style.opacity = "0.55";
      setTimeout(() => {
        img.src = sc.image;
        img.alt = `${sc.label} — RAJ'S EVENTS Bengaluru`;
        img.style.opacity = "1";
      }, 110);
    }
    if (title) title.textContent = sc.label;
    if (sub) sub.textContent = sc.caption;
    switcher.querySelectorAll(".portal-dot").forEach((d, i) => {
      d.classList.toggle("is-active", i === heroSceneIndex);
    });
  };

  portal.addEventListener("click", () => {
    applyScene(heroSceneIndex + 1);
    resetAuto();
  });
  portal.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      applyScene(heroSceneIndex + 1);
      resetAuto();
    }
  });
  switcher.addEventListener("click", (e) => {
    const dot = e.target.closest("[data-scene-idx]");
    if (!dot) return;
    applyScene(Number(dot.dataset.sceneIdx));
    resetAuto();
  });

  const resetAuto = () => {
    clearInterval(heroTimer);
    if (!reducedMotion) {
      heroTimer = setInterval(() => applyScene(heroSceneIndex + 1), 4600);
    }
  };
  resetAuto();
}

function initHeroSparkCanvas() {
  const canvas = document.getElementById("heroSparkCanvas");
  const portal = document.getElementById("heroArchPortal");
  if (!canvas || !portal || reducedMotion) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let w = 0;
  let h = 0;
  let visible = true;
  const dpr = Math.min(1.5, window.devicePixelRatio || 1);

  const resize = () => {
    const r = portal.getBoundingClientRect();
    w = r.width;
    h = r.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener("resize", resize, { passive: true });

  const sparks = Array.from({ length: 24 }, (_, i) => ({
    x: Math.random() * 320,
    y: Math.random() * 380,
    vy: -(0.35 + Math.random() * 0.65),
    vx: (Math.random() - 0.5) * 0.25,
    r: 1.0 + Math.random() * 1.9,
    phase: Math.random() * Math.PI * 2,
    gold: i % 3 !== 0
  }));

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    });
    io.observe(portal);
  }

  const loop = (time) => {
    if (visible && w > 0 && h > 0) {
      ctx.clearRect(0, 0, w, h);
      const t = time * 0.002;
      for (const s of sparks) {
        s.y += s.vy;
        s.x += s.vx + Math.sin(t + s.phase) * 0.16;
        if (s.y < -8) {
          s.y = h + 6;
          s.x = Math.random() * w;
        }
        const a = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2 + s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.gold
          ? `rgba(245, 197, 98, ${a.toFixed(3)})`
          : `rgba(255, 255, 255, ${(a * 0.85).toFixed(3)})`;
        ctx.fill();
      }
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

// ============================================================================
// 2. RENDER ALL 9 SERVICES IN EXACT KIBORY EMERALD & MINT NUMBERED BENTO GRID
// ============================================================================
function renderServicesBento() {
  const top = document.getElementById("servicesBentoTop");
  const bottom = document.getElementById("servicesBentoBottom");
  if (!top || !bottom) return;

  const cardHtml = (s, idx) => `
    <article class="svc-bento-card reveal-up ${s.featured ? "is-featured" : ""}" data-svc-card="${s.name}" style="transition-delay:${(idx % 4) * 65}ms">
      <div>
        <div class="svc-top-row">
          <div>
            <span class="svc-num">${s.num}</span>
            <h3 class="svc-name">${s.name}</h3>
          </div>
          <button type="button" class="svc-add-btn" data-toggle-bundle="${s.name}" aria-label="Add ${s.name} to bundle" aria-pressed="false">+</button>
        </div>
        <div class="svc-chips" style="margin-top:10px">
          ${s.chips.map((c) => `<span class="svc-chip">${c}</span>`).join("")}
        </div>
      </div>

      ${s.featured ? `<p class="svc-desc">${s.shortDesc}</p>` : ""}

      <div class="${s.featured ? "svc-featured-stage" : ""}">
        ${s.note ? `<span class="svc-script-tag">${s.note}</span>` : ""}
        <div class="svc-thumb-box" data-open-booking="${s.name}" data-cursor="BOOK">
          <img src="${s.image}" alt="${s.name} — RAJ'S EVENTS Bengaluru" decoding="async" />
        </div>
      </div>

      <div class="svc-foot">
        <span class="svc-deal-pill">${s.dealLabel}</span>
        <button type="button" class="svc-book-link" data-open-booking="${s.name}">Book &rarr;</button>
      </div>
    </article>`;

  top.innerHTML = SERVICES.slice(0, 5).map(cardHtml).join("");
  bottom.innerHTML = SERVICES.slice(5).map((s, i) => cardHtml(s, i + 5)).join("");
}

// ============================================================================
// 3. INTERACTIVE 6-SLICE REAL-PHOTO RADIAL EVENT ANATOMY WHEEL + CALLOUTS
// ============================================================================
function renderEventAnatomyWheel() {
  const leftCol = document.getElementById("anatomyLeft");
  const rightCol = document.getElementById("anatomyRight");
  const slicesGroup = document.getElementById("wheelSlicesGroup");
  if (!leftCol || !rightCol || !slicesGroup) return;

  const itemHtml = (s) => `
    <button type="button" class="anatomy-item ${s.idx === 0 ? "is-active" : ""}" data-anatomy-idx="${s.idx}">
      <div class="anatomy-item-head">
        ${s.side === "right" ? '<span class="anatomy-dot"></span>' : ""}
        <strong>${s.title}</strong>
        ${s.side === "left" ? '<span class="anatomy-dot"></span>' : ""}
      </div>
      <small>${s.tag}</small>
      <p>${s.detail}</p>
    </button>`;

  leftCol.innerHTML = ANATOMY_SLICES.filter((s) => s.side === "left").map(itemHtml).join("");
  rightCol.innerHTML = ANATOMY_SLICES.filter((s) => s.side === "right").map(itemHtml).join("");

  // SVG <image> clipped cleanly into 6 60-degree wedges!
  const ns = "http://www.w3.org/2000/svg";
  slicesGroup.innerHTML = "";
  ANATOMY_SLICES.forEach((s) => {
    const g = document.createElementNS(ns, "g");
    g.setAttribute("class", `wheel-slice ${s.idx === 0 ? "is-active" : ""}`);
    g.setAttribute("clip-path", `url(#wedge-${s.idx})`);
    g.dataset.anatomyIdx = String(s.idx);

    const img = document.createElementNS(ns, "image");
    img.setAttribute("href", s.image);
    img.setAttribute("x", "16");
    img.setAttribute("y", "16");
    img.setAttribute("width", "328");
    img.setAttribute("height", "328");
    img.setAttribute("preserveAspectRatio", "xMidYMid slice");

    g.appendChild(img);
    slicesGroup.appendChild(g);
  });

  const setActiveSlice = (idx) => {
    activeAnatomyIdx = idx;
    const item = ANATOMY_SLICES[idx] || ANATOMY_SLICES[0];
    document.querySelectorAll("[data-anatomy-idx]").forEach((el) => {
      el.classList.toggle("is-active", Number(el.dataset.anatomyIdx) === idx);
    });
    const tEl = document.getElementById("anatomyReadoutTitle");
    const dEl = document.getElementById("anatomyReadoutDesc");
    if (tEl) tEl.textContent = `${item.title} · ${item.tag}`;
    if (dEl) dEl.textContent = item.detail;
  };

  document.getElementById("anatomyStage")?.addEventListener("mouseover", (e) => {
    const target = e.target.closest("[data-anatomy-idx]");
    if (target) setActiveSlice(Number(target.dataset.anatomyIdx));
  });
  document.getElementById("anatomyStage")?.addEventListener("click", (e) => {
    const target = e.target.closest("[data-anatomy-idx]");
    if (target) setActiveSlice(Number(target.dataset.anatomyIdx));
  });
}

// ============================================================================
// 4. ALL 6 REAL RAJ'S EVENTS CLIENT PHOTOS AS WASHI-TAPED POLAROIDS!
// ============================================================================
function renderRealPolaroids() {
  const fan = document.getElementById("realPolaroidFan");
  if (!fan) return;
  const realSix = ALL_WORKS.slice(0, 6);

  fan.innerHTML = realSix
    .map(
      (w, idx) => `
      <figure class="polaroid-card reveal-spring" style="--tilt:${w.tilt}deg; transition-delay:${idx * 65}ms" data-work-open="${idx}" data-cursor="INSPECT" role="button" tabindex="0" aria-label="Inspect ${w.title}">
        <span class="washi-tape tape-${w.tape}" aria-hidden="true"></span>
        <img src="${w.image}" alt="${w.title} — Real Client Work by RAJ'S EVENTS" decoding="async" />
        <figcaption>
          <strong>${w.title}</strong>
          <small>REAL WORK &middot; BENGALURU</small>
        </figcaption>
      </figure>`
    )
    .join("");
}

// ============================================================================
// 5. DEEP FOREST EVERGREEN 3-STAGE LIVE SWITCHER
// ============================================================================
function initEvergreenShowcase() {
  const tabsWrap = document.getElementById("evergreenTabs");
  if (!tabsWrap) return;

  tabsWrap.innerHTML = EVERGREEN_STAGES.map(
    (st, i) =>
      `<button type="button" class="eg-tab ${i === 0 ? "is-active" : ""}" data-eg-idx="${i}" role="tab" aria-selected="${i === 0 ? "true" : "false"}">${st.tab}</button>`
  ).join("");

  tabsWrap.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-eg-idx]");
    if (!btn) return;
    const st = EVERGREEN_STAGES[Number(btn.dataset.egIdx)];
    if (!st) return;

    tabsWrap.querySelectorAll(".eg-tab").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });

    document.getElementById("evergreenStageImg").src = st.image;
    document.getElementById("evergreenSpecChip").textContent = st.spec;
    document.getElementById("evergreenEyebrow").textContent = st.eyebrow;
    document.getElementById("evergreenTitle").textContent = st.title;
    document.getElementById("evergreenDesc").textContent = st.copy;
  });
}

// ============================================================================
// 6. ALL 12 WORKS GALLERY + SPLIT HOST STORIES INSIDE BLUSH TRAY
// ============================================================================
function getFilteredWorks() {
  if (activeWorkFilter === "all") return [...ALL_WORKS];
  if (activeWorkFilter === "real") return ALL_WORKS.filter((w) => w.category === "real");
  if (activeWorkFilter === "weddings") {
    return ALL_WORKS.filter(
      (w) => w.category === "weddings" || w.id === "w-01" || w.id === "w-02" || w.id === "w-03"
    );
  }
  return ALL_WORKS.filter((w) => w.category === "stage" || w.id === "w-04" || w.id === "w-05");
}

function renderWorksAndReviews() {
  const grid = document.getElementById("worksShowcaseGrid");
  const dotsWrap = document.getElementById("worksDots");
  const pagWrap = document.getElementById("trayPagination");
  const toggleBtn = document.getElementById("toggleAllWorksBtn");
  const revStrip = document.getElementById("hostReviewsStrip");

  if (grid) {
    currentFilteredWorks = getFilteredWorks();
    const perPage = 3;
    const totalPages = Math.max(1, Math.ceil(currentFilteredWorks.length / perPage));
    workPageIndex = ((workPageIndex % totalPages) + totalPages) % totalPages;

    const slice = showAllWorksGrid
      ? currentFilteredWorks
      : currentFilteredWorks.slice(workPageIndex * perPage, workPageIndex * perPage + perPage);

    grid.innerHTML = slice
      .map((w) => {
        const masterIdx = ALL_WORKS.findIndex((item) => item.id === w.id);
        return `
          <article class="work-card-ed" data-work-open="${masterIdx}" data-cursor="INSPECT" role="button" tabindex="0" aria-label="Inspect ${w.title}">
            <div class="work-ed-media">
              <img src="${w.image}" alt="${w.title} — RAJ'S EVENTS" decoding="async" />
              <span class="work-ed-badge ${w.badge !== "REAL WORK" ? "is-sig" : ""}">${w.badge}</span>
            </div>
            <div class="work-ed-body">
              <small>${w.categoryLabel}</small>
              <h3>${w.title}</h3>
              <p>${w.spec}</p>
            </div>
          </article>`;
      })
      .join("");

    if (dotsWrap) {
      dotsWrap.innerHTML = Array.from({ length: totalPages })
        .map(
          (_, i) =>
            `<button type="button" class="tray-dot ${i === workPageIndex ? "is-active" : ""}" data-page-idx="${i}" aria-label="Works page ${i + 1}"></button>`
        )
        .join("");
    }
    pagWrap?.classList.toggle("is-hidden", showAllWorksGrid || totalPages <= 1);
    if (toggleBtn) {
      toggleBtn.textContent = showAllWorksGrid
        ? "Show 3-up carousel"
        : `Show all ${currentFilteredWorks.length} grid`;
    }
  }

  if (revStrip && !revStrip.dataset.rendered) {
    revStrip.dataset.rendered = "1";
    revStrip.innerHTML = HOST_REVIEWS.map(
      (r) => `
        <article class="review-split-card">
          <div class="rev-copy">
            <small>${r.tag}</small>
            <h4>${r.headline}</h4>
            <p>&ldquo;${r.quote}&rdquo;</p>
            <span class="rev-author">&#9733;&#9733;&#9733;&#9733;&#9733; &middot; ${r.author}</span>
          </div>
          <div class="rev-photo" data-work-open="${r.workIdx}" data-cursor="VIEW" role="button" tabindex="0" aria-label="View photo for ${r.author}">
            <img src="${r.image}" alt="${r.headline}" decoding="async" />
          </div>
        </article>`
    ).join("");
  }
}

function initWorksControls() {
  const pills = document.getElementById("workFilterPills");
  pills?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    activeWorkFilter = btn.dataset.filter;
    workPageIndex = 0;
    pills.querySelectorAll("[data-filter]").forEach((p) => {
      p.classList.toggle("is-active", p === btn);
      p.setAttribute("aria-selected", String(p === btn));
    });
    renderWorksAndReviews();
  });

  document.getElementById("toggleAllWorksBtn")?.addEventListener("click", () => {
    showAllWorksGrid = !showAllWorksGrid;
    renderWorksAndReviews();
  });

  document.getElementById("worksPrevBtn")?.addEventListener("click", () => {
    workPageIndex -= 1;
    renderWorksAndReviews();
  });

  document.getElementById("worksNextBtn")?.addEventListener("click", () => {
    workPageIndex += 1;
    renderWorksAndReviews();
  });

  document.getElementById("worksDots")?.addEventListener("click", (e) => {
    const dot = e.target.closest("[data-page-idx]");
    if (!dot) return;
    workPageIndex = Number(dot.dataset.pageIdx);
    renderWorksAndReviews();
  });
}

// ============================================================================
// 7. FOOTER RISING 7-ARCH REAL-EVENT CELEBRATION PARADE!
// ============================================================================
function renderFooterParade() {
  const parade = document.getElementById("footerParade");
  if (!parade) return;
  const picks = [0, 1, 2, 6, 3, 8, 10];
  const rises = [16, 6, 0, -6, 0, 8, 16];

  parade.innerHTML = picks
    .map((workIdx, i) => {
      const w = ALL_WORKS[workIdx];
      return `
        <div class="parade-arch" style="--rise:${rises[i]}px" data-work-open="${workIdx}" data-cursor="VIEW" role="button" tabindex="0" aria-label="View ${w.title}">
          <img src="${w.image}" alt="${w.title}" decoding="async" />
        </div>`;
    })
    .join("");
}

// ============================================================================
// 8. INTERACTIVE EVENT BUNDLE BUILDER (+ BUTTONS ON ALL 9 SERVICE CARDS)
// ============================================================================
function syncBundleUI() {
  const dock = document.getElementById("bundleDock");
  const countEl = document.getElementById("bundleCount");
  const namesEl = document.getElementById("bundleNames");
  const items = [...selectedBundle];

  document.querySelectorAll("[data-toggle-bundle]").forEach((btn) => {
    const svc = btn.dataset.toggleBundle;
    const active = selectedBundle.has(svc);
    btn.classList.toggle("is-selected", active);
    btn.setAttribute("aria-pressed", String(active));
    btn.textContent = active ? "✓" : "+";
  });

  document.querySelectorAll(".svc-bento-card[data-svc-card]").forEach((card) => {
    card.classList.toggle("is-bundled", selectedBundle.has(card.dataset.svcCard));
  });

  if (dock) dock.hidden = items.length === 0;
  document.body.classList.toggle("has-bundle-dock", items.length > 0);
  if (countEl) countEl.textContent = `${items.length} ${items.length === 1 ? "SERVICE" : "SERVICES"} SELECTED`;
  if (namesEl) namesEl.textContent = items.join(" · ");
}

function initBundleSystem() {
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-toggle-bundle]");
    if (!btn) return;
    e.stopPropagation();
    const svc = btn.dataset.toggleBundle;
    if (selectedBundle.has(svc)) {
      selectedBundle.delete(svc);
      showToast(`Removed ${svc} from your event bundle`);
    } else {
      selectedBundle.add(svc);
      showToast(`Added ${svc} — bundle multiple services for the best deal`);
    }
    syncBundleUI();
  });

  document.getElementById("bundleClearBtn")?.addEventListener("click", () => {
    selectedBundle.clear();
    syncBundleUI();
  });
}

// ============================================================================
// 9. OBSERVERS, COUNT-UP METRICS & SCROLL CHOREOGRAPHY
// ============================================================================
function animateAboutCounts() {
  if (metricsAnimated) return;
  metricsAnimated = true;
  document.querySelectorAll("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const start = performance.now();
    const dur = 1050;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = `${Math.max(1, Math.round(target * eased))}${suffix}`;
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = `${target}${suffix}`;
    };
    requestAnimationFrame(tick);
  });
}

function initObservers() {
  const els = document.querySelectorAll(".reveal-up, .reveal-spring");
  if (!("IntersectionObserver" in window)) {
    els.forEach((e) => e.classList.add("is-visible"));
    document.querySelectorAll(".peeking-fan, .evergreen-peek-badge").forEach((e) => e.classList.add("is-peeking"));
    animateAboutCounts();
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -32px 0px", threshold: 0.06 }
  );
  els.forEach((el) => io.observe(el));

  const peekIo = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-peeking");
          peekIo.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  document.querySelectorAll(".peeking-fan, .evergreen-peek-badge").forEach((el) => peekIo.observe(el));

  const metricsRow = document.getElementById("aboutMetricsRow");
  if (metricsRow) {
    const mio = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          animateAboutCounts();
          mio.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    mio.observe(metricsRow);
  }
}

function initScrollChoreography() {
  const wmLeft = document.getElementById("wmLeft");
  const wmRight = document.getElementById("wmRight");
  const heroStamp = document.getElementById("heroRotatingStamp");
  const offerSeal = document.getElementById("offerGoldSeal");
  const spTop = document.getElementById("spTop");
  const spLeft = document.getElementById("spLeft");
  const spRight = document.getElementById("spRight");
  const aboutMedallion = document.getElementById("aboutMedallion");
  const wheelRing = document.getElementById("anatomyWheelRing");
  const circleImgs = [...document.querySelectorAll(".triple-circle-cluster .lens-img")];
  const cluster = document.getElementById("tripleCircleCluster");

  let ticking = false;

  const update = () => {
    ticking = false;
    const y = window.scrollY || 0;
    const vh = window.innerHeight || 900;
    const isMobile = window.innerWidth <= 860;

    // Deterministic safety reveal guard
    document.querySelectorAll(".reveal-up:not(.is-visible), .reveal-spring:not(.is-visible)").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.96 && r.bottom > 0) el.classList.add("is-visible");
    });
    document.querySelectorAll(".peeking-fan:not(.is-peeking), .evergreen-peek-badge:not(.is-peeking)").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.95 && r.bottom > 0) el.classList.add("is-peeking");
    });

    if (reducedMotion) return;

    // Clear lingering cursor pill when user scrolls so it never floats over a different section
    document.getElementById("edCursor")?.classList.remove("is-active");

    // Scroll-spun botanical ring & gentle upright sway on 100% IN-HOUSE gold seal
    if (heroStamp) heroStamp.style.transform = `rotate(${(y * 0.22).toFixed(1)}deg)`;
    if (offerSeal) offerSeal.style.transform = `rotate(${(Math.sin(y * 0.008) * 9).toFixed(1)}deg)`;

    if (!isMobile) {
      // 1. Giant Hero Wordmark gently parts outward around the central stage arch on scroll!
      const heroProg = Math.max(0, Math.min(1, y / 520));
      if (wmLeft && wmRight) {
        const spread = heroProg * 30;
        wmLeft.style.transform = `translate3d(${(-spread).toFixed(1)}px, 0, 0)`;
        wmRight.style.transform = `translate3d(${spread.toFixed(1)}px, 0, 0)`;
      }
      // 2. Floating speech pills bob gently with inverse scroll depth
      if (spTop) spTop.style.transform = `translate3d(0, ${(-heroProg * 22).toFixed(1)}px, 0)`;
      if (spLeft) spLeft.style.transform = `translate3d(${(-heroProg * 14).toFixed(1)}px, ${(heroProg * 12).toFixed(1)}px, 0)`;
      if (spRight) spRight.style.transform = `translate3d(${(heroProg * 16).toFixed(1)}px, ${(-heroProg * 14).toFixed(1)}px, 0)`;

      // 3. About Real Chapra Medallion float parallax
      if (aboutMedallion) {
        const ar = aboutMedallion.getBoundingClientRect();
        if (ar.top < vh && ar.bottom > 0) {
          const t = (vh - ar.top) / (vh + ar.height) - 0.5;
          aboutMedallion.style.transform = `translate3d(0, ${(t * -24).toFixed(1)}px, 0)`;
        }
      }

      // 4. Radial Event Anatomy Wheel gentle orbital rotation on scroll
      if (wheelRing) {
        const wr = wheelRing.getBoundingClientRect();
        if (wr.top < vh && wr.bottom > 0) {
          const t = (vh - wr.top) / (vh + wr.height) - 0.5;
          wheelRing.style.transform = `rotate(${(t * 16).toFixed(2)}deg)`;
        }
      }

      // 5. Triple-Circle Optical Aperture Counter-Parallax (Honey Marigold Card)
      if (cluster && circleImgs.length) {
        const cr = cluster.getBoundingClientRect();
        if (cr.top < vh && cr.bottom > 0) {
          const t = (vh - cr.top) / (vh + cr.height) - 0.5;
          circleImgs.forEach((im, idx) => {
            const dir = idx === 2 ? -24 : 20;
            im.style.transform = `translate3d(0, ${(t * dir).toFixed(1)}px, 0) scale(1.06)`;
          });
        }
      }
    }
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
  update();
}

// ============================================================================
// 10. EDITORIAL FLOATING CURSOR, MAGNETIC PILLS, 3D TILT & SMOOTH WHEEL
// ============================================================================
function initEditorialCursorAndMagnetics() {
  if (!isFinePointer || reducedMotion) return;

  const cursor = document.getElementById("edCursor");
  const pill = document.getElementById("edCursorPill");
  let cx = 0;
  let cy = 0;
  let tx = 0;
  let ty = 0;

  window.addEventListener(
    "mousemove",
    (e) => {
      tx = e.clientX;
      ty = e.clientY;
      const target = e.target.closest("[data-cursor]");
      if (target && cursor && pill) {
        pill.textContent = target.dataset.cursor;
        cursor.classList.add("is-active");
      } else {
        cursor?.classList.remove("is-active");
      }
    },
    { passive: true }
  );

  const animate = () => {
    cx += (tx - cx) * 0.2;
    cy += (ty - cy) * 0.2;
    if (cursor) cursor.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
    requestAnimationFrame(animate);
  };
  requestAnimationFrame(animate);

  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const dx = Math.max(-9, Math.min(9, (e.clientX - r.left - r.width / 2) * 0.22));
      const dy = Math.max(-7, Math.min(7, (e.clientY - r.top - r.height / 2) * 0.22));
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
}

function bind3DTiltCards(scope) {
  if (!isFinePointer || reducedMotion) return;
  scope.querySelectorAll(".tilt-3d").forEach((el) => {
    if (el.dataset.tiltBound) return;
    el.dataset.tiltBound = "1";
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const rx = ((e.clientY - r.top - r.height / 2) / (r.height / 2)) * -5;
      const ry = ((e.clientX - r.left - r.width / 2) / (r.width / 2)) * 5;
      el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
}

function initSmoothScrollAndAnchors() {
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href").slice(1);
    const target = id ? document.getElementById(id) : null;
    if (!target) return;
    e.preventDefault();
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 18);
    window.scrollTo({ top, behavior: reducedMotion ? "auto" : "smooth" });
  });

  if (!isFinePointer || reducedMotion) return;
  let targetY = window.scrollY;
  let currentY = window.scrollY;
  let active = false;

  const modalOpen = () =>
    Boolean(document.querySelector(".modal-backdrop:not([hidden]), .mobile-drawer:not([hidden])"));
  const maxY = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

  const step = () => {
    const diff = targetY - currentY;
    if (Math.abs(diff) < 0.4) {
      currentY = targetY;
      window.scrollTo(0, currentY);
      active = false;
      return;
    }
    currentY += diff * 0.11;
    window.scrollTo(0, currentY);
    requestAnimationFrame(step);
  };

  window.addEventListener(
    "wheel",
    (e) => {
      if (e.ctrlKey || modalOpen()) return;
      e.preventDefault();
      if (!active) {
        currentY = window.scrollY;
        targetY = currentY;
      }
      const delta = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
      targetY = Math.max(0, Math.min(maxY(), targetY + delta * 0.92));
      if (!active) {
        active = true;
        requestAnimationFrame(step);
      }
    },
    { passive: false }
  );

  window.addEventListener(
    "scroll",
    () => {
      if (!active) {
        currentY = window.scrollY;
        targetY = currentY;
      }
    },
    { passive: true }
  );
}

// ============================================================================
// 11. MOBILE DRAWER, HD WORKS LIGHTBOX & DIRECT WHATSAPP BOOKING
// ============================================================================
function initMobileDrawer() {
  const drawer = document.getElementById("mobileDrawer");
  const openBtn = document.getElementById("mobileMenuBtn");
  const closeBtn = document.getElementById("drawerClose");
  if (!drawer || !openBtn) return;

  const close = () => {
    drawer.hidden = true;
    openBtn.setAttribute("aria-expanded", "false");
  };

  openBtn.addEventListener("click", () => {
    drawer.hidden = false;
    openBtn.setAttribute("aria-expanded", "true");
  });
  closeBtn?.addEventListener("click", close);
  drawer.addEventListener("click", (e) => {
    if (e.target === drawer || e.target.closest("[data-drawer-link]")) close();
  });
}

function initModalsAndBooking() {
  const lb = document.getElementById("workLightbox");
  const bm = document.getElementById("bookingModal");
  const selectEl = document.getElementById("bmServiceSelect");
  const bundlePreview = document.getElementById("bmBundlePreview");
  const bundleListText = document.getElementById("bmBundleListText");

  const openLightbox = (idx) => {
    lightboxIndex = ((idx % ALL_WORKS.length) + ALL_WORKS.length) % ALL_WORKS.length;
    const item = ALL_WORKS[lightboxIndex];
    if (!item || !lb) return;
    document.getElementById("lbImage").src = item.image;
    document.getElementById("lbImage").alt = item.title;
    document.getElementById("lbCounter").textContent = `${String(lightboxIndex + 1).padStart(2, "0")} / ${String(ALL_WORKS.length).padStart(2, "0")}`;
    document.getElementById("lbKicker").textContent = `${item.badge} · ${item.categoryLabel}`;
    document.getElementById("lbTitle").textContent = item.title;
    document.getElementById("lbSpec").textContent = `${item.location} · ${item.spec}`;
    document.getElementById("lbSummary").textContent = item.summary;
    document.getElementById("lbInquireBtn").dataset.prefill = item.title;
    lb.hidden = false;
  };

  const openBooking = (hint) => {
    if (selectEl && hint) {
      const h = hint.toLowerCase();
      const match = [...selectEl.options].find(
        (o) => o.value.toLowerCase().includes(h) || h.includes(o.value.toLowerCase().split(" ")[0])
      );
      if (match) selectEl.value = match.value;
    }
    const items = [...selectedBundle];
    if (bundlePreview && bundleListText) {
      bundlePreview.hidden = items.length === 0;
      bundleListText.textContent = items.join(" · ");
    }
    if (bm) bm.hidden = false;
  };

  document.getElementById("bundleBookBtn")?.addEventListener("click", () => {
    openBooking("Complete Event Package (All Services)");
  });

  document.getElementById("lbPrev")?.addEventListener("click", () => openLightbox(lightboxIndex - 1));
  document.getElementById("lbNext")?.addEventListener("click", () => openLightbox(lightboxIndex + 1));
  document.getElementById("lbInquireBtn")?.addEventListener("click", (e) => {
    if (lb) lb.hidden = true;
    openBooking(e.currentTarget.dataset.prefill || "Wedding Planners");
  });

  document.addEventListener("click", (e) => {
    const workTarget = e.target.closest("[data-work-open]");
    if (workTarget) {
      openLightbox(Number(workTarget.dataset.workOpen));
      return;
    }
    const bookTarget = e.target.closest("[data-open-booking]");
    if (bookTarget) {
      e.preventDefault();
      openBooking(bookTarget.dataset.openBooking);
      return;
    }
    const closeTarget = e.target.closest("[data-close-modal]");
    if (closeTarget) {
      const modal = document.getElementById(closeTarget.dataset.closeModal);
      if (modal) modal.hidden = true;
    }
  });

  [lb, bm].forEach((m) => {
    m?.addEventListener("click", (e) => {
      if (e.target === m) m.hidden = true;
    });
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lb) lb.hidden = true;
      if (bm) bm.hidden = true;
    } else if (lb && !lb.hidden) {
      if (e.key === "ArrowLeft") openLightbox(lightboxIndex - 1);
      if (e.key === "ArrowRight") openLightbox(lightboxIndex + 1);
    }
  });

  document.getElementById("bookingForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const bundled = [...selectedBundle];
    const msg = [
      "Hi RAJ'S EVENTS! I would like to book an event & get the best deal:",
      `Name: ${fd.get("name")}`,
      `Phone: ${fd.get("phone")}`,
      `Primary Service: ${fd.get("service")}`,
      bundled.length ? `Curated Bundle (${bundled.length}): ${bundled.join(", ")}` : "",
      fd.get("date") ? `Date: ${fd.get("date")}` : "",
      fd.get("notes") ? `Vision: ${fd.get("notes")}` : ""
    ]
      .filter(Boolean)
      .join("\n");

    window.open(`${CLIENT.whatsappBase}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    if (bm) bm.hidden = true;
    e.currentTarget.reset();
    showToast("Opening WhatsApp inquiry to RAJ'S EVENTS (+91 74116 37807)");
  });
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("edToast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-shown");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-shown"), 3400);
}
