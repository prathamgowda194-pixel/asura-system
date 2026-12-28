// ============================================================================
// RAJ'S EVENTS — POP-WAVE CELEBRATION MIX ENGINE (v1)
// Interactive Hero Celebration Capsule + GPU Confetti Burst · Liquid Wave
// Scroll Parallax · 9 Signature Services Carousel & Combo Mixer ·
// All 12 Works Lightbox · Happy Customers Carousel · Direct WhatsApp Desk
// ============================================================================

import {
  CLIENT,
  HERO_MIXES,
  SIGNATURE_SERVICES,
  ALL_WORKS,
  LOVE_PILLARS,
  HAPPY_CUSTOMERS
} from "./data.js";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

let activeHeroMix = 0;
let svcPageIdx = 0;
let showAllServices = false;
let workFilter = "all";
let showAllWorks = false;
let workPageIdx = 0;
let happyIdx = 0;
let lightboxIdx = 0;
const comboSet = new Set();

let triggerConfettiBurst = () => {};

document.addEventListener("DOMContentLoaded", () => {
  initConfettiCanvas();
  initHeroFlavorMixer();
  renderSignatureServices();
  initSignatureControls();
  renderWorksSection();
  initWorksControls();
  renderLovePillars();
  initHappyCustomers();
  initComboSystem();
  initMobileDrawer();
  initModalsAndBooking();
  initObservers();
  initCursorAndMagnetics();
  initSmoothScrollAndAnchors();
  initLiquidWaveScroll();
  bindTiltPop(document);
});

// ============================================================================
// 1. LIVE GPU CONFETTI & CELEBRATION RIBBON BURST CANVAS
// ============================================================================
function initConfettiCanvas() {
  const canvas = document.getElementById("heroConfettiCanvas");
  const hero = document.getElementById("hero");
  if (!canvas || !hero || reducedMotion) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let w = 0;
  let h = 0;
  let visible = true;
  const dpr = Math.min(1.5, window.devicePixelRatio || 1);
  const colors = ["#FF739E", "#FDE588", "#4EB5E8", "#A699F5", "#FFFFFF", "#FDB93B"];
  const particles = [];

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    w = r.width;
    h = r.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener("resize", resize, { passive: true });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    }).observe(hero);
  }

  triggerConfettiBurst = (count = 26) => {
    if (!w || !h) resize();
    const ox = w * 0.5;
    const oy = h * 0.24;
    for (let i = 0; i < count; i++) {
      const angle = -Math.PI * 0.85 + Math.random() * Math.PI * 0.7;
      const speed = 2.6 + Math.random() * 4.4;
      particles.push({
        x: ox + (Math.random() - 0.5) * 40,
        y: oy + (Math.random() - 0.5) * 16,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.22,
        w: 5 + Math.random() * 6,
        h: 3 + Math.random() * 4,
        color: colors[i % colors.length],
        life: 1
      });
    }
  };

  // Gentle ambient celebration sparkles + burst particles
  const ambient = Array.from({ length: 14 }, (_, i) => ({
    x: Math.random() * 380,
    y: Math.random() * 360,
    r: 1.8 + Math.random() * 2.2,
    vy: -(0.22 + Math.random() * 0.35),
    phase: Math.random() * Math.PI * 2,
    color: colors[i % colors.length]
  }));

  setTimeout(() => triggerConfettiBurst(24), 260);

  const loop = (t) => {
    if (visible && w > 0 && h > 0) {
      ctx.clearRect(0, 0, w, h);
      const sec = t * 0.002;
      for (const a of ambient) {
        a.y += a.vy;
        if (a.y < -10) {
          a.y = h + 8;
          a.x = Math.random() * w;
        }
        ctx.globalAlpha = 0.35 + 0.4 * (0.5 + 0.5 * Math.sin(sec + a.phase));
        ctx.fillStyle = a.color;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.12;
        p.vx *= 0.985;
        p.rot += p.vrot;
        p.life -= 0.015;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

// ============================================================================
// 2. HERO CELEBRATION FLAVOR MIXER
// ============================================================================
function initHeroFlavorMixer() {
  const bar = document.getElementById("heroFlavorBar");
  const capsule = document.getElementById("heroCapsule");
  const img = document.getElementById("heroCapsuleImg");
  const tag = document.getElementById("capsuleFlavorTag");
  const blob = document.getElementById("heroButterBlob");
  if (!bar || !capsule) return;

  bar.innerHTML = HERO_MIXES.map(
    (m, i) => `
      <button type="button" class="flavor-orb-btn ${i === 0 ? "is-active" : ""}" data-mix-idx="${i}" role="tab" aria-selected="${i === 0 ? "true" : "false"}">
        <i style="--orb:${m.orbColor}"></i>
        <span>${m.label}</span>
      </button>`
  ).join("");

  const selectMix = (idx, burst = true) => {
    activeHeroMix = ((idx % HERO_MIXES.length) + HERO_MIXES.length) % HERO_MIXES.length;
    const m = HERO_MIXES[activeHeroMix];
    if (img) {
      img.style.opacity = "0.55";
      setTimeout(() => {
        img.src = m.image;
        img.alt = `${m.tag} — RAJ'S EVENTS Bengaluru`;
        img.style.opacity = "1";
      }, 95);
    }
    if (tag) tag.textContent = m.tag;
    if (blob) blob.style.background = m.blobColor;
    bar.querySelectorAll(".flavor-orb-btn").forEach((b, i) => {
      b.classList.toggle("is-active", i === activeHeroMix);
      b.setAttribute("aria-selected", String(i === activeHeroMix));
    });
    if (burst) triggerConfettiBurst(28);
  };

  bar.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-mix-idx]");
    if (btn) selectMix(Number(btn.dataset.mixIdx), true);
  });
  capsule.addEventListener("click", () => selectMix(activeHeroMix + 1, true));
  capsule.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      selectMix(activeHeroMix + 1, true);
    }
  });
}

