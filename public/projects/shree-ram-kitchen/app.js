import {
  LOADER_DISHES,
  HERO_SIGNATURES,
  MENU_BOOK_SPREADS,
  CRAFT_SLATS,
  BOX_LAYERS,
  COUNTERS,
  MOOD_SLIDES
} from "./kitchen-data.js";

const state = {
  heroIdx: 0,
  bookOpen: false,
  spreadIdx: 0,
  selectedDishId: MENU_BOOK_SPREADS[0].items[0].id,
  activeSlat: 0,
  boxOpen: false,
  serviceMode: "Pickup",
  counterIdx: 0,
  timeSlot: "10:00",
  moodIdx: 0,
  bag: []
};

let toastTimer = null;

function findDishById(id) {
  for (const sp of MENU_BOOK_SPREADS) {
    const f = sp.items.find((it) => it.id === id);
    if (f) return f;
  }
  const h = HERO_SIGNATURES.find((it) => it.id === id);
  if (h) return { id: h.id, name: h.tabName, price: h.price, image: h.image };
  return null;
}

// ============================================================================
// ACT 0: EXACT 1.MP4 ORBITAL DISH-RING LOADING SCREEN ANIMATION
// ============================================================================
function initHeritageLoader() {
  const loader = document.getElementById("heritageLoader");
  const ring = document.getElementById("loaderRing");
  const regionEl = document.getElementById("loaderRegion");
  const skipBtn = document.getElementById("skipLoaderBtn");
  if (!loader || !ring) return;

  const isMobile = window.innerWidth < 520;
  const radius = isMobile ? 122 : 148;
  const timers = [];
  let dismissed = false;

  // Render 8 plates positioned at center initially, with custom CSS targets (--tx, --ty)
  ring.innerHTML = LOADER_DISHES.map((d, i) => {
    const angle = (-90 + i * 45) * (Math.PI / 180);
    const tx = Math.cos(angle) * radius;
    const ty = Math.sin(angle) * radius;
    return `
      <div class="loader-plate" data-loader-idx="${i}" style="--tx:${tx.toFixed(1)}px; --ty:${ty.toFixed(1)}px;">
        <img src="${d.image}" alt="${d.name}" loading="eager" />
      </div>
    `;
  }).join("");

  const plates = Array.from(ring.querySelectorAll(".loader-plate"));

  const dismissLoader = () => {
    if (dismissed) return;
    dismissed = true;
    timers.forEach((t) => window.clearTimeout(t));
    loader.classList.add("is-leaving");
    document.body.classList.remove("is-loading");
    window.setTimeout(() => {
      loader.classList.add("is-gone");
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    }, 760);
  };

  skipBtn?.addEventListener("click", dismissLoader);

  // Sequential pop-in at center -> orbit out to ring slot (exact v1_003..v1_013!)
  plates.forEach((plate, i) => {
    const tCenter = window.setTimeout(() => {
      if (dismissed) return;
      plate.classList.add("is-center");
      if (regionEl) regionEl.textContent = LOADER_DISHES[i].region;
    }, 120 + i * 210);

    const tPark = window.setTimeout(() => {
      if (dismissed) return;
      plate.classList.remove("is-center");
      plate.classList.add("is-parked");
    }, 310 + i * 210);

    timers.push(tCenter, tPark);
  });

  // Stage 2: Ring expands outward + Oval & Shree Ram Cafe emblem reveal (exact v1_015..v1_016!)
  timers.push(
    window.setTimeout(() => {
      if (dismissed) return;
      if (regionEl) regionEl.textContent = "VIJAYANAGAR";
      loader.classList.add("is-expanding");
    }, 2050)
  );

  // Stage 3: Smooth curtain lift into Page 1 Crimson Hero
  timers.push(window.setTimeout(dismissLoader, 3350));
}

