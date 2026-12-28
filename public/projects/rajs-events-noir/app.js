// ============================================================================
// RAJ'S EVENTS — AWWWARDS NOIR SPOTLIGHT CHOREOGRAPHY ENGINE (v3)
// Opening Curtain · GPU Dust Motes Canvas · Inertial Smooth Scroll ·
// Spotlight Reticle Cursor · 3D Glare Tilt · Scroll-Lit Manifesto ·
// Hover-Preview Editorial Index · Curated Event Bundle Builder
// ============================================================================

import {
  CLIENT,
  MARQUEE_ITEMS,
  STUDIO_METRICS,
  SERVICES,
  ALL_WORKS,
  PRODUCTION_ACTS
} from "./data.js";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

let activeFilter = "all";
let showAllGridMode = false;
let workPageIndex = 0;
let currentFilteredWorks = [...ALL_WORKS];
let lightboxIndex = 0;
let metricsCounted = false;
let activeIndexServiceId = SERVICES[1].id;
const selectedBundle = new Set();

// Shared real-time pointer & scroll velocity telemetry
const stageState = {
  mouseX: window.innerWidth * 0.5,
  mouseY: window.innerHeight * 0.45,
  normX: 0,
  normY: 0,
  velocity: 0
};

document.addEventListener("DOMContentLoaded", () => {
  initStageCurtain();
  renderCoutureMarquee();
  initScrollLitManifesto();
  renderMetrics();
  renderAllNineServices();
  renderServicesEditorialIndex();
  initServicesModeSwitch();
  renderWorksGallery();
  initWorksControls();
  renderProductionCraft();
  renderPackagesLedger();
  initBundleDock();
  initMobileDrawer();
  initModalsAndBooking();
  initScrollRevealObservers();
  initStageAtmosphereCanvas();
  initSpotlightCursorAndMagnetics();
  initSmoothWheelAndAnchors();
  initTheatricalScrollEngine();
  bindTiltCards(document);
});

// ============================================================================
// 1. 0.9s THEATRICAL OPENING CURTAIN APERTURE
// ============================================================================
function initStageCurtain() {
  const curtain = document.getElementById("stageCurtain");
  const counter = document.getElementById("curtainCounter");
  if (!curtain || reducedMotion) {
    document.body.classList.add("stage-revealed");
    curtain?.classList.add("is-gone");
    return;
  }

  const start = performance.now();
  const countDuration = 460;

  const tick = (now) => {
    const t = Math.min(1, (now - start) / countDuration);
    const eased = 1 - Math.pow(1 - t, 3);
    const num = Math.round(eased * 100);
    if (counter) counter.textContent = String(num).padStart(2, "0");
    if (t < 1) {
      requestAnimationFrame(tick);
    } else {
      curtain.classList.add("is-parting");
      document.body.classList.add("stage-revealed");
      setTimeout(() => curtain.classList.add("is-gone"), 940);
    }
  };
  requestAnimationFrame(tick);
}

// ============================================================================
// 2. KINETIC VELOCITY-ACCELERATED COUTURE MARQUEE RIBBON
// ============================================================================
function renderCoutureMarquee() {
  const track = document.getElementById("marqueeTrack");
  if (!track) return;

  const chunkHtml = MARQUEE_ITEMS.map(
    (item) =>
      `<span class="marquee-word ${item.italic ? "is-italic" : ""}">${item.text}</span><i class="marquee-sep"></i>`
  ).join("");

  track.innerHTML = `<div class="marquee-chunk">${chunkHtml}</div><div class="marquee-chunk" aria-hidden="true">${chunkHtml}</div>`;

  if (reducedMotion) return;

  let offset = 0;
  const animate = () => {
    const chunkWidth = track.firstElementChild?.offsetWidth || 1200;
    const boost = Math.min(4.2, Math.abs(stageState.velocity) * 0.14);
    offset += 0.58 + boost;
    if (offset >= chunkWidth) offset -= chunkWidth;
    track.style.transform = `translate3d(${(-offset).toFixed(2)}px, 0, 0)`;
    requestAnimationFrame(animate);
  };
  requestAnimationFrame(animate);
}

// ============================================================================
// 3. SCROLL-LIT WORD-BY-WORD MANIFESTO
// ============================================================================
let manifestoWords = [];
function initScrollLitManifesto() {
  const el = document.getElementById("aboutManifesto");
  if (!el) return;
  const words = el.textContent.trim().split(/\s+/);
  el.innerHTML = words
    .map((w) => `<span class="lit-word">${w}</span>`)
    .join(" ");
  manifestoWords = [...el.querySelectorAll(".lit-word")];
  if (reducedMotion) {
    manifestoWords.forEach((w) => w.classList.add("is-lit"));
  }
}