// ============================================================================
// 3. ALL 9 SIGNATURE SERVICES (EXACT 4-COLOR POP CARDS + SHOW ALL 9 TOGGLE)
// ============================================================================
function renderSignatureServices() {
  const grid = document.getElementById("signatureGrid");
  const toggleBtn = document.getElementById("toggleAllServicesBtn");
  const prevBtn = document.getElementById("svcPrevBtn");
  const nextBtn = document.getElementById("svcNextBtn");
  if (!grid) return;

  const perPage = 4;
  const totalPages = Math.ceil(SIGNATURE_SERVICES.length / perPage);
  svcPageIdx = ((svcPageIdx % totalPages) + totalPages) % totalPages;

  const list = showAllServices
    ? SIGNATURE_SERVICES
    : SIGNATURE_SERVICES.slice(svcPageIdx * perPage, svcPageIdx * perPage + perPage);

  grid.innerHTML = list
    .map((s) => {
      const inCombo = comboSet.has(s.name);
      return `
        <article class="sig-card">
          <div class="sig-swatch-box swatch-${s.swatch} tilt-pop" data-open-booking="${s.name}" data-cursor="BOOK">
            <span class="sig-num-chip">${s.num}</span>
            <button type="button" class="sig-mix-btn ${inCombo ? "is-selected" : ""}" data-toggle-combo="${s.name}" aria-label="Add ${s.name} to combo" aria-pressed="${inCombo}">${inCombo ? "✓" : "+"}</button>
            <div class="sig-photo-arch">
              <img src="${s.image}" alt="${s.name} — RAJ'S EVENTS Bengaluru" decoding="async" />
            </div>
          </div>
          <h3 class="sig-title">${s.name}</h3>
          <p class="sig-desc">${s.shortLine}</p>
          <button type="button" class="sig-deal-link" data-open-booking="${s.name}">${s.deal} &rarr;</button>
        </article>`;
    })
    .join("");

  bindTiltPop(grid);

  if (toggleBtn) {
    toggleBtn.textContent = showAllServices ? "4-Up Carousel" : "Show All 9";
    toggleBtn.classList.toggle("is-active", showAllServices);
  }
  if (prevBtn) prevBtn.style.display = showAllServices ? "none" : "inline-flex";
  if (nextBtn) nextBtn.style.display = showAllServices ? "none" : "inline-flex";
}

