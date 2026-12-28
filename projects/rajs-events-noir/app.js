// ============================================================================
// RAJ'S EVENTS — NOIR LAVENDER THEATRICAL SCROLL CHOREOGRAPHY ENGINE
// Innovative Scroll-Steered Volumetric Follow-Spot, Curtain Shutter Unmasking,
// Scroll-Driven Spotlight Works Gallery, Count-Up Metrics & Ledger Line Draw
// ============================================================================

import {
  CLIENT,
  STUDIO_METRICS,
  SERVICES,
  ALL_WORKS
} from "./data.js";

let activeFilter = "all";
let showAllGridMode = false;
let workPageIndex = 0;
let currentFilteredWorks = [...ALL_WORKS];
let lightboxIndex = 0;
let metricsCounted = false;

document.addEventListener("DOMContentLoaded", () => {
  renderMetrics();
  renderAllNineServices();
  renderWorksGallery();
  renderPackagesLedger();
  initWorksControls();
  initMobileDrawer();
  initModalsAndBooking();
  initScrollRevealObservers();
  initTheatricalScrollEngine();
});

// ============================================================================
// 1. RENDER 4 THEATRICAL METRICS (COUNT-UP TRIGGERED ON SCROLL)
// ============================================================================
function renderMetrics() {
  const grid = document.getElementById("metricsGrid");
  if (!grid) return;
  grid.innerHTML = STUDIO_METRICS.map(
    (m, i) => `
      <div class="metric-item reveal-up" style="transition-delay:${i * 90}ms">
        <span class="metric-num" data-target="${m.target}" data-prefix="${m.prefix}" data-suffix="${m.suffix}">
          ${m.prefix}${m.target}${m.suffix}
        </span>
        <span class="metric-label">${m.label}</span>
      </div>`
  ).join("");
}