// ============================================================================
// 4. RENDER 4 THEATRICAL METRICS WITH ODOMETER COUNT-UP & POINTER SPOTLIGHT
// ============================================================================
function renderMetrics() {
  const grid = document.getElementById("metricsGrid");
  if (!grid) return;
  grid.innerHTML = STUDIO_METRICS.map(
    (m, i) => `
      <div class="metric-item reveal-up" style="transition-delay:${i * 80}ms">
        <span class="metric-idx">${m.idx}</span>
        <span class="metric-num" data-target="${m.target}" data-prefix="${m.prefix}" data-suffix="${m.suffix}">
          ${m.prefix}${m.target}${m.suffix}
        </span>
        <span class="metric-label">${m.label}</span>
      </div>`
  ).join("");

  const band = document.getElementById("metricsBand");
  const wash = document.getElementById("metricsSpotlightWash");
  if (band && wash && isFinePointer) {
    band.addEventListener("mousemove", (e) => {
      const r = band.getBoundingClientRect();
      const px = ((e.clientX - r.left) / r.width) * 100;
      const py = ((e.clientY - r.top) / r.height) * 100;
      wash.style.setProperty("--mx", `${px.toFixed(1)}%`);
      wash.style.setProperty("--my", `${py.toFixed(1)}%`);
    });
  }
}

function animateMetricsCountUp() {
  if (metricsCounted) return;
  metricsCounted = true;
  document.querySelectorAll(".metric-num[data-target]").forEach((el) => {
    const target = Number(el.dataset.target);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const duration = 1150;
    const start = performance.now();

    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.max(1, Math.round(target * eased));
      el.textContent = `${prefix}${val}${suffix}`;
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = `${prefix}${target}${suffix}`;
    };
    requestAnimationFrame(step);
  });
}

// ============================================================================
// 5. ALL 9 SERVICES — STAGE GRID (3D GLARE) + AWWWARDS EDITORIAL INDEX VIEW
// ============================================================================
function renderAllNineServices() {
  const grid = document.getElementById("servicesGrid");
  if (!grid) return;
  grid.innerHTML = SERVICES.map(
    (s, idx) => `
      <article class="service-card reveal-up" id="svc-${s.id}" style="transition-delay:${(idx % 3) * 80}ms">
        <div class="service-sq-frame tilt-card" data-cursor="VIEW">
          <img src="${s.image}" alt="${s.name} — RAJ'S EVENTS Bengaluru" decoding="async" />
          <div class="card-glare" aria-hidden="true"></div>
          <span class="service-sq-num">${s.num}</span>
          <span class="service-sq-tag">${s.categoryTag}</span>
        </div>
        <h3 class="service-title">${s.name}</h3>
        <p class="service-desc">${s.shortDesc}</p>
        <div class="service-card-actions">
          <button type="button" class="service-book-btn" data-open-booking="${s.name}" data-cursor="BOOK">BOOK SERVICE</button>
          <button type="button" class="bundle-chip-btn" data-toggle-bundle="${s.name}" aria-pressed="false">+ BUNDLE</button>
        </div>
      </article>`
  ).join("");
}

function renderServicesEditorialIndex() {
  const list = document.getElementById("servicesIndexList");
  if (!list) return;

  list.innerHTML = SERVICES.map(
    (s) => `
      <button type="button" class="index-row ${s.id === activeIndexServiceId ? "is-active" : ""}" data-index-svc="${s.id}" data-cursor="PREVIEW">
        <span class="index-row-num">${s.num}</span>
        <span class="index-row-title">${s.name}</span>
        <span class="index-row-deal">${s.dealLabel}</span>
      </button>`
  ).join("");

  const updatePreview = (id) => {
    const s = SERVICES.find((item) => item.id === id) || SERVICES[0];
    activeIndexServiceId = s.id;
    list.querySelectorAll(".index-row").forEach((r) => {
      r.classList.toggle("is-active", r.dataset.indexSvc === s.id);
    });
    const img = document.getElementById("idxPreviewImg");
    const num = document.getElementById("idxPreviewNum");
    const cat = document.getElementById("idxPreviewCat");
    const title = document.getElementById("idxPreviewTitle");
    const copy = document.getElementById("idxPreviewCopy");
    const bookBtn = document.getElementById("idxPreviewBookBtn");
    const bundleBtn = document.getElementById("idxPreviewBundleBtn");

    if (img) {
      img.src = s.image;
      img.alt = `${s.name} — RAJ'S EVENTS`;
    }
    if (num) num.textContent = s.num;
    if (cat) cat.textContent = s.categoryTag;
    if (title) title.textContent = s.name;
    if (copy) copy.textContent = s.inclusions;
    if (bookBtn) bookBtn.dataset.openBooking = s.name;
    if (bundleBtn) {
      bundleBtn.dataset.toggleBundle = s.name;
      const inBundle = selectedBundle.has(s.name);
      bundleBtn.textContent = inBundle ? "✓ IN BUNDLE" : "+ ADD TO BUNDLE";
      bundleBtn.classList.toggle("is-selected", inBundle);
    }
  };

  updatePreview(activeIndexServiceId);

  list.addEventListener("mouseover", (e) => {
    const row = e.target.closest("[data-index-svc]");
    if (row) updatePreview(row.dataset.indexSvc);
  });
  list.addEventListener("click", (e) => {
    const row = e.target.closest("[data-index-svc]");
    if (row) updatePreview(row.dataset.indexSvc);
  });
  list.addEventListener("focusin", (e) => {
    const row = e.target.closest("[data-index-svc]");
    if (row) updatePreview(row.dataset.indexSvc);
  });
}