function initSignatureControls() {
  document.getElementById("toggleAllServicesBtn")?.addEventListener("click", () => {
    showAllServices = !showAllServices;
    renderSignatureServices();
  });
  document.getElementById("svcPrevBtn")?.addEventListener("click", () => {
    svcPageIdx -= 1;
    renderSignatureServices();
  });
  document.getElementById("svcNextBtn")?.addEventListener("click", () => {
    svcPageIdx += 1;
    renderSignatureServices();
  });
}

// ============================================================================
// 4. ALL 12 WORKS SHOWCASE ("ALL 12 REAL WORKS & STAGES")
// ============================================================================
function getFilteredWorks() {
  if (workFilter === "all") return [...ALL_WORKS];
  if (workFilter === "real") return ALL_WORKS.filter((w) => w.category === "real");
  if (workFilter === "weddings") {
    return ALL_WORKS.filter(
      (w) => w.category === "weddings" || w.id === "w-01" || w.id === "w-02" || w.id === "w-03"
    );
  }
  return ALL_WORKS.filter((w) => w.category === "stage" || w.id === "w-04" || w.id === "w-05");
}

function renderWorksSection() {
  const grid = document.getElementById("worksPopGrid");
  const dots = document.getElementById("worksDots");
  const pager = document.getElementById("worksPager");
  const toggleBtn = document.getElementById("toggleAllWorksBtn");
  if (!grid) return;

  const list = getFilteredWorks();
  const perPage = 3;
  const totalPages = Math.max(1, Math.ceil(list.length / perPage));
  workPageIdx = ((workPageIdx % totalPages) + totalPages) % totalPages;

  const visible = showAllWorks
    ? list
    : list.slice(workPageIdx * perPage, workPageIdx * perPage + perPage);

  grid.innerHTML = visible
    .map((w) => {
      const masterIdx = ALL_WORKS.findIndex((item) => item.id === w.id);
      return `
        <article class="work-pop-card" data-work-open="${masterIdx}" data-cursor="VIEW" role="button" tabindex="0" aria-label="Inspect ${w.title}">
          <div class="work-pop-media">
            <img src="${w.image}" alt="${w.title} — RAJ'S EVENTS" decoding="async" />
            <span class="work-pop-badge ${w.badge !== "REAL WORK" ? "is-sig" : ""}">${w.badge}</span>
          </div>
          <div class="work-pop-body">
            <small>${w.categoryLabel}</small>
            <h3>${w.title}</h3>
            <p>${w.spec}</p>
          </div>
        </article>`;
    })
    .join("");

  if (dots) {
    dots.innerHTML = Array.from({ length: totalPages })
      .map(
        (_, i) =>
          `<button type="button" class="pager-dot ${i === workPageIdx ? "is-active" : ""}" data-wpage="${i}" aria-label="Works page ${i + 1}"></button>`
      )
      .join("");
  }
  pager?.classList.toggle("is-hidden", showAllWorks || totalPages <= 1);
  if (toggleBtn) {
    toggleBtn.textContent = showAllWorks ? "3-Up View" : `Show All ${list.length}`;
    toggleBtn.classList.toggle("is-active", showAllWorks);
  }
}