function animateMetricsCountUp() {
  if (metricsCounted) return;
  metricsCounted = true;
  document.querySelectorAll(".metric-num[data-target]").forEach((el) => {
    const target = Number(el.dataset.target);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const duration = 1100;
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
// 2. RENDER ALL 9 SQUARE SERVICE CARDS (EXACT 'КЛАССЫ' LAYOUT)
// ============================================================================
function renderAllNineServices() {
  const grid = document.getElementById("servicesGrid");
  if (!grid) return;
  grid.innerHTML = SERVICES.map(
    (s, idx) => `
      <article class="service-card reveal-up" id="svc-${s.id}" style="transition-delay:${(idx % 3) * 90}ms">
        <div class="service-sq-frame">
          <img src="${s.image}" alt="${s.name} — RAJ'S EVENTS Bengaluru" decoding="async" />
          <span class="service-sq-num">${s.num}</span>
        </div>
        <h3 class="service-title">${s.name}</h3>
        <p class="service-desc">${s.shortDesc}</p>
        <button type="button" class="service-book-btn" data-open-booking="${s.name}">BOOK SERVICE</button>
      </article>`
  ).join("");
}

// ============================================================================
// 3. RENDER ALL 12 WORKS (3-UP SPOTLIGHT CAROUSEL OR FULL 12-WORK GRID)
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
      return `
        <article class="work-card" data-work-idx="${globalIdx}" data-col="${localIdx % 3}" tabindex="0" role="button" aria-label="View ${w.title}">
          <div class="work-portrait-box">
            <img src="${w.image}" alt="${w.title} — RAJ'S EVENTS" decoding="async" />
            <span class="work-badge">${w.badge}</span>
          </div>
          <h3 class="work-title">${w.title}</h3>
          <span class="work-meta">${w.categoryLabel}</span>
        </article>`;
    })
    .join("");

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
// 4. RENDER PACKAGES & DEALS LEDGER (EXACT THIN-BORDERED DOTTED ROWS!)
// ============================================================================
function renderPackagesLedger() {
  const list = document.getElementById("ledgerList");
  if (!list) return;

  list.innerHTML = SERVICES.map(
    (s, idx) => `
      <div class="ledger-item reveal-up ${idx === 0 ? "is-open" : ""}" style="transition-delay:${idx * 45}ms">
        <button type="button" class="ledger-trigger" aria-expanded="${idx === 0 ? "true" : "false"}">
          <span class="ledger-name"><small>${s.num}</small>${s.name}</span>
          <span class="ledger-dots" aria-hidden="true"></span>
          <span class="ledger-deal">${s.dealLabel}</span>
        </button>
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

// ============================================================================
// 5. INNOVATIVE THEATRICAL SCROLL ENGINE (FOLLOW-SPOT BEAM + DEPTH PARALLAX)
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
    { rootMargin: "0px 0px -44px 0px", threshold: 0.08 }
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
      { threshold: 0.25 }
    );
    mio.observe(metricsBand);
  }
}

function initTheatricalScrollEngine() {
  const header = document.getElementById("siteHeader");
  const scrollFill = document.getElementById("stageScrollFill");
  const heroImg = document.getElementById("heroStageImg");
  const heroBeam = document.getElementById("heroSpotlightBeam");
  const aboutImg = document.getElementById("aboutParallaxImg");
  const metricsWash = document.getElementById("metricsSpotlightWash");
  const footerWash = document.getElementById("footerLavenderWash");
  const navSections = ["about", "services", "works", "packages", "contact"];

  let ticking = false;

  const updateFrame = () => {
    ticking = false;
    const y = window.scrollY || 0;
    const vh = window.innerHeight || 900;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    const totalProgress = Math.max(0, Math.min(1, y / maxScroll));
    const isMobile = window.innerWidth <= 860;

    // 1. Header solidity + Right-edge lavender progress thread + Deterministic reveal guard
    header?.classList.toggle("is-scrolled", y > 40);
    if (scrollFill) {
      scrollFill.style.transform = `scaleY(${totalProgress.toFixed(4)})`;
    }
    document.querySelectorAll(".reveal-up:not(.is-visible), .reveal-curtain:not(.is-visible)").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.96 && r.bottom > 0) {
        el.classList.add("is-visible");
      }
    });

    // 2. Active Nav Spy
    let activeKey = "";
    for (const id of navSections) {
      const sec = document.getElementById(id);
      if (!sec) continue;
      const r = sec.getBoundingClientRect();
      if (r.top <= 160 && r.bottom > 120) activeKey = id;
    }
    document.querySelectorAll(".nav-link[data-nav]").forEach((a) => {
      a.classList.toggle("is-active", a.dataset.nav === activeKey);
    });

    // 3. Scroll-Steered Diagonal Theatrical Follow-Spot Beam on Hero
    const heroRatio = Math.max(0, Math.min(1, y / Math.max(420, vh)));
    if (heroBeam) {
      const deg = 22 - heroRatio * 18;
      const shiftX = -heroRatio * 80;
      heroBeam.style.transform = `translate3d(${shiftX.toFixed(1)}px, 0, 0) rotate(${deg.toFixed(2)}deg)`;
      heroBeam.style.opacity = String(1 - heroRatio * 0.45);
    }

    if (!isMobile) {
      // 4. Subtle Optical Stage Depth Parallax (Hero & About Square)
      if (heroImg && y < vh * 1.25) {
        heroImg.style.transform = `translate3d(0, ${(y * 0.14).toFixed(1)}px, 0)`;
      }
      if (aboutImg) {
        const ar = aboutImg.parentElement.getBoundingClientRect();
        if (ar.top < vh && ar.bottom > 0) {
          const t = (vh - ar.top) / (vh + ar.height) - 0.5;
          aboutImg.style.transform = `translate3d(0, ${(t * -32).toFixed(1)}px, 0)`;
        }
      }
      // 5. Differential Spotlight Column Depth Drift in 3-Up Works Gallery
      const worksSec = document.getElementById("works");
      if (worksSec && !showAllGridMode) {
        const wr = worksSec.getBoundingClientRect();
        if (wr.top < vh && wr.bottom > 0) {
          const wt = (vh - wr.top) / (vh + wr.height) - 0.5;
          document.querySelectorAll("#worksGrid .work-card").forEach((card) => {
            const col = Number(card.dataset.col);
            const offset = col === 1 ? wt * -24 : wt * 14;
            card.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
          });
        }
      } else {
        document.querySelectorAll("#worksGrid .work-card").forEach((card) => {
          card.style.transform = "none";
        });
      }
      // 6. Atmospheric Lavender Spotlight Sweeps on Metrics & Footer
      if (metricsWash) {
        const mr = metricsWash.parentElement.getBoundingClientRect();
        if (mr.top < vh && mr.bottom > 0) {
          const mt = (vh - mr.top) / (vh + mr.height) - 0.5;
          metricsWash.style.transform = `translate3d(${(mt * 140).toFixed(1)}px, 0, 0)`;
        }
      }
      if (footerWash) {
        const fr = footerWash.parentElement.getBoundingClientRect();
        if (fr.top < vh && fr.bottom > 0) {
          const ft = (vh - fr.top) / (vh + fr.height) - 0.5;
          footerWash.style.transform = `translate3d(${(ft * -110).toFixed(1)}px, 0, 0)`;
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
  updateFrame();
}

// ============================================================================
// 6. MOBILE DRAWER, LIGHTBOX & DIRECT WHATSAPP BOOKING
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

  const openLightbox = (idx) => {
    const list = currentFilteredWorks.length ? currentFilteredWorks : ALL_WORKS;
    lightboxIndex = ((idx % list.length) + list.length) % list.length;
    const item = list[lightboxIndex];
    if (!item || !lb) return;
    document.getElementById("lbImage").src = item.image;
    document.getElementById("lbImage").alt = item.title;
    document.getElementById("lbKicker").textContent = `${item.badge} · ${item.categoryLabel}`;
    document.getElementById("lbTitle").textContent = item.title;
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
    if (bm) bm.hidden = false;
  };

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
    const msg = [
      "Hi RAJ'S EVENTS! I would like to book an event & get the best deal:",
      `Name: ${fd.get("name")}`,
      `Phone: ${fd.get("phone")}`,
      `Service: ${fd.get("service")}`,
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