function initServicesModeSwitch() {
  const grid = document.getElementById("servicesGrid");
  const indexLayout = document.getElementById("servicesIndexLayout");
  document.querySelectorAll("[data-services-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.servicesMode;
      document.querySelectorAll("[data-services-mode]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      if (grid) grid.hidden = mode !== "grid";
      if (indexLayout) indexLayout.hidden = mode !== "index";
    });
  });
}

// ============================================================================
// 6. ALL 12 WORKS GALLERY (CINEMA FOCUS-PULL + 3:4 PORTRAITS + FULL 12 GRID)
// ============================================================================
function getFilteredWorks() {
  if (activeFilter === "all") return [...ALL_WORKS];
  if (activeFilter === "real") return ALL_WORKS.filter((w) => w.category === "real");
  if (activeFilter === "weddings") {
    return ALL_WORKS.filter(
      (w) =>
        w.category === "weddings" ||
        w.id === "w-01" ||
        w.id === "w-02" ||
        w.id === "w-03"
    );
  }
  return ALL_WORKS.filter(
    (w) => w.category === "stage" || w.id === "w-05" || w.id === "w-04"
  );
}

function renderWorksGallery() {
  const grid = document.getElementById("worksGrid");
  const dotsWrap = document.getElementById("worksDots");
  const pagWrap = document.getElementById("worksPagination");
  const modeBtn = document.getElementById("worksViewModeBtn");
  if (!grid) return;

  currentFilteredWorks = getFilteredWorks();
  const perPage = 3;
  const totalPages = Math.max(1, Math.ceil(currentFilteredWorks.length / perPage));
  workPageIndex = ((workPageIndex % totalPages) + totalPages) % totalPages;

  const visibleSlice = showAllGridMode
    ? currentFilteredWorks
    : currentFilteredWorks.slice(workPageIndex * perPage, workPageIndex * perPage + perPage);

  grid.innerHTML = visibleSlice
    .map((w, localIdx) => {
      const globalIdx = currentFilteredWorks.findIndex((item) => item.id === w.id);
      const isSig = w.badge !== "REAL CLIENT";
      return `
        <article class="work-card" data-work-idx="${globalIdx}" data-col="${localIdx % 3}" tabindex="0" role="button" aria-label="Inspect ${w.title}">
          <div class="work-portrait-box tilt-card" data-cursor="INSPECT">
            <img src="${w.image}" alt="${w.title} — RAJ'S EVENTS" decoding="async" />
            <div class="card-glare" aria-hidden="true"></div>
            <span class="work-index-num">${w.num}</span>
            <span class="work-badge ${isSig ? "is-signature" : ""}">${w.badge}</span>
            <div class="work-inspect-bar">
              <span>${w.location}</span>
              <span>INSPECT &nearr;</span>
            </div>
          </div>
          <h3 class="work-title">${w.title}</h3>
          <span class="work-meta">${w.categoryLabel}</span>
        </article>`;
    })
    .join("");

  bindTiltCards(grid);

  if (dotsWrap) {
    dotsWrap.innerHTML = Array.from({ length: totalPages })
      .map(
        (_, i) =>
          `<button type="button" class="works-dot ${i === workPageIndex ? "is-active" : ""}" data-page-dot="${i}" aria-label="Show page ${i + 1}"></button>`
      )
      .join("");
  }

  pagWrap?.classList.toggle("is-hidden", showAllGridMode || totalPages <= 1);
  if (modeBtn) {
    modeBtn.textContent = showAllGridMode
      ? "SPOTLIGHT 3-UP VIEW"
      : `SHOW ALL ${currentFilteredWorks.length} GRID`;
  }
}