function initWorksControls() {
  const bar = document.getElementById("workFilters");
  bar?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    workFilter = btn.dataset.filter;
    workPageIdx = 0;
    bar.querySelectorAll("[data-filter]").forEach((p) => {
      p.classList.toggle("is-active", p === btn);
      p.setAttribute("aria-selected", String(p === btn));
    });
    renderWorksSection();
  });

  document.getElementById("toggleAllWorksBtn")?.addEventListener("click", () => {
    showAllWorks = !showAllWorks;
    renderWorksSection();
  });
  document.getElementById("worksPrevBtn")?.addEventListener("click", () => {
    workPageIdx -= 1;
    renderWorksSection();
  });
  document.getElementById("worksNextBtn")?.addEventListener("click", () => {
    workPageIdx += 1;
    renderWorksSection();
  });
  document.getElementById("worksDots")?.addEventListener("click", (e) => {
    const dot = e.target.closest("[data-wpage]");
    if (!dot) return;
    workPageIdx = Number(dot.dataset.wpage);
    renderWorksSection();
  });
}

// ============================================================================
// 5. "WHY YOU'LL LOVE US" 4 WHITE CARDS & "HAPPY CUSTOMERS" CAROUSEL
// ============================================================================
function iconSvg(kind) {
  if (kind === "sparkles") {
    return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/></svg>';
  }
  if (kind === "tag") {
    return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1.5" fill="currentColor"/></svg>';
  }
  if (kind === "flower") {
    return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 2a4 4 0 0 1 0 8 4 4 0 0 1 0-8zm0 12a4 4 0 0 1 0 8 4 4 0 0 1 0-8zM2 12a4 4 0 0 1 8 0 4 4 0 0 1-8 0zm12 0a4 4 0 0 1 8 0 4 4 0 0 1-8 0z"/></svg>';
  }
  return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/></svg>';
}

function renderLovePillars() {
  const grid = document.getElementById("loveGrid");
  if (!grid) return;
  grid.innerHTML = LOVE_PILLARS.map(
    (p, i) => `
      <article class="love-card reveal-pop" style="transition-delay:${i * 70}ms">
        <div class="love-icon tint-${p.tint}">${iconSvg(p.icon)}</div>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
      </article>`
  ).join("");
}

function initHappyCustomers() {
  const qEl = document.getElementById("happyQuote");
  const aEl = document.getElementById("happyAuthor");
  const eEl = document.getElementById("happyEvent");
  const imgEl = document.getElementById("happyAvatarImg");
  const dotsWrap = document.getElementById("happyDots");
  if (!qEl || !dotsWrap) return;

  const render = (idx) => {
    happyIdx = ((idx % HAPPY_CUSTOMERS.length) + HAPPY_CUSTOMERS.length) % HAPPY_CUSTOMERS.length;
    const c = HAPPY_CUSTOMERS[happyIdx];
    qEl.textContent = `“${c.quote}”`;
    aEl.textContent = c.author;
    eEl.textContent = c.event;
    if (imgEl) {
      imgEl.src = c.image;
      imgEl.alt = `${c.author} — ${c.event}`;
    }
    dotsWrap.innerHTML = HAPPY_CUSTOMERS.map(
      (_, i) =>
        `<button type="button" class="happy-dot ${i === happyIdx ? "is-active" : ""}" data-hidx="${i}" aria-label="Review ${i + 1}"></button>`
    ).join("");
  };

  // Preload all review photos so Next/Prev transitions never flash blank
  HAPPY_CUSTOMERS.forEach((c) => {
    const pre = new Image();
    pre.src = c.image;
  });

  render(0);

  document.getElementById("happyPrevBtn")?.addEventListener("click", () => render(happyIdx - 1));
  document.getElementById("happyNextBtn")?.addEventListener("click", () => render(happyIdx + 1));
  dotsWrap.addEventListener("click", (e) => {
    const d = e.target.closest("[data-hidx]");
    if (d) render(Number(d.dataset.hidx));
  });
}