// ============================================================================
// PAGE 1: 5-THEME COLOR-MORPHING ORBITAL WHEEL HERO (Exact 2.mp4)
// ============================================================================
function initHeroWheel() {
  const tabsWrap = document.getElementById("heroTabs");
  tabsWrap.innerHTML = HERO_SIGNATURES.map(
    (item, i) => `
      <button type="button" class="hero-tab-btn ${i === 0 ? "is-active" : ""}" data-hero-tab="${i}" role="tab">
        <span class="hero-tab-num">${item.num}</span>
        <span class="hero-tab-name">${item.tabName}</span>
      </button>
    `
  ).join("");

  tabsWrap.querySelectorAll("[data-hero-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = Number(btn.dataset.heroTab);
      if (next !== state.heroIdx) {
        setHeroTheme(next, next > state.heroIdx ? "next" : "prev");
      }
    });
  });

  const stepPrev = () => {
    const prev = (state.heroIdx - 1 + HERO_SIGNATURES.length) % HERO_SIGNATURES.length;
    setHeroTheme(prev, "prev");
  };
  const stepNext = () => {
    const next = (state.heroIdx + 1) % HERO_SIGNATURES.length;
    setHeroTheme(next, "next");
  };

  document.getElementById("heroPrevBtn").addEventListener("click", stepPrev);
  document.getElementById("heroNextBtn").addEventListener("click", stepNext);
  document.getElementById("orbitPrevPlate").addEventListener("click", stepPrev);
  document.getElementById("orbitNextPlate").addEventListener("click", stepNext);

  document.getElementById("heroOrderBtn").addEventListener("click", () => {
    const item = HERO_SIGNATURES[state.heroIdx];
    addToBag({ id: item.id, name: item.tabName, price: item.price, image: item.image });
  });

  setHeroTheme(0, null, true);
}

function setHeroTheme(idx, dir = "next", immediate = false) {
  state.heroIdx = idx;
  const item = HERO_SIGNATURES[idx];
  const prevItem = HERO_SIGNATURES[(idx - 1 + HERO_SIGNATURES.length) % HERO_SIGNATURES.length];
  const nextItem = HERO_SIGNATURES[(idx + 1) % HERO_SIGNATURES.length];

  const heroSec = document.getElementById("hero");
  heroSec.style.background = item.bg;
  document.documentElement.style.setProperty("--nav-dark-bg", item.navBg);

  const copy = document.getElementById("heroCopy");
  const applyCopy = () => {
    document.getElementById("heroEyebrow").textContent = item.eyebrow;
    document.getElementById("heroTitle").textContent = item.title;
    document.getElementById("heroIngredients").textContent = item.ingredients;
    document.getElementById("heroPrice").textContent = `₹${item.price}`;
    document.getElementById("heroSubNote").textContent = item.subNote;

    const ringPath = document.getElementById("heroRingTextPath");
    if (ringPath) ringPath.textContent = item.ringText;

    document.getElementById("orbitPrevImg").src = prevItem.image;
    document.getElementById("orbitActiveImg").src = item.image;
    document.getElementById("orbitActiveImg").alt = item.title;
    document.getElementById("orbitNextImg").src = nextItem.image;

    document.getElementById("heroCallouts").innerHTML = item.callouts
      .map(
        (c) => `
        <div class="callout-chip callout-${c.pos}">
          <span class="callout-dot"></span>
          <div class="callout-text">
            <strong>${c.label}</strong>
            <span>${c.role}</span>
          </div>
        </div>
      `
      )
      .join("");
  };

  if (immediate) {
    applyCopy();
  } else {
    copy.classList.add("is-swapping");
    const activePlate = document.getElementById("orbitActivePlate");
    activePlate.classList.remove("is-spin-next", "is-spin-prev");
    window.setTimeout(() => {
      applyCopy();
      copy.classList.remove("is-swapping");
      void activePlate.offsetWidth;
      activePlate.classList.add(dir === "prev" ? "is-spin-prev" : "is-spin-next");
    }, 110);
  }

  document.querySelectorAll("[data-hero-tab]").forEach((btn) => {
    btn.classList.toggle("is-active", Number(btn.dataset.heroTab) === idx);
  });
}