function initWorksControls() {
  const filterBar = document.getElementById("worksFilters");
  filterBar?.addEventListener("click", (e) => {
    const tab = e.target.closest(".work-tab");
    if (!tab) return;
    activeFilter = tab.dataset.workFilter;
    workPageIndex = 0;
    filterBar.querySelectorAll(".work-tab").forEach((t) => {
      t.classList.toggle("is-active", t === tab);
      t.setAttribute("aria-selected", String(t === tab));
    });
    renderWorksGallery();
  });

  document.getElementById("worksViewModeBtn")?.addEventListener("click", () => {
    showAllGridMode = !showAllGridMode;
    renderWorksGallery();
  });

  document.getElementById("worksPrevBtn")?.addEventListener("click", () => {
    workPageIndex -= 1;
    renderWorksGallery();
  });

  document.getElementById("worksNextBtn")?.addEventListener("click", () => {
    workPageIndex += 1;
    renderWorksGallery();
  });

  document.getElementById("worksDots")?.addEventListener("click", (e) => {
    const dot = e.target.closest("[data-page-dot]");
    if (!dot) return;
    workPageIndex = Number(dot.dataset.pageDot);
    renderWorksGallery();
  });
}

// ============================================================================
// 7. 4-ACT SCROLL-LIT PRODUCTION CRAFT TIMELINE
// ============================================================================
function renderProductionCraft() {
  const grid = document.getElementById("processGrid");
  if (!grid) return;
  grid.innerHTML = PRODUCTION_ACTS.map(
    (p, i) => `
      <article class="process-card reveal-up" data-process-step="${i}" style="transition-delay:${i * 75}ms">
        <span class="process-act">${p.act}</span>
        <h3>${p.title}</h3>
        <p>${p.copy}</p>
      </article>`
  ).join("");
}

// ============================================================================
// 8. PACKAGES & DEALS INTERACTIVE DOTTED LEDGER + CURATED BUNDLE DOCK
// ============================================================================
function renderPackagesLedger() {
  const list = document.getElementById("ledgerList");
  if (!list) return;

  list.innerHTML = SERVICES.map(
    (s, idx) => `
      <div class="ledger-item reveal-up ${idx === 0 ? "is-open" : ""}" data-ledger-service="${s.name}" style="transition-delay:${idx * 40}ms">
        <div class="ledger-head-row">
          <button type="button" class="ledger-trigger" aria-expanded="${idx === 0 ? "true" : "false"}">
            <span class="ledger-name"><small>${s.num}</small>${s.name}</span>
            <span class="ledger-dots" aria-hidden="true"></span>
            <span class="ledger-deal">${s.dealLabel}</span>
          </button>
          <button type="button" class="bundle-chip-btn" data-toggle-bundle="${s.name}" aria-pressed="false">+ ADD</button>
        </div>
        <div class="ledger-drawer">
          <div class="ledger-drawer-inner">
            <div class="ledger-drawer-body">
              <p>${s.inclusions}</p>
              <button type="button" class="btn-hairline btn-compact" data-open-booking="${s.name}">GET BEST DEAL</button>
            </div>
          </div>
        </div>
      </div>`
  ).join("");

  list.addEventListener("click", (e) => {
    const btn = e.target.closest(".ledger-trigger");
    if (!btn) return;
    const item = btn.closest(".ledger-item");
    const wasOpen = item.classList.contains("is-open");
    list.querySelectorAll(".ledger-item.is-open").forEach((el) => {
      el.classList.remove("is-open");
      el.querySelector(".ledger-trigger")?.setAttribute("aria-expanded", "false");
    });
    if (!wasOpen) {
      item.classList.add("is-open");
      btn.setAttribute("aria-expanded", "true");
    }
  });
}