// ============================================================================
// 6. INTERACTIVE MIX-YOUR-COMBO BAG SYSTEM
// ============================================================================
function syncComboUI() {
  const items = [...comboSet];
  const bagBtn = document.getElementById("navBagBtn");
  const bagCount = document.getElementById("navBagCount");
  const dock = document.getElementById("comboDock");
  const dockCount = document.getElementById("comboDockCount");
  const dockNames = document.getElementById("comboDockNames");

  if (bagCount) bagCount.textContent = String(items.length);
  if (bagBtn && items.length > 0) {
    bagBtn.classList.remove("is-popping");
    void bagBtn.offsetWidth;
    bagBtn.classList.add("is-popping");
  }

  document.querySelectorAll("[data-toggle-combo]").forEach((btn) => {
    const active = comboSet.has(btn.dataset.toggleCombo);
    btn.classList.toggle("is-selected", active);
    btn.setAttribute("aria-pressed", String(active));
    btn.textContent = active ? "✓" : "+";
  });

  if (dock) dock.hidden = items.length === 0;
  document.body.classList.toggle("has-combo-dock", items.length > 0);
  if (dockCount) {
    dockCount.textContent = `${items.length} ${items.length === 1 ? "SERVICE" : "SERVICES"} IN COMBO`;
  }
  if (dockNames) dockNames.textContent = items.join(" · ");
}

function initComboSystem() {
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-toggle-combo]");
    if (!btn) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    const svc = btn.dataset.toggleCombo;
    if (comboSet.has(svc)) {
      comboSet.delete(svc);
      showToast(`Removed ${svc} from your combo`);
    } else {
      comboSet.add(svc);
      showToast(`Added ${svc}! Mix 2+ services for our best combo deal`);
    }
    syncComboUI();
  });

  document.getElementById("comboClearBtn")?.addEventListener("click", () => {
    comboSet.clear();
    syncComboUI();
  });
}

// ============================================================================
// 7. LIQUID WAVE SCROLL PARALLAX, OBSERVERS, CURSOR & SMOOTH WHEEL
// ============================================================================
function initObservers() {
  const els = document.querySelectorAll(".reveal-pop");
  if (!("IntersectionObserver" in window)) {
    els.forEach((e) => e.classList.add("is-visible"));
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
    { rootMargin: "0px 0px 90px 0px", threshold: 0.02 }
  );
  els.forEach((el) => io.observe(el));
}

