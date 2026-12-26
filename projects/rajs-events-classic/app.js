// ============================================================================
// RAJ'S EVENTS — CLASSIC EDITORIAL INTERACTION & SMOOTH SCROLL REVEAL ENGINE
// Simple, Effortless Navigation · Custom Scroll-Appearing Animations · Zero Lag
// ============================================================================

import {
  CLIENT,
  TRUST_PILLARS,
  PORTFOLIO_ITEMS,
  ALL_SERVICES,
  TESTIMONIALS
} from "./data.js";

let currentFilter = "featured";
let filteredPortfolio = [];
let lightboxIdx = 0;
let reviewIdx = 0;
let reviewTimer = null;

document.addEventListener("DOMContentLoaded", () => {
  renderServicesDropdown();
  renderTrustPillars();
  renderPortfolio("featured");
  renderAllNineServices();
  initTestimonialsSlider();
  initScrollHeaderAndNavSpy();
  initScrollRevealObserver();
  initSubtleHeroParallax();
  initPortfolioFilters();
  initMobileDrawer();
  initModalsAndBooking();
});

// ============================================================================
// 1. RENDER SERVICES DROPDOWN (ALL 9 SERVICES INSTANTLY NAVIGABLE FROM HEADER)
// ============================================================================
function renderServicesDropdown() {
  const menu = document.getElementById("servicesDropMenu");
  const wrap = document.getElementById("servicesDropdown");
  const btn = document.getElementById("servicesDropBtn");
  if (!menu) return;

  menu.innerHTML = ALL_SERVICES.map(
    (s) => `
      <a href="#service-${s.id}" class="drop-item" role="menuitem" data-jump-service="${s.id}">
        <span>${s.num}</span>${s.name}
      </a>`
  ).join("");

  btn?.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = wrap.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", String(open));
  });

  document.addEventListener("click", (e) => {
    if (wrap && !wrap.contains(e.target)) {
      wrap.classList.remove("is-open");
      btn?.setAttribute("aria-expanded", "false");
    }
  });

  menu.addEventListener("click", (e) => {
    const link = e.target.closest("[data-jump-service]");
    if (!link) return;
    wrap?.classList.remove("is-open");
    btn?.setAttribute("aria-expanded", "false");
    highlightServiceCard(link.dataset.jumpService);
  });
}

function highlightServiceCard(id) {
  const card = document.getElementById(`service-${id}`);
  if (!card) return;
  document.querySelectorAll(".service-card.is-highlighted").forEach((c) => c.classList.remove("is-highlighted"));
  card.classList.add("is-highlighted");
  setTimeout(() => card.classList.remove("is-highlighted"), 2600);
}