function syncBundleUI() {
  const dock = document.getElementById("bundleDock");
  const countEl = document.getElementById("bundleCount");
  const namesEl = document.getElementById("bundleNames");
  const items = [...selectedBundle];

  document.querySelectorAll("[data-toggle-bundle]").forEach((btn) => {
    const name = btn.dataset.toggleBundle;
    const active = selectedBundle.has(name);
    btn.classList.toggle("is-selected", active);
    btn.setAttribute("aria-pressed", String(active));
    if (btn.id === "idxPreviewBundleBtn") {
      btn.textContent = active ? "✓ IN BUNDLE" : "+ ADD TO BUNDLE";
    } else if (btn.closest(".ledger-head-row")) {
      btn.textContent = active ? "✓ ADDED" : "+ ADD";
    } else {
      btn.textContent = active ? "✓ ADDED" : "+ BUNDLE";
    }
  });

  document.querySelectorAll(".ledger-item[data-ledger-service]").forEach((row) => {
    row.classList.toggle("is-bundled", selectedBundle.has(row.dataset.ledgerService));
  });

  if (dock) {
    dock.hidden = items.length === 0;
  }
  document.body.classList.toggle("has-bundle-dock", items.length > 0);
  if (countEl) {
    countEl.textContent = `${items.length} ${items.length === 1 ? "SERVICE" : "SERVICES"} CURATED`;
  }
  if (namesEl) {
    namesEl.textContent = items.join(" · ");
  }
}

function initBundleDock() {
  document.addEventListener("click", (e) => {
    const toggle = e.target.closest("[data-toggle-bundle]");
    if (!toggle) return;
    e.stopPropagation();
    const svc = toggle.dataset.toggleBundle;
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
// 9. GPU 2D CANVAS — VOLUMETRIC DUST MOTES & COLD-PYRO EMBER DRIFT
// ============================================================================
function initStageAtmosphereCanvas() {
  const canvas = document.getElementById("stageDustCanvas");
  const hero = document.getElementById("hero");
  if (!canvas || !hero || reducedMotion) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let w = 0;
  let h = 0;
  let visible = true;
  const dpr = Math.min(1.5, window.devicePixelRatio || 1);
  const count = window.innerWidth <= 860 ? 18 : 44;

  const resize = () => {
    const rect = hero.getBoundingClientRect();
    w = rect.width;
    h = rect.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener("resize", resize, { passive: true });

  const motes = Array.from({ length: count }, (_, i) => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 0.7 + Math.random() * 1.9,
    vy: -(0.14 + Math.random() * 0.36),
    vx: (Math.random() - 0.5) * 0.16,
    phase: Math.random() * Math.PI * 2,
    isWarm: i % 3 === 0
  }));

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(hero);
  }

  const loop = (time) => {
    if (visible && w > 0 && h > 0) {
      ctx.clearRect(0, 0, w, h);
      const t = time * 0.001;
      for (const m of motes) {
        m.y += m.vy - Math.min(1.8, Math.abs(stageState.velocity) * 0.03);
        m.x += m.vx + Math.sin(t + m.phase) * 0.12 + stageState.normX * 0.18;

        if (m.y < -12) {
          m.y = h + 12;
          m.x = Math.random() * w;
        }
        if (m.x < -12) m.x = w + 12;
        if (m.x > w + 12) m.x = -12;

        // Emphasize glow inside the diagonal right-to-center spotlight corridor
        const diagDist = Math.abs((m.x / w) - (0.76 - (m.y / h) * 0.34));
        const inBeam = Math.max(0.18, 1 - diagDist * 1.9);
        const alpha = (0.22 + 0.42 * (0.5 + 0.5 * Math.sin(t * 1.8 + m.phase))) * inBeam;

        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = m.isWarm
          ? `rgba(221, 210, 194, ${alpha.toFixed(3)})`
          : `rgba(197, 196, 228, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

// ============================================================================
// 10. CUSTOM SPOTLIGHT RETICLE CURSOR, MAGNETIC PULL & 3D GLARE TILT
// ============================================================================
function initSpotlightCursorAndMagnetics() {
  if (!isFinePointer || reducedMotion) return;

  const cursor = document.getElementById("stageCursor");
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  const label = document.getElementById("cursorLabel");
  if (!cursor || !dot || !ring) return;

  let rx = stageState.mouseX;
  let ry = stageState.mouseY;

  window.addEventListener(
    "mousemove",
    (e) => {
      document.body.classList.add("cursor-ready");
      stageState.mouseX = e.clientX;
      stageState.mouseY = e.clientY;
      stageState.normX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      stageState.normY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;

      const target = e.target.closest("[data-cursor]");
      if (target) {
        cursor.classList.add("has-label");
        if (label) label.textContent = target.dataset.cursor;
      } else {
        cursor.classList.remove("has-label");
      }
    },
    { passive: true }
  );

  document.addEventListener("mouseleave", () => {
    document.body.classList.remove("cursor-ready");
  });

  const animateCursor = () => {
    rx += (stageState.mouseX - rx) * 0.16;
    ry += (stageState.mouseY - ry) * 0.16;
    dot.style.transform = `translate3d(${stageState.mouseX}px, ${stageState.mouseY}px, 0)`;
    ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
    requestAnimationFrame(animateCursor);
  };
  requestAnimationFrame(animateCursor);

  // Elastic Magnetic Pull on Signature CTAs & Icons
  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const dx = Math.max(-10, Math.min(10, (e.clientX - r.left - r.width / 2) * 0.24));
      const dy = Math.max(-8, Math.min(8, (e.clientY - r.top - r.height / 2) * 0.24));
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
}

function bindTiltCards(scope) {
  if (!isFinePointer || reducedMotion) return;
  scope.querySelectorAll(".tilt-card").forEach((card) => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = "1";
    const glare = card.querySelector(".card-glare");

    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const rotX = ((y - r.height / 2) / (r.height / 2)) * -5.5;
      const rotY = ((x - r.width / 2) / (r.width / 2)) * 5.5;
      card.style.transform = `perspective(920px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
      if (glare) {
        glare.style.background = `radial-gradient(circle 220px at ${x.toFixed(0)}px ${y.toFixed(0)}px, rgba(212, 211, 244, 0.24) 0%, transparent 72%)`;
        glare.style.opacity = "1";
      }
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
      if (glare) glare.style.opacity = "0";
    });
  });
}

// ============================================================================
// 11. ZERO-DEPENDENCY DESKTOP INERTIAL SMOOTH SCROLL & ANCHOR EASING
// ============================================================================
function initSmoothWheelAndAnchors() {
  // Smooth anchor scrolling everywhere
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href").slice(1);
    const target = id ? document.getElementById(id) : null;
    if (!target) return;
    e.preventDefault();
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 70);
    window.scrollTo({ top, behavior: reducedMotion ? "auto" : "smooth" });
  });

  // Inertial wheel smoothing exclusively on desktop fine-pointer devices
  if (!isFinePointer || reducedMotion) return;

  let targetY = window.scrollY;
  let currentY = window.scrollY;
  let rafActive = false;

  const modalOpen = () =>
    Boolean(document.querySelector(".modal-backdrop:not([hidden]), .mobile-drawer:not([hidden])"));

  const maxY = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

  const step = () => {
    const diff = targetY - currentY;
    stageState.velocity = diff * 0.14;
    if (Math.abs(diff) < 0.4) {
      currentY = targetY;
      stageState.velocity = 0;
      window.scrollTo(0, currentY);
      rafActive = false;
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
      if (!rafActive) {
        currentY = window.scrollY;
        targetY = currentY;
      }
      const delta = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
      targetY = Math.max(0, Math.min(maxY(), targetY + delta * 0.92));
      if (!rafActive) {
        rafActive = true;
        requestAnimationFrame(step);
      }
    },
    { passive: false }
  );

  // Sync if user drags native scrollbar or uses keyboard
  window.addEventListener(
    "scroll",
    () => {
      if (!rafActive) {
        currentY = window.scrollY;
        targetY = currentY;
      }
    },
    { passive: true }
  );
}