// ============================================================================
// PAGE 2: CUSTOM MATCHING 3D FLIP BOOK MENU (24 RAZOR-SHARP DISHES)
// ============================================================================
function init3DMenuBook() {
  const tabs = document.getElementById("bookTabs");
  tabs.innerHTML = MENU_BOOK_SPREADS.map(
    (sp, i) => `
      <button type="button" class="book-tab-btn ${i === 0 ? "is-active" : ""}" data-book-tab="${i}" role="tab">
        ${sp.num} · ${sp.tab}
      </button>
    `
  ).join("");

  tabs.querySelectorAll("[data-book-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = Number(btn.dataset.bookTab);
      if (!state.bookOpen) {
        openBook(next);
      } else if (next !== state.spreadIdx) {
        flipSpread(next, next > state.spreadIdx ? "next" : "prev");
      }
    });
  });

  const cover = document.getElementById("bookCover");
  cover.addEventListener("click", () => openBook(state.spreadIdx));
  cover.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openBook(state.spreadIdx);
    }
  });

  document.getElementById("openBookAsideBtn").addEventListener("click", () => openBook(state.spreadIdx));
  document.getElementById("bookCloseBtn").addEventListener("click", closeBook);

  document.getElementById("bookPrevBtn").addEventListener("click", () => {
    const prev = (state.spreadIdx - 1 + MENU_BOOK_SPREADS.length) % MENU_BOOK_SPREADS.length;
    flipSpread(prev, "prev");
  });

  document.getElementById("bookNextBtn").addEventListener("click", () => {
    const next = (state.spreadIdx + 1) % MENU_BOOK_SPREADS.length;
    flipSpread(next, "next");
  });

  document.getElementById("spotlightAddBtn").addEventListener("click", () => {
    const dish = findDishById(state.selectedDishId);
    if (dish) addToBag(dish);
  });

  renderSpread(0);
}

function openBook(idx = 0) {
  state.bookOpen = true;
  document.getElementById("bookStage").classList.add("book-open");
  document.getElementById("book3d").classList.add("is-open");
  renderSpread(idx);
}

function closeBook() {
  state.bookOpen = false;
  document.getElementById("bookStage").classList.remove("book-open");
  document.getElementById("book3d").classList.remove("is-open");
}

function flipSpread(nextIdx, dir = "next") {
  const ghost = document.getElementById("pageFlipGhost");
  if (ghost) {
    ghost.classList.remove("is-flipping-next", "is-flipping-prev");
    void ghost.offsetWidth;
    ghost.classList.add(dir === "next" ? "is-flipping-next" : "is-flipping-prev");
  }
  window.setTimeout(() => renderSpread(nextIdx), 130);
}

function renderSpread(idx) {
  state.spreadIdx = idx;
  const sp = MENU_BOOK_SPREADS[idx];
  if (!sp) return;

  document.querySelectorAll("[data-book-tab]").forEach((btn) => {
    btn.classList.toggle("is-active", Number(btn.dataset.bookTab) === idx);
  });

  document.getElementById("spreadNum").textContent = `CHAPTER ${sp.num}`;
  document.getElementById("spreadNote").textContent = sp.note;
  document.getElementById("spreadHeading").textContent = sp.heading;
  document.getElementById("bookPageIndicator").textContent = `Spread ${idx + 1} / ${MENU_BOOK_SPREADS.length}`;

  const list = document.getElementById("bookMenuList");
  list.innerHTML = sp.items
    .map(
      (item, i) => `
      <li class="menu-row ${i === 0 ? "is-selected" : ""}" data-row-id="${item.id}">
        <span class="menu-row-thumb">
          <img src="${item.image}" alt="${item.name}" loading="eager" />
        </span>
        <div>
          <div class="menu-row-title">
            <span class="menu-row-name">${item.name}</span>
            <span class="menu-row-tag">${item.badge}</span>
          </div>
          <span class="menu-row-kn">${item.kannada}</span>
        </div>
        <span class="menu-row-price">₹${item.price}</span>
        <button type="button" class="menu-row-add" data-quick-add="${item.id}" aria-label="Add ${item.name}">+</button>
      </li>
    `
    )
    .join("");

  list.querySelectorAll(".menu-row").forEach((row) => {
    const id = row.dataset.rowId;
    row.addEventListener("click", (e) => {
      if (e.target.closest("[data-quick-add]")) return;
      selectSpotlight(sp, id);
    });
    row.addEventListener("mouseenter", () => {
      if (window.matchMedia("(pointer: fine)").matches) selectSpotlight(sp, id);
    });
  });

  list.querySelectorAll("[data-quick-add]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const dish = sp.items.find((it) => it.id === btn.dataset.quickAdd);
      if (dish) addToBag(dish);
    });
  });

  selectSpotlight(sp, sp.items[0].id);
}