function initLiquidWaveScroll() {
  const heroWave = document.getElementById("heroCreamWave");
  const whyTopWave = document.getElementById("whyTopWave");
  const whyBotWave = document.getElementById("whyBottomWave");
  const footWave = document.getElementById("footerTopWave");
  const starburst = document.getElementById("comboStarburst");
  const blob = document.getElementById("heroButterBlob");
  const badges = [...document.querySelectorAll(".float-badge")];

  let ticking = false;
  const update = () => {
    ticking = false;
    const y = window.scrollY || 0;
    const vh = window.innerHeight || 900;
    const isMobile = window.innerWidth <= 860;

    document.getElementById("popCursor")?.classList.remove("is-active");
    document.querySelectorAll(".reveal-pop:not(.is-visible)").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.96 && r.bottom > 0) el.classList.add("is-visible");
    });

    if (reducedMotion) return;

    // Gentle scroll-linked horizontal liquid wave drift (inside overflow:hidden seam!)
    const drift = Math.sin(y * 0.004) * 26;
    if (heroWave) heroWave.style.transform = `translate3d(${drift.toFixed(1)}px, 0, 0)`;
    if (whyTopWave) whyTopWave.style.transform = `translate3d(${(-drift).toFixed(1)}px, 0, 0)`;
    if (whyBotWave) whyBotWave.style.transform = `translate3d(${(drift * 0.9).toFixed(1)}px, 0, 0)`;
    if (footWave) footWave.style.transform = `translate3d(${(-drift * 0.8).toFixed(1)}px, 0, 0)`;

    // Upright playful rock on BEST DEAL starburst sticker
    if (starburst) {
      starburst.style.transform = `rotate(${(Math.sin(y * 0.009) * 9).toFixed(1)}deg)`;
    }

    if (!isMobile) {
      const heroProg = Math.max(0, Math.min(1, y / 520));
      if (blob) blob.style.transform = `translate3d(${(-heroProg * 16).toFixed(1)}px, ${(heroProg * 14).toFixed(1)}px, 0)`;
      badges.forEach((b, i) => {
        const dir = i === 0 ? -16 : 16;
        b.style.transform = `translate3d(0, ${(heroProg * dir).toFixed(1)}px, 0)`;
      });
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

function initCursorAndMagnetics() {
  if (!isFinePointer || reducedMotion) return;
  const cursor = document.getElementById("popCursor");
  const pill = document.getElementById("popCursorPill");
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

  const loop = () => {
    cx += (tx - cx) * 0.2;
    cy += (ty - cy) * 0.2;
    if (cursor) cursor.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const dx = Math.max(-8, Math.min(8, (e.clientX - r.left - r.width / 2) * 0.2));
      const dy = Math.max(-6, Math.min(6, (e.clientY - r.top - r.height / 2) * 0.2));
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
}

function bindTiltPop(scope) {
  if (!isFinePointer || reducedMotion) return;
  scope.querySelectorAll(".tilt-pop").forEach((el) => {
    if (el.dataset.tiltBound) return;
    el.dataset.tiltBound = "1";
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const rx = ((e.clientY - r.top - r.height / 2) / (r.height / 2)) * -5;
      const ry = ((e.clientX - r.left - r.width / 2) / (r.width / 2)) * 5;
      el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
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
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 12);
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
// 8. MOBILE DRAWER, LIGHTBOX & DIRECT WHATSAPP BOOKING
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
  const comboBox = document.getElementById("bmComboBox");
  const comboText = document.getElementById("bmComboText");

  const openLightbox = (idx) => {
    lightboxIdx = ((idx % ALL_WORKS.length) + ALL_WORKS.length) % ALL_WORKS.length;
    const item = ALL_WORKS[lightboxIdx];
    if (!item || !lb) return;
    document.getElementById("lbImage").src = item.image;
    document.getElementById("lbImage").alt = item.title;
    document.getElementById("lbCounter").textContent = `${String(lightboxIdx + 1).padStart(2, "0")} / ${String(ALL_WORKS.length).padStart(2, "0")}`;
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
    const items = [...comboSet];
    if (comboBox && comboText) {
      comboBox.hidden = items.length === 0;
      comboText.textContent = items.join(" · ");
    }
    if (bm) bm.hidden = false;
  };

  document.getElementById("navBagBtn")?.addEventListener("click", () => {
    openBooking("Complete Event Package (All Services)");
  });
  document.getElementById("comboBookBtn")?.addEventListener("click", () => {
    openBooking("Complete Event Package (All Services)");
  });
  document.getElementById("lbPrev")?.addEventListener("click", () => openLightbox(lightboxIdx - 1));
  document.getElementById("lbNext")?.addEventListener("click", () => openLightbox(lightboxIdx + 1));
  document.getElementById("lbInquireBtn")?.addEventListener("click", (e) => {
    if (lb) lb.hidden = true;
    openBooking(e.currentTarget.dataset.prefill || "Wedding Planners");
  });

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-toggle-combo]")) return;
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
      const m = document.getElementById(closeTarget.dataset.closeModal);
      if (m) m.hidden = true;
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
      if (e.key === "ArrowLeft") openLightbox(lightboxIdx - 1);
      if (e.key === "ArrowRight") openLightbox(lightboxIdx + 1);
    }
  });

  document.getElementById("bookingForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const mixed = [...comboSet];
    const msg = [
      "Hi RAJ'S EVENTS! I would like to book an event & get the best combo deal:",
      `Name: ${fd.get("name")}`,
      `Phone: ${fd.get("phone")}`,
      `Primary Service: ${fd.get("service")}`,
      mixed.length ? `Combo Mix (${mixed.length}): ${mixed.join(", ")}` : "",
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
  const el = document.getElementById("popToast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-shown");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-shown"), 3400);
}