// ============================================================================
// 12. MASTER THEATRICAL SCROLL CHOREOGRAPHY ENGINE
// ============================================================================
function initScrollRevealObservers() {
  const reveals = document.querySelectorAll(".reveal-up, .reveal-curtain");
  if (!("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
    animateMetricsCountUp();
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
    { rootMargin: "0px 0px -36px 0px", threshold: 0.06 }
  );
  reveals.forEach((el) => io.observe(el));

  const metricsBand = document.getElementById("metricsBand");
  if (metricsBand) {
    const mio = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          animateMetricsCountUp();
          mio.disconnect();
        }
      },
      { threshold: 0.22 }
    );
    mio.observe(metricsBand);
  }
}

function initTheatricalScrollEngine() {
  const header = document.getElementById("siteHeader");
  const scrollFill = document.getElementById("stageScrollFill");
  const railAct = document.getElementById("railAct");
  const railPct = document.getElementById("railPct");
  const heroImg = document.getElementById("heroStageImg");
  const heroBeam = document.getElementById("heroSpotlightBeam");
  const heroCounterBeam = document.getElementById("heroCounterBeam");
  const heroWordLeft = document.getElementById("heroWordLeft");
  const heroWordRight = document.getElementById("heroWordRight");
  const aboutImg = document.getElementById("aboutParallaxImg");
  const aboutInset = document.getElementById("aboutInsetCard");
  const aboutSection = document.getElementById("about");
  const processStage = document.getElementById("processStage");
  const processRailFill = document.getElementById("processRailFill");
  const footerWash = document.getElementById("footerLavenderWash");
  const footerMonument = document.getElementById("footerMonument");
  const navSections = ["about", "services", "works", "process", "packages", "contact"];
  const actSections = [...document.querySelectorAll("[data-act]")];

  let ticking = false;

  const updateFrame = () => {
    ticking = false;
    const y = window.scrollY || 0;
    const vh = window.innerHeight || 900;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    const totalProgress = Math.max(0, Math.min(1, y / maxScroll));
    const isMobile = window.innerWidth <= 860;

    // 1. Header solidity + Right-edge lavender thread + Live Act & %
    header?.classList.toggle("is-scrolled", y > 40);
    if (scrollFill) scrollFill.style.transform = `scaleY(${totalProgress.toFixed(4)})`;
    if (railPct) railPct.textContent = `${String(Math.round(totalProgress * 100)).padStart(2, "0")}%`;

    // Deterministic viewport reveal safety guard (no section can ever stay hidden!)
    document.querySelectorAll(".reveal-up:not(.is-visible), .reveal-curtain:not(.is-visible)").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.96 && r.bottom > 0) el.classList.add("is-visible");
    });

    // 2. Active Nav Spy & Act Telemetry
    let activeKey = "";
    for (const id of navSections) {
      const sec = document.getElementById(id);
      if (!sec) continue;
      const r = sec.getBoundingClientRect();
      if (r.top <= 170 && r.bottom > 120) activeKey = id;
    }
    document.querySelectorAll(".nav-link[data-nav]").forEach((a) => {
      a.classList.toggle("is-active", a.dataset.nav === activeKey);
    });
    if (railAct) {
      let currentAct = "ACT I";
      for (const sec of actSections) {
        const r = sec.getBoundingClientRect();
        if (r.top <= vh * 0.45) currentAct = sec.dataset.act;
      }
      railAct.textContent = currentAct;
    }

    // 3. Scroll-Lit Word-by-Word Editorial Manifesto (Works on Desktop & Mobile!)
    if (aboutSection && manifestoWords.length && !reducedMotion) {
      const ar = aboutSection.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (vh * 0.84 - ar.top) / (vh * 0.56)));
      const litCount = Math.floor(progress * manifestoWords.length);
      manifestoWords.forEach((word, i) => {
        word.classList.toggle("is-lit", i <= litCount || progress >= 0.85);
      });
    }

    // 4. Scroll-Drawn 4-Act Production Craft Laser Line (Desktop & Mobile!)
    if (processStage && processRailFill) {
      const pr = processStage.getBoundingClientRect();
      const pProg = Math.max(0, Math.min(1, (vh * 0.86 - pr.top) / (vh * 0.55)));
      processRailFill.style.transform = `scaleX(${pProg.toFixed(4)})`;
      document.querySelectorAll("[data-process-step]").forEach((card, i) => {
        card.classList.toggle("is-lit", pProg >= i * 0.24 + 0.05);
      });
    }

    // 5. Hero Volumetric Follow-Spot Beam + Subtle Title Parting
    const heroRatio = Math.max(0, Math.min(1, y / Math.max(420, vh)));
    if (heroBeam && !reducedMotion) {
      const deg = 22 - heroRatio * 18 + stageState.normX * 3.5;
      const shiftX = -heroRatio * 86 + stageState.normX * 22;
      heroBeam.style.transform = `translate3d(${shiftX.toFixed(1)}px, 0, 0) rotate(${deg.toFixed(2)}deg)`;
      heroBeam.style.opacity = String(1 - heroRatio * 0.44);
    }
    if (heroCounterBeam && !reducedMotion) {
      const deg = -20 + heroRatio * 14 - stageState.normX * 2.5;
      heroCounterBeam.style.transform = `rotate(${deg.toFixed(2)}deg)`;
    }

    if (!isMobile && !reducedMotion) {
      if (heroWordLeft && heroWordRight && y < vh) {
        const spread = heroRatio * 26;
        heroWordLeft.style.transform = `translate3d(${(-spread).toFixed(1)}px, 0, 0)`;
        heroWordRight.style.transform = `translate3d(${spread.toFixed(1)}px, 0, 0)`;
      }
      if (heroImg && y < vh * 1.25) {
        const scale = 1 + heroRatio * 0.11;
        heroImg.style.transform = `translate3d(0, ${(y * 0.13).toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      }
      if (aboutImg) {
        const ar = aboutImg.parentElement.getBoundingClientRect();
        if (ar.top < vh && ar.bottom > 0) {
          const t = (vh - ar.top) / (vh + ar.height) - 0.5;
          aboutImg.style.transform = `translate3d(0, ${(t * -34).toFixed(1)}px, 0)`;
          if (aboutInset) {
            aboutInset.style.transform = `translate3d(0, ${(t * 28).toFixed(1)}px, 0)`;
          }
        }
      }
      // Differential Spotlight Column Parallax + Subtle Velocity Skew in 3-Up Works
      const worksSec = document.getElementById("works");
      if (worksSec && !showAllGridMode) {
        const wr = worksSec.getBoundingClientRect();
        if (wr.top < vh && wr.bottom > 0) {
          const wt = (vh - wr.top) / (vh + wr.height) - 0.5;
          const skew = Math.max(-1.8, Math.min(1.8, stageState.velocity * 0.04));
          document.querySelectorAll("#worksGrid .work-card").forEach((card) => {
            const col = Number(card.dataset.col);
            const offset = col === 1 ? wt * -24 : wt * 14;
            card.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) skewY(${skew.toFixed(2)}deg)`;
          });
        }
      } else {
        document.querySelectorAll("#worksGrid .work-card").forEach((card) => {
          card.style.transform = "none";
        });
      }
      if (footerWash) {
        const fr = footerWash.parentElement.getBoundingClientRect();
        if (fr.top < vh && fr.bottom > 0) {
          const ft = (vh - fr.top) / (vh + fr.height) - 0.5;
          footerWash.style.transform = `translate3d(${(ft * -110).toFixed(1)}px, 0, 0)`;
          if (footerMonument) {
            const trackEm = 0.09 + Math.max(0, ft + 0.5) * 0.11;
            footerMonument.style.letterSpacing = `${trackEm.toFixed(3)}em`;
          }
        }
      }
    }
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateFrame);
      }
    },
    { passive: true }
  );
  if (isFinePointer && !reducedMotion) {
    window.addEventListener(
      "mousemove",
      () => {
        if (window.scrollY < window.innerHeight && !ticking) {
          ticking = true;
          requestAnimationFrame(updateFrame);
        }
      },
      { passive: true }
    );
  }
  updateFrame();
}