function selectSpotlight(sp, dishId) {
  const item = sp.items.find((it) => it.id === dishId) || sp.items[0];
  state.selectedDishId = item.id;

  const img = document.getElementById("spotlightImg");
  img.src = item.image;
  img.alt = item.name;
  document.getElementById("spotlightBadge").textContent = item.badge;
  document.getElementById("spotlightKn").textContent = item.kannada;
  document.getElementById("spotlightName").textContent = item.name;
  document.getElementById("spotlightDesc").textContent = item.desc;
  document.getElementById("spotlightPrice").textContent = `₹${item.price}`;

  document.querySelectorAll(".menu-row").forEach((row) => {
    row.classList.toggle("is-selected", row.dataset.rowId === item.id);
  });
}

// ============================================================================
// PAGE 3: "GHEE, BATTER, TIME." 5-SLAT ACCORDION
// ============================================================================
function initCraftAccordion() {
  const wrap = document.getElementById("craftAccordion");
  wrap.innerHTML = CRAFT_SLATS.map(
    (s, i) => `
      <article class="craft-slat ${i === 0 ? "is-expanded" : ""}" data-slat="${i}" tabindex="0">
        <img src="${s.image}" alt="${s.title}" loading="eager" />
        <div class="slat-stat">
          <strong>${s.stat}</strong>
          <span>${s.statLabel}</span>
        </div>
        <span class="slat-vertical-label">${s.title}</span>
        <div class="slat-expanded-copy">
          <span class="slat-eyebrow">${s.eyebrow}</span>
          <h3 class="slat-title">${s.title}</h3>
          <p class="slat-desc">${s.desc}</p>
        </div>
      </article>
    `
  ).join("");

  const slats = Array.from(wrap.querySelectorAll(".craft-slat"));
  const activate = (idx) => {
    state.activeSlat = idx;
    slats.forEach((el, i) => el.classList.toggle("is-expanded", i === idx));
  };

  slats.forEach((el, i) => {
    el.addEventListener("mouseenter", () => {
      if (window.innerWidth > 960) activate(i);
    });
    el.addEventListener("click", () => activate(i));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate(i);
      }
    });
  });
}

// ============================================================================
// PAGE 4: "PACKED HOT." -> "ALL YOURS." 3D OPENING TIFFIN BOX
// ============================================================================
function initTiffinBox() {
  const pillHtml = (p) => `
    <div class="box-layer-pill">
      <img src="${p.img}" alt="${p.name}" />
      <span>${p.name}</span>
      <small>${p.tag}</small>
    </div>
  `;

  document.getElementById("boxPillsLeft").innerHTML = BOX_LAYERS.leftPills.map(pillHtml).join("");
  document.getElementById("boxPillsRight").innerHTML = BOX_LAYERS.rightPills.map(pillHtml).join("");

  const section = document.getElementById("tiffin-box");
  const headline = document.getElementById("boxHeadline");
  const sub = document.getElementById("boxSub");
  const toggleBtn = document.getElementById("toggleBoxBtn");
  const stage = document.getElementById("box3dStage");

  const toggleBox = () => {
    state.boxOpen = !state.boxOpen;
    section.classList.toggle("is-open", state.boxOpen);
    headline.textContent = state.boxOpen ? "ALL YOURS." : "PACKED HOT.";
    sub.textContent = state.boxOpen
      ? "Six Vijayanagar morning classics lined on fresh green banana leaf — hot and ready."
      : "Fresh off the cast-iron tawa, banana-leaf lined, sealed hot in Vijayanagar.";
    toggleBtn.textContent = state.boxOpen ? "Close the box" : "Open the box";
  };

  toggleBtn.addEventListener("click", toggleBox);
  stage.addEventListener("click", toggleBox);
  stage.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleBox();
    }
  });

  document.getElementById("addBoxComboBtn").addEventListener("click", () => {
    addToBag({
      id: BOX_LAYERS.id,
      name: "Shree Ram Morning Combo (NO.06)",
      price: BOX_LAYERS.price,
      image: BOX_LAYERS.image
    });
  });
}