// ============================================================================
// 2. RENDER 4-COLUMN TRUST PILLARS
// ============================================================================
const PILLAR_ICONS = {
  layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3L2 8l10 5 10-5-10-5z"/><path d="M2 13l10 5 10-5"/><path d="M2 18l10 5 10-5"/></svg>`,
  heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 20.5s-7.5-4.8-9.2-9.2C1.6 8.2 3.8 5 7 5c1.9 0 3.6 1 5 2.7C13.4 6 15.1 5 17 5c3.2 0 5.4 3.2 4.2 6.3-1.7 4.4-9.2 9.2-9.2 9.2z"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>`,
  award: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="9" r="5.5"/><path d="M8.5 14L7 21l5-2.5L17 21l-1.5-7"/></svg>`
};

function renderTrustPillars() {
  const grid = document.getElementById("pillarsGrid");
  if (!grid) return;
  grid.innerHTML = TRUST_PILLARS.map(
    (p, idx) => `
      <div class="pillar-card reveal-on-scroll" style="transition-delay:${idx * 75}ms">
        <span class="pillar-icon" aria-hidden="true">${PILLAR_ICONS[p.icon] || ""}</span>
        <div class="pillar-copy">
          <h3>${p.title}</h3>
          <p>${p.text}</p>
        </div>
      </div>`
  ).join("");
}

// ============================================================================
// 3. RENDER FEATURED WORK 5-COLUMN GALLERY + FILTERING
// ============================================================================
function renderPortfolio(filterKey) {
  const grid = document.getElementById("portfolioGrid");
  if (!grid) return;

  currentFilter = filterKey;
  if (filterKey === "featured") {
    filteredPortfolio = PORTFOLIO_ITEMS.filter((item) => item.featured);
  } else if (filterKey === "all") {
    filteredPortfolio = [...PORTFOLIO_ITEMS];
  } else {
    filteredPortfolio = PORTFOLIO_ITEMS.filter((item) => item.category === filterKey);
  }

  grid.innerHTML = filteredPortfolio
    .map(
      (item, idx) => `
      <article class="portfolio-card reveal-on-scroll is-visible" style="transition-delay:${(idx % 5) * 65}ms" data-lb-index="${idx}" tabindex="0" role="button" aria-label="View ${item.title}">
        <img src="${item.image}" alt="${item.title}" decoding="async" />
        <div class="portfolio-card-meta">
          <strong>${item.label}</strong>
          <span>${item.count}</span>
        </div>
      </article>`
    )
    .join("");

  const toggleBtn = document.getElementById("toggleGalleryBtn");
  if (toggleBtn) {
    const labelSpan = toggleBtn.querySelector("span:first-child");
    if (labelSpan) {
      labelSpan.textContent = filterKey === "all" ? "SHOW FEATURED 5" : "VIEW ALL 10 HIGHLIGHTS";
    }
  }
}

function initPortfolioFilters() {
  const bar = document.getElementById("portfolioFilters");
  bar?.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-chip");
    if (!btn) return;
    bar.querySelectorAll(".filter-chip").forEach((c) => {
      c.classList.toggle("is-active", c === btn);
      c.setAttribute("aria-selected", String(c === btn));
    });
    renderPortfolio(btn.dataset.filter);
  });

  document.getElementById("toggleGalleryBtn")?.addEventListener("click", () => {
    const nextFilter = currentFilter === "all" ? "featured" : "all";
    bar?.querySelectorAll(".filter-chip").forEach((c) => {
      const match = c.dataset.filter === nextFilter;
      c.classList.toggle("is-active", match);
      c.setAttribute("aria-selected", String(match));
    });
    renderPortfolio(nextFilter);
  });
}

// ============================================================================
// 4. RENDER ALL 9 SPECIALIZED SERVICES (DETAILED TO THE CORE!)
// ============================================================================
function renderAllNineServices() {
  const grid = document.getElementById("servicesGrid");
  if (!grid) return;

  grid.innerHTML = ALL_SERVICES.map(
    (s, idx) => `
      <article class="service-card reveal-on-scroll" id="service-${s.id}" style="transition-delay:${(idx % 3) * 80}ms">
        <div class="service-media">
          <img src="${s.image}" alt="${s.name} — RAJ'S EVENTS Bengaluru" decoding="async" />
          <span class="service-num-pill">${s.num}</span>
        </div>
        <div class="service-body">
          <span class="service-tagline">${s.tagline}</span>
          <h3 class="service-title">${s.name}</h3>
          <p class="service-desc">${s.description}</p>
          <ul class="service-highlights">
            ${s.highlights.map((h) => `<li>${h}</li>`).join("")}
          </ul>
          <button type="button" class="service-inquire-btn" data-open-booking="${s.name}">
            <span>Get Best Deal</span>
            <span aria-hidden="true">&rarr;</span>
          </button>
        </div>
      </article>`
  ).join("");
}

// ============================================================================
// 5. TESTIMONIALS SLIDER (SMOOTH CROSSFADE + AUTO-ROTATE)
// ============================================================================
function initTestimonialsSlider() {
  const dotsWrap = document.getElementById("reviewDots");
  if (!dotsWrap) return;

  dotsWrap.innerHTML = TESTIMONIALS.map(
    (_, i) =>
      `<button type="button" class="rev-dot ${i === 0 ? "is-active" : ""}" data-rev-dot="${i}" aria-label="Show review ${i + 1}"></button>`
  ).join("");

  const renderReview = (idx) => {
    reviewIdx = ((idx % TESTIMONIALS.length) + TESTIMONIALS.length) % TESTIMONIALS.length;
    const item = TESTIMONIALS[reviewIdx];
    const qEl = document.getElementById("reviewQuote");
    const aEl = document.getElementById("reviewAuthor");
    const rEl = document.getElementById("reviewRole");
    const avEl = document.getElementById("reviewAvatar");

    if (qEl) qEl.textContent = item.quote;
    if (aEl) aEl.textContent = item.author;
    if (rEl) rEl.textContent = item.role;
    if (avEl) avEl.textContent = item.initials;

    dotsWrap.querySelectorAll(".rev-dot").forEach((d, i) => {
      d.classList.toggle("is-active", i === reviewIdx);
    });
  };

  renderReview(0);

  dotsWrap.addEventListener("click", (e) => {
    const dot = e.target.closest("[data-rev-dot]");
    if (!dot) return;
    renderReview(Number(dot.dataset.revDot));
    restartAuto();
  });

  document.getElementById("revPrevBtn")?.addEventListener("click", () => {
    renderReview(reviewIdx - 1);
    restartAuto();
  });

  document.getElementById("revNextBtn")?.addEventListener("click", () => {
    renderReview(reviewIdx + 1);
    restartAuto();
  });

  const restartAuto = () => {
    clearInterval(reviewTimer);
    reviewTimer = setInterval(() => renderReview(reviewIdx + 1), 5800);
  };
  restartAuto();
}

// ============================================================================
// 6. SMOOTH SCROLL HEADER, ACTIVE NAV SPY & FLOATING QUICK-CONTACT BAR
// ============================================================================
function initScrollHeaderAndNavSpy() {
  const header = document.getElementById("siteHeader");
  const fab = document.getElementById("quickFab");
  const sections = ["home", "portfolio", "services", "about", "reviews", "contact"];

  const onScroll = () => {
    const y = window.scrollY || 0;
    header?.classList.toggle("is-scrolled", y > 48);
    fab?.classList.toggle("is-shown", y > 460);

    let active = "home";
    for (const id of sections) {
      const el = document.getElementById(id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= 160 && rect.bottom > 140) {
        active = id;
      }
    }

    document.querySelectorAll(".nav-link[data-nav]").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.nav === active);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// ============================================================================
// 7. CUSTOM SMOOTH SCROLL-APPEARING ANIMATIONS (INTERSECTION OBSERVER)
// ============================================================================
function initScrollRevealObserver() {
  const targets = document.querySelectorAll(".reveal-on-scroll");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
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
    { rootMargin: "0px 0px -48px 0px", threshold: 0.08 }
  );

  targets.forEach((el) => io.observe(el));
}

function initSubtleHeroParallax() {
  const img = document.getElementById("heroBgImg");
  if (!img) return;
  let ticking = false;

  const update = () => {
    ticking = false;
    if (window.innerWidth <= 860) {
      img.style.transform = "none";
      return;
    }
    const y = Math.min(window.scrollY || 0, 900);
    img.style.transform = `translate3d(0, ${(y * 0.14).toFixed(1)}px, 0)`;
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
}

// ============================================================================
// 8. MOBILE NAVIGATION DRAWER
// ============================================================================
function initMobileDrawer() {
  const drawer = document.getElementById("mobileDrawer");
  const openBtn = document.getElementById("mobileMenuBtn");
  const closeBtn = document.getElementById("drawerCloseBtn");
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

// ============================================================================
// 9. PORTFOLIO LIGHTBOX & WHATSAPP DIRECT BOOKING MODAL
// ============================================================================
function initModalsAndBooking() {
  const lbModal = document.getElementById("lightboxModal");
  const bookModal = document.getElementById("bookingModal");
  const selectEl = document.getElementById("bmServiceSelect");

  const openLightbox = (idx, useAll = false) => {
    const list = useAll ? PORTFOLIO_ITEMS : filteredPortfolio.length ? filteredPortfolio : PORTFOLIO_ITEMS;
    if (useAll) filteredPortfolio = [...PORTFOLIO_ITEMS];
    lightboxIdx = ((idx % list.length) + list.length) % list.length;
    const item = list[lightboxIdx];
    if (!item || !lbModal) return;

    document.getElementById("lbImage").src = item.image;
    document.getElementById("lbImage").alt = item.title;
    document.getElementById("lbLabel").textContent = `${item.label} · ${item.count}`;
    document.getElementById("lbTitle").textContent = item.title;
    document.getElementById("lbCaption").textContent = item.caption;
    document.getElementById("lbBookBtn").dataset.prefill = item.label;
    lbModal.hidden = false;
  };

  const openBooking = (serviceName) => {
    if (selectEl && serviceName) {
      const match = [...selectEl.options].find((o) =>
        o.value.toLowerCase().includes(serviceName.toLowerCase()) ||
        serviceName.toLowerCase().includes(o.value.toLowerCase().split(" ")[0])
      );
      if (match) selectEl.value = match.value;
    }
    if (bookModal) bookModal.hidden = false;
  };

  document.getElementById("heroReelBtn")?.addEventListener("click", () => openLightbox(0, true));
  document.getElementById("lbPrevBtn")?.addEventListener("click", () => openLightbox(lightboxIdx - 1));
  document.getElementById("lbNextBtn")?.addEventListener("click", () => openLightbox(lightboxIdx + 1));

  document.getElementById("lbBookBtn")?.addEventListener("click", (e) => {
    if (lbModal) lbModal.hidden = true;
    openBooking(e.currentTarget.dataset.prefill || "Wedding Planners");
  });

  document.addEventListener("click", (e) => {
    const lbCard = e.target.closest("[data-lb-index]");
    if (lbCard) {
      openLightbox(Number(lbCard.dataset.lbIndex));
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

  [lbModal, bookModal].forEach((m) => {
    m?.addEventListener("click", (e) => {
      if (e.target === m) m.hidden = true;
    });
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lbModal) lbModal.hidden = true;
      if (bookModal) bookModal.hidden = true;
    } else if (lbModal && !lbModal.hidden) {
      if (e.key === "ArrowLeft") openLightbox(lightboxIdx - 1);
      if (e.key === "ArrowRight") openLightbox(lightboxIdx + 1);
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
      fd.get("date") ? `Event Date: ${fd.get("date")}` : "",
      fd.get("notes") ? `Details: ${fd.get("notes")}` : ""
    ]
      .filter(Boolean)
      .join("\n");

    window.open(`${CLIENT.whatsappBase}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    if (bookModal) bookModal.hidden = true;
    e.currentTarget.reset();
    showToast("Opening WhatsApp inquiry to RAJ'S EVENTS (+91 74116 37807)");
  });
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("siteToast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-shown");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-shown"), 3400);
}