// ============================================================================
// 13. MOBILE DRAWER, CINEMATIC LIGHTBOX & DIRECT WHATSAPP BOOKING
// ============================================================================
function initMobileDrawer() {
  const drawer = document.getElementById("mobileDrawer");
  const openBtn = document.getElementById("mobileBurger");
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
    const list = currentFilteredWorks.length ? currentFilteredWorks : ALL_WORKS;
    lightboxIndex = ((idx % list.length) + list.length) % list.length;
    const item = list[lightboxIndex];
    if (!item || !lb) return;
    document.getElementById("lbImage").src = item.image;
    document.getElementById("lbImage").alt = item.title;
    document.getElementById("lbCounter").textContent = `${String(lightboxIndex + 1).padStart(2, "0")} / ${String(list.length).padStart(2, "0")}`;
    document.getElementById("lbKicker").textContent = `${item.badge} · ${item.categoryLabel}`;
    document.getElementById("lbTitle").textContent = item.title;
    document.getElementById("lbSpec").textContent = `${item.location} · ${item.spec}`;
    document.getElementById("lbSummary").textContent = item.summary;
    document.getElementById("lbInquireBtn").dataset.prefill = item.title;
    lb.hidden = false;
  };

  const openBooking = (serviceHint) => {
    if (selectEl && serviceHint) {
      const hint = serviceHint.toLowerCase();
      const match = [...selectEl.options].find(
        (o) =>
          o.value.toLowerCase().includes(hint) ||
          hint.includes(o.value.toLowerCase().split(" ")[0])
      );
      if (match) selectEl.value = match.value;
    }
    const items = [...selectedBundle];
    if (bundlePreview && bundleListText) {
      bundlePreview.hidden = items.length === 0;
      bundleListText.textContent = items.join("  ·  ");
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
    const card = e.target.closest("[data-work-idx]");
    if (card) {
      openLightbox(Number(card.dataset.workIdx));
      return;
    }

    const bookBtn = e.target.closest("[data-open-booking]");
    if (bookBtn) {
      e.preventDefault();
      openBooking(bookBtn.dataset.openBooking);
      return;
    }

    const closeBtn = e.target.closest("[data-close-modal]");
    if (closeBtn) {
      const target = document.getElementById(closeBtn.dataset.closeModal);
      if (target) target.hidden = true;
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
  const el = document.getElementById("noirToast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-shown");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-shown"), 3400);
}