// ============================================================================
// PAGE 5: "PICKUP OR TABLE?" LIVE COUNTER BOOKING PANEL
// ============================================================================
function initBookingPanel() {
  const grid = document.getElementById("counterGrid");
  grid.innerHTML = COUNTERS.map(
    (c, i) => `
      <button type="button" class="counter-tile ${i === 0 ? "is-active" : ""}" data-counter="${i}">
        <img src="${c.image}" alt="${c.name}" />
        <strong>${c.name}</strong>
        <span>${c.wait}</span>
      </button>
    `
  ).join("");

  const selectCounter = (idx) => {
    state.counterIdx = idx;
    const c = COUNTERS[idx];
    document.getElementById("bookingPhoto").src = c.image;
    document.getElementById("bvAddress").textContent = c.address;
    document.getElementById("bvTitle").textContent = c.bigTitle;
    document.getElementById("bvStatus").textContent = c.status;
    grid.querySelectorAll(".counter-tile").forEach((el, i) => el.classList.toggle("is-active", i === idx));
    updateBookingSummary();
  };

  grid.querySelectorAll(".counter-tile").forEach((el) => {
    el.addEventListener("click", () => selectCounter(Number(el.dataset.counter)));
  });

  document.querySelectorAll(".service-mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.serviceMode = btn.dataset.service;
      document.querySelectorAll(".service-mode-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
      updateBookingSummary();
    });
  });

  document.querySelectorAll(".slot-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.timeSlot = btn.dataset.slot;
      document.querySelectorAll(".slot-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
      updateBookingSummary();
    });
  });

  document.getElementById("confirmQuickOrderBtn").addEventListener("click", () => {
    const c = COUNTERS[state.counterIdx];
    const total = state.bag.reduce((s, i) => s + i.price * i.qty, 0) || BOX_LAYERS.price;
    showToast(`${state.serviceMode} confirmed at ${c.name} for ${state.timeSlot} (₹${total}) · #772, 8th Cross Rd, Vijayanagar!`);
  });

  updateBookingSummary();
}

function updateBookingSummary() {
  const c = COUNTERS[state.counterIdx];
  const bagCount = state.bag.reduce((s, i) => s + i.qty, 0);
  const bagTotal = state.bag.reduce((s, i) => s + i.price * i.qty, 0);
  const summary = document.getElementById("bookingSummaryText");
  if (!summary) return;

  if (bagCount > 0) {
    summary.textContent = `${state.serviceMode} at ${c.name} (${state.timeSlot}) · ${bagCount} fresh item${bagCount > 1 ? "s" : ""} · ₹${bagTotal}`;
  } else {
    summary.textContent = `${state.serviceMode} at ${c.name} (${state.timeSlot}) · Morning Combo NO.06 · ₹${BOX_LAYERS.price}`;
  }
}

// ============================================================================
// PAGE 7: "TASTES LIKE..." 4-COLOR MOOD SWITCHER (Exact v2_112-121)
// ============================================================================
function initMoodSwitcher() {
  const dotsWrap = document.getElementById("moodDots");
  dotsWrap.innerHTML = MOOD_SLIDES.map(
    (m, i) => `
      <button type="button" class="mood-pill-btn ${i === 0 ? "is-active" : ""}" data-mood-idx="${i}" role="tab">
        ${m.line2.replace(".", "")}
      </button>
    `
  ).join("");

  dotsWrap.querySelectorAll("[data-mood-idx]").forEach((btn) => {
    btn.addEventListener("click", () => setMoodSlide(Number(btn.dataset.moodIdx)));
  });

  setMoodSlide(0, true);
}

function setMoodSlide(idx, immediate = false) {
  state.moodIdx = idx;
  const m = MOOD_SLIDES[idx];
  const sec = document.getElementById("moods");
  const line1 = document.getElementById("moodLine1");
  const line2 = document.getElementById("moodLine2");
  const img = document.getElementById("moodPlateImg");

  sec.style.background = m.bg;
  line1.style.color = m.tintText;

  const apply = () => {
    line1.textContent = m.line1;
    line2.textContent = m.line2;
    document.getElementById("moodDishName").textContent = m.dishName;
    document.getElementById("moodDishIng").textContent = m.ingredients;
    document.getElementById("moodPrice").textContent = `₹${m.price}`;
    img.src = m.image;
    img.alt = m.dishName;
  };

  if (immediate) {
    apply();
  } else {
    line2.classList.add("is-rolling");
    img.classList.add("is-spinning");
    window.setTimeout(() => {
      apply();
      line2.classList.remove("is-rolling");
      img.classList.remove("is-spinning");
    }, 150);
  }

  document.querySelectorAll("[data-mood-idx]").forEach((btn) => {
    btn.classList.toggle("is-active", Number(btn.dataset.moodIdx) === idx);
  });
}

// ============================================================================
// PAGE 8: INTERACTIVE DRAGGABLE BEFORE / AFTER SPLIT SLIDER (Exact v2_124-136)
// ============================================================================
function initCompareSlider() {
  const card = document.getElementById("compareCard");
  const leftLayer = document.getElementById("compareLeftLayer");
  const divider = document.getElementById("compareDivider");
  if (!card || !leftLayer || !divider) return;

  let pct = 50;
  let dragging = false;

  const setSplit = (nextPct) => {
    pct = Math.max(12, Math.min(88, nextPct));
    leftLayer.style.clipPath = `inset(0 ${(100 - pct).toFixed(2)}% 0 0)`;
    divider.style.left = `${pct.toFixed(2)}%`;
    divider.setAttribute("aria-valuenow", String(Math.round(pct)));
  };

  const updateFromClientX = (clientX) => {
    const r = card.getBoundingClientRect();
    setSplit(((clientX - r.left) / r.width) * 100);
  };

  card.addEventListener("pointerdown", (e) => {
    dragging = true;
    card.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  });

  card.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  });

  card.addEventListener("pointerup", () => { dragging = false; });
  card.addEventListener("pointercancel", () => { dragging = false; });

  divider.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") setSplit(pct - 6);
    if (e.key === "ArrowRight") setSplit(pct + 6);
  });

  setSplit(50);
}

// ============================================================================
// ADAPTIVE TOP NAV CONTRAST + MOOD SCROLL CHOREOGRAPHY
// ============================================================================
function initScrollBehaviors() {
  if (!window.gsap || !window.ScrollTrigger) return;
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);

  const nav = document.getElementById("topNav");

  // Switch top nav cleanly via CSS class only (zero inline style conflicts!)
  ["#menu-book", "#craft", "#compare"].forEach((sel) => {
    ScrollTrigger.create({
      trigger: sel,
      start: "top 66px",
      end: "bottom 66px",
      onEnter: () => nav.classList.add("is-light-mode"),
      onLeave: () => nav.classList.remove("is-light-mode"),
      onEnterBack: () => nav.classList.add("is-light-mode"),
      onLeaveBack: () => nav.classList.remove("is-light-mode")
    });
  });
}

// ============================================================================
// ORDER BAG DRAWER & TOAST
// ============================================================================
function addToBag(item) {
  const existing = state.bag.find((b) => b.id === item.id);
  if (existing) existing.qty += 1;
  else state.bag.push({ ...item, qty: 1 });
  renderBag();
  updateBookingSummary();
  showToast(`Added ${item.name} (₹${item.price}) to your order bag`);
}

function updateQty(id, delta) {
  const entry = state.bag.find((b) => b.id === id);
  if (!entry) return;
  entry.qty += delta;
  if (entry.qty <= 0) state.bag = state.bag.filter((b) => b.id !== id);
  renderBag();
  updateBookingSummary();
}

function renderBag() {
  const count = state.bag.reduce((s, i) => s + i.qty, 0);
  const total = state.bag.reduce((s, i) => s + i.price * i.qty, 0);

  document.getElementById("navBagCount").textContent = String(count);
  document.getElementById("bagTotal").textContent = `₹${total}`;

  const wrap = document.getElementById("bagItems");
  if (!state.bag.length) {
    wrap.innerHTML = `<div class="bag-empty">Your bag is empty.<br/>Pick a signature dish from the wheel or open the 3D Menu Book on Page 2.</div>`;
    return;
  }

  wrap.innerHTML = state.bag
    .map(
      (item) => `
      <div class="bag-row">
        <img src="${item.image}" alt="${item.name}" />
        <div>
          <div class="bag-row-name">${item.name}</div>
          <div class="bag-row-sub">₹${item.price} &times; ${item.qty} = ₹${item.price * item.qty}</div>
        </div>
        <div class="qty-pill">
          <button type="button" class="qty-btn" data-dec="${item.id}">&minus;</button>
          <span>${item.qty}</span>
          <button type="button" class="qty-btn" data-inc="${item.id}">+</button>
        </div>
      </div>
    `
    )
    .join("");

  wrap.querySelectorAll("[data-dec]").forEach((b) => b.addEventListener("click", () => updateQty(b.dataset.dec, -1)));
  wrap.querySelectorAll("[data-inc]").forEach((b) => b.addEventListener("click", () => updateQty(b.dataset.inc, 1)));
}

function initDrawer() {
  const drawer = document.getElementById("bagDrawer");
  const backdrop = document.getElementById("bagBackdrop");

  const openBag = () => {
    backdrop.hidden = false;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
  };
  const closeBag = () => {
    backdrop.hidden = true;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
  };

  document.getElementById("openBagBtn").addEventListener("click", openBag);
  document.getElementById("openBagTextBtn").addEventListener("click", openBag);
  document.getElementById("closeBagBtn").addEventListener("click", closeBag);
  backdrop.addEventListener("click", closeBag);

  document.getElementById("placeOrderBtn").addEventListener("click", () => {
    if (!state.bag.length) {
      showToast("Add at least one fresh tiffin dish first!");
      return;
    }
    const total = state.bag.reduce((s, i) => s + i.price * i.qty, 0);
    state.bag = [];
    renderBag();
    updateBookingSummary();
    closeBag();
    showToast(`Fresh order confirmed (₹${total}) · Ready in 10 mins at #772, 8th Cross Rd, Vijayanagar!`);
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeBag();
  });

  renderBag();
}

function showToast(msg) {
  const el = document.getElementById("toastBanner");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove("is-visible"), 3400);
}

function preloadAssets() {
  const urls = new Set();
  LOADER_DISHES.forEach((d) => urls.add(d.image));
  HERO_SIGNATURES.forEach((d) => urls.add(d.image));
  MENU_BOOK_SPREADS.forEach((sp) => sp.items.forEach((it) => urls.add(it.image)));
  CRAFT_SLATS.forEach((s) => urls.add(s.image));
  MOOD_SLIDES.forEach((m) => urls.add(m.image));
  urls.forEach((u) => {
    const img = new Image();
    img.src = u;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initHeritageLoader();
  initHeroWheel();
  init3DMenuBook();
  initCraftAccordion();
  initTiffinBox();
  initBookingPanel();
  initMoodSwitcher();
  initCompareSlider();
  initDrawer();
  initScrollBehaviors();
});

window.addEventListener("load", () => {
  preloadAssets();
  if (window.ScrollTrigger) window.ScrollTrigger.refresh();
});
