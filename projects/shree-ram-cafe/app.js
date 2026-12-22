import { HERO_TIFFINS, CRAFT_STATIONS, MENU_BOOK_SPREADS } from "./cafe-data.js";

const RING_CIRC = 2 * Math.PI * 41; // 257.6106

const state = {
  activeHero: 0,
  heroProgress: 0,
  bookOpen: false,
  spreadIndex: 0,
  selectedDishId: MENU_BOOK_SPREADS[0].items[0].id,
  bag: [],
  mode: "pickup"
};

let heroScrollTrigger = null;
let stationsScrollTrigger = null;
let toastTimer = null;

// Lookup helper across all 24 menu items & 6 hero dishes
function findDishById(id) {
  for (const spread of MENU_BOOK_SPREADS) {
    const found = spread.items.find((it) => it.id === id);
    if (found) return found;
  }
  const h = HERO_TIFFINS.find((it) => it.id === id);
  if (h) {
    return {
      id: h.id,
      name: `${h.titleTop} ${h.titleAccent}`,
      price: h.price,
      image: h.image
    };
  }
  return null;
}

// ============================================================================
// ACT 1: BUILD & SCRUB 6-DISH 3D HERO STAGE
// ============================================================================
function initHeroStage() {
  const layersWrap = document.getElementById("dishLayers");
  const indexList = document.getElementById("heroIndexList");
  const mobilePills = document.getElementById("heroMobilePills");

  layersWrap.innerHTML = HERO_TIFFINS.map(
    (d, i) => `
      <div class="dish-layer" data-dish-index="${i}">
        <img src="${d.image}" alt="${d.titleTop} ${d.titleAccent}" loading="eager" />
      </div>
    `
  ).join("");

  indexList.innerHTML = HERO_TIFFINS.map(
    (d, i) => `
      <li>
        <button type="button" class="index-item-btn ${i === 0 ? "is-active" : ""}" data-hero-jump="${i}">
          <span class="idx-num">${d.index}</span>
          <span class="idx-name">${d.indexLabel}</span>
        </button>
      </li>
    `
  ).join("");

  mobilePills.innerHTML = HERO_TIFFINS.map(
    (d, i) => `
      <button type="button" class="mobile-dish-pill ${i === 0 ? "is-active" : ""}" data-hero-jump="${i}">
        ${d.index} · ${d.titleTop}
      </button>
    `
  ).join("");

  document.querySelectorAll("[data-hero-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.heroJump);
      jumpToHeroDish(idx);
    });
  });

  document.getElementById("heroAddBtn").addEventListener("click", () => {
    const dish = HERO_TIFFINS[state.activeHero];
    addToBag({
      id: dish.id,
      name: `${dish.titleTop} ${dish.titleAccent}`,
      price: dish.price,
      image: dish.image
    });
  });

  // Subtle 3D tilt-on-hover on desktop center plate
  const stage = document.getElementById("dish3dStage");
  if (stage && window.matchMedia("(pointer: fine)").matches) {
    stage.addEventListener("mousemove", (e) => {
      const r = stage.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      stage.style.transform = `rotateX(${(-ny * 10).toFixed(2)}deg) rotateY(${(nx * 12).toFixed(2)}deg)`;
    });
    stage.addEventListener("mouseleave", () => {
      stage.style.transform = "rotateX(0deg) rotateY(0deg)";
    });
  }

  renderHeroProgress(0, true);
}

function renderHeroProgress(progress, immediate = false) {
  const clamped = Math.max(0, Math.min(1, progress));
  state.heroProgress = clamped;

  const maxIdx = HERO_TIFFINS.length - 1;
  const floatIdx = clamped * maxIdx;
  const layers = document.querySelectorAll(".dish-layer");

  layers.forEach((layer, i) => {
    const delta = i - floatIdx; // 0 = centered active dish
    const absD = Math.abs(delta);
    if (absD > 1.35) {
      layer.style.opacity = "0";
      layer.style.transform = `translate3d(${delta > 0 ? 48 : -48}px, ${delta > 0 ? 40 : -40}px, -120px) scale(0.75) rotate(${delta > 0 ? 28 : -28}deg)`;
      layer.style.filter = "blur(4px)";
      return;
    }

    const opacity = Math.max(0, 1 - absD * 1.08);
    const scale = 1 - absD * 0.16 + (delta > 0 ? absD * 0.08 : 0);
    const rot = delta * 24;
    const tx = delta * 34;
    const ty = delta * 24;
    const tz = -absD * 90;
    const blur = absD < 0.08 ? 0 : Math.min(5, absD * 3.8);

    layer.style.opacity = opacity.toFixed(3);
    layer.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) scale(${scale.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
    layer.style.filter = blur > 0.15 ? `blur(${blur.toFixed(2)}px)` : "none";
  });

  // Bottom scroll progress bar
  const fill = document.getElementById("heroScrollFill");
  if (fill) {
    const pct = 14 + clamped * 86;
    fill.style.width = `${pct.toFixed(1)}%`;
  }

  // Subtle watermark parallax drift
  const wm = document.getElementById("heroWatermark");
  if (wm) {
    const localOffset = (floatIdx - Math.round(floatIdx)) * -42;
    wm.style.transform = `translate3d(${localOffset.toFixed(1)}px, -2%, 0)`;
  }

  const nearest = Math.round(floatIdx);
  if (nearest !== state.activeHero || immediate) {
    setActiveHeroDish(nearest, immediate);
  }
}

function setActiveHeroDish(index, immediate = false) {
  const dish = HERO_TIFFINS[index];
  if (!dish) return;
  state.activeHero = index;

  // Update dynamic CSS theme accent
  document.documentElement.style.setProperty("--dish-accent", dish.accent);
  document.documentElement.style.setProperty("--dish-accent-soft", dish.accentSoft);

  const copyEl = document.getElementById("heroDishCopy");
  const updateCopy = () => {
    document.getElementById("heroNum").textContent = dish.index;
    document.getElementById("heroTag").textContent = dish.eyebrow;
    document.getElementById("heroTitleTop").textContent = dish.titleTop;
    document.getElementById("heroTitleAccent").textContent = dish.titleAccent;
    document.getElementById("heroDesc").textContent = dish.desc;
    document.getElementById("heroPrice").textContent = `₹${dish.price}`;
    document.getElementById("heroSpecPill").textContent = dish.specPill;
    document.getElementById("heroWatermark").textContent = dish.watermark;

    const sealText = document.querySelector("#sealTextEl textPath");
    if (sealText) sealText.textContent = dish.stampText;

    // SVG Metric Ring
    document.getElementById("ringValue").textContent = dish.ringValue;
    document.getElementById("ringUnit").textContent = dish.ringUnit;
    document.getElementById("ringLabel").textContent = dish.ringLabel;
    const ringCircle = document.getElementById("ringProgress");
    if (ringCircle) {
      ringCircle.style.strokeDashoffset = (RING_CIRC * (1 - dish.ringPct)).toFixed(2);
    }
  };

  if (immediate || !copyEl) {
    updateCopy();
  } else {
    copyEl.classList.add("is-swapping");
    window.setTimeout(() => {
      updateCopy();
      copyEl.classList.remove("is-swapping");
    }, 115);
  }

  document.querySelectorAll("[data-hero-jump]").forEach((btn) => {
    btn.classList.toggle("is-active", Number(btn.dataset.heroJump) === index);
  });
}

function jumpToHeroDish(idx) {
  const targetProgress = idx / (HERO_TIFFINS.length - 1);
  if (heroScrollTrigger && window.innerWidth > 900) {
    const targetY = heroScrollTrigger.start + targetProgress * (heroScrollTrigger.end - heroScrollTrigger.start);
    window.scrollTo({ top: targetY, behavior: "smooth" });
  } else {
    renderHeroProgress(targetProgress, false);
  }
}

// ============================================================================
// ACT 3: SCROLL-ILLUMINATED MANIFESTO WORDS
// ============================================================================
function preparePromiseManifesto() {
  const el = document.getElementById("promiseManifesto");
  if (!el) return;

  function wrapTextNodes(node) {
    const children = Array.from(node.childNodes);
    children.forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const text = child.textContent;
        if (!text.trim()) return;
        const frag = document.createDocumentFragment();
        const parts = text.split(/(\s+)/);
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            const span = document.createElement("span");
            span.className = "m-word";
            span.textContent = part;
            frag.appendChild(span);
          }
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE && !child.classList.contains("inline-dish-chip")) {
        wrapTextNodes(child);
      }
    });
  }

  wrapTextNodes(el);

  // Light the opening phrase immediately so the section never looks washed out
  const words = Array.from(el.querySelectorAll(".m-word"));
  words.slice(0, 8).forEach((w) => w.classList.add("is-lit"));
}

// ============================================================================
// ACT 4: DEEP FOREST-EMERALD 5-STATION CRAFT GALLERY
// ============================================================================
function initStationsGallery() {
  const track = document.getElementById("stationsTrack");
  if (!track) return;

  const cardsHtml = CRAFT_STATIONS.map(
    (s) => `
      <article class="station-card">
        <div class="station-photo-box">
          <img src="${s.image}" alt="${s.num} ${s.verb} — ${s.kannada}" loading="eager" />
          <span class="station-fresh-seal">${s.badge}</span>
        </div>
        <div class="station-meta">
          <div class="station-title-row">
            <span class="station-num-outline">${s.num}</span>
            <h3 class="station-verb">${s.verb}</h3>
            <span class="station-kn">${s.kannada}</span>
          </div>
          <p class="station-desc">${s.desc}</p>
        </div>
      </article>
    `
  ).join("");

  track.insertAdjacentHTML("beforeend", cardsHtml);

  const prevBtn = document.getElementById("stationPrevBtn");
  const nextBtn = document.getElementById("stationNextBtn");
  const wrap = document.getElementById("stationsTrackWrap");

  const stepGallery = (dir) => {
    if (stationsScrollTrigger && window.innerWidth > 900) {
      const span = stationsScrollTrigger.end - stationsScrollTrigger.start;
      const step = span / 4.2;
      const target = Math.max(
        stationsScrollTrigger.start,
        Math.min(stationsScrollTrigger.end, window.scrollY + dir * step)
      );
      window.scrollTo({ top: target, behavior: "smooth" });
    } else if (wrap) {
      wrap.scrollBy({ left: dir * 320, behavior: "smooth" });
    }
  };

  prevBtn?.addEventListener("click", () => stepGallery(-1));
  nextBtn?.addEventListener("click", () => stepGallery(1));
}

// ============================================================================
// ACT 5: CUSTOM MATCHING 3D FLIP BOOK MENU (24 CRYSTAL-CLEAR DISHES)
// ============================================================================
function init3DMenuBook() {
  const tabsWrap = document.getElementById("bookTabs");
  tabsWrap.innerHTML = MENU_BOOK_SPREADS.map(
    (sp, i) => `
      <button type="button" class="book-tab-btn ${i === 0 ? "is-active" : ""}" data-spread-tab="${i}" role="tab">
        ${sp.num} · ${sp.tab}
      </button>
    `
  ).join("");

  tabsWrap.querySelectorAll("[data-spread-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextIdx = Number(btn.dataset.spreadTab);
      if (!state.bookOpen) {
        openMenuBook(nextIdx);
      } else if (nextIdx !== state.spreadIndex) {
        flipToSpread(nextIdx, nextIdx > state.spreadIndex ? "next" : "prev");
      }
    });
  });

  const cover = document.getElementById("bookCover");
  cover.addEventListener("click", () => openMenuBook(state.spreadIndex));
  cover.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openMenuBook(state.spreadIndex);
    }
  });

  document.getElementById("openBookAsideBtn").addEventListener("click", () => openMenuBook(state.spreadIndex));
  document.getElementById("bookCloseBtn").addEventListener("click", closeMenuBook);

  document.getElementById("bookPrevBtn").addEventListener("click", () => {
    const prev = (state.spreadIndex - 1 + MENU_BOOK_SPREADS.length) % MENU_BOOK_SPREADS.length;
    flipToSpread(prev, "prev");
  });

  document.getElementById("bookNextBtn").addEventListener("click", () => {
    const next = (state.spreadIndex + 1) % MENU_BOOK_SPREADS.length;
    flipToSpread(next, "next");
  });

  document.getElementById("spotlightAddBtn").addEventListener("click", () => {
    const dish = findDishById(state.selectedDishId);
    if (dish) addToBag(dish);
  });

  renderSpread(0);
}

function openMenuBook(spreadIdx = 0) {
  state.bookOpen = true;
  document.getElementById("bookStage").classList.add("book-open");
  document.getElementById("book3d").classList.add("is-open");
  renderSpread(spreadIdx);
}

function closeMenuBook() {
  state.bookOpen = false;
  document.getElementById("bookStage").classList.remove("book-open");
  document.getElementById("book3d").classList.remove("is-open");
}

function flipToSpread(nextIdx, dir = "next") {
  const ghost = document.getElementById("pageFlipGhost");
  if (ghost) {
    ghost.classList.remove("is-flipping-next", "is-flipping-prev");
    void ghost.offsetWidth;
    ghost.classList.add(dir === "next" ? "is-flipping-next" : "is-flipping-prev");
  }
  window.setTimeout(() => renderSpread(nextIdx), 130);
}

function renderSpread(idx) {
  state.spreadIndex = idx;
  const sp = MENU_BOOK_SPREADS[idx];
  if (!sp) return;

  document.querySelectorAll("[data-spread-tab]").forEach((btn) => {
    btn.classList.toggle("is-active", Number(btn.dataset.spreadTab) === idx);
  });

  document.getElementById("spreadNum").textContent = `CHAPTER ${sp.num}`;
  document.getElementById("spreadNote").textContent = sp.note;
  document.getElementById("spreadHeading").textContent = sp.heading;
  document.getElementById("bookPageIndicator").textContent = `Spread ${idx + 1} / ${MENU_BOOK_SPREADS.length}`;

  const list = document.getElementById("bookMenuList");
  list.innerHTML = sp.items
    .map(
      (item, i) => `
      <li class="menu-row ${i === 0 ? "is-selected" : ""}" data-row-dish="${item.id}">
        <span class="menu-row-thumb">
          <img src="${item.image}" alt="${item.name}" loading="eager" />
        </span>
        <div class="menu-row-info">
          <div class="menu-row-title">
            <span class="menu-row-name">${item.name}</span>
            <span class="menu-row-tag">${item.badge}</span>
          </div>
          <span class="menu-row-kn">${item.kannada}</span>
        </div>
        <span class="menu-row-price">₹${item.price}</span>
        <button type="button" class="menu-row-add" data-quick-add="${item.id}" aria-label="Add ${item.name} to bag">+</button>
      </li>
    `
    )
    .join("");

  list.querySelectorAll(".menu-row").forEach((row) => {
    const id = row.dataset.rowDish;
    row.addEventListener("click", (e) => {
      if (e.target.closest("[data-quick-add]")) return;
      selectSpotlightDish(sp, id);
    });
    row.addEventListener("mouseenter", () => {
      if (window.matchMedia("(pointer: fine)").matches) {
        selectSpotlightDish(sp, id);
      }
    });
  });

  list.querySelectorAll("[data-quick-add]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const dish = sp.items.find((it) => it.id === btn.dataset.quickAdd);
      if (dish) addToBag(dish);
    });
  });

  selectSpotlightDish(sp, sp.items[0].id);
}

function selectSpotlightDish(spread, dishId) {
  const item = spread.items.find((it) => it.id === dishId) || spread.items[0];
  if (!item) return;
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
    row.classList.toggle("is-selected", row.dataset.rowDish === item.id);
  });
}

// ============================================================================
// GSAP SCROLLTRIGGER CHOREOGRAPHY
// ============================================================================
function initScrollChoreography() {
  if (!window.gsap || !window.ScrollTrigger) return;
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();

  // Desktop pinned 3D hero scrub + pinned horizontal 5-station craft gallery
  mm.add("(min-width: 901px)", () => {
    heroScrollTrigger = ScrollTrigger.create({
      trigger: "#hero-stage",
      pin: "#heroSticky",
      start: "top top",
      end: "+=3600",
      scrub: 0.55,
      anticipatePin: 1,
      onUpdate: (self) => {
        renderHeroProgress(self.progress, false);
      }
    });

    const track = document.getElementById("stationsTrack");
    const viewport = document.getElementById("stationsViewport");
    if (track && viewport) {
      const getShift = () => Math.max(0, track.scrollWidth - window.innerWidth + 48);

      const tween = gsap.to(track, {
        x: () => -getShift(),
        ease: "none",
        scrollTrigger: {
          trigger: "#stations",
          pin: "#stationsViewport",
          start: "top top",
          end: () => `+=${Math.max(900, getShift() * 1.15)}`,
          scrub: 0.65,
          invalidateOnRefresh: true,
          anticipatePin: 1
        }
      });
      stationsScrollTrigger = tween.scrollTrigger;
    }

    return () => {
      heroScrollTrigger = null;
      stationsScrollTrigger = null;
    };
  });

  // Scroll-illuminated Promise Manifesto (works cleanly on both desktop & mobile)
  const manifestoEl = document.getElementById("promiseManifesto");
  if (manifestoEl) {
    const words = Array.from(manifestoEl.querySelectorAll(".m-word"));
    ScrollTrigger.create({
      trigger: manifestoEl,
      start: "top 82%",
      end: "bottom 42%",
      scrub: true,
      onUpdate: (self) => {
        const litCount = Math.max(8, Math.round(self.progress * words.length));
        words.forEach((w, idx) => {
          w.classList.toggle("is-lit", idx < litCount);
        });
      }
    });
  }

  // Adaptive dark header tint while gliding through Deep Forest-Emerald Stations
  const nav = document.getElementById("siteNav");
  if (nav) {
    ScrollTrigger.create({
      trigger: "#stations",
      start: "top 68px",
      end: "bottom 68px",
      onEnter: () => nav.classList.add("is-dark-over"),
      onLeave: () => nav.classList.remove("is-dark-over"),
      onEnterBack: () => nav.classList.add("is-dark-over"),
      onLeaveBack: () => nav.classList.remove("is-dark-over")
    });
  }
}

// ============================================================================
// ORDER BAG DRAWER & RESERVATION MODAL
// ============================================================================
function addToBag(item) {
  const existing = state.bag.find((b) => b.id === item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.bag.push({ ...item, qty: 1 });
  }
  renderBag();
  showToast(`Added ${item.name} (₹${item.price}) to your tiffin bag`);
}

function updateQty(id, delta) {
  const entry = state.bag.find((b) => b.id === id);
  if (!entry) return;
  entry.qty += delta;
  if (entry.qty <= 0) {
    state.bag = state.bag.filter((b) => b.id !== id);
  }
  renderBag();
}

function renderBag() {
  const count = state.bag.reduce((sum, i) => sum + i.qty, 0);
  const total = state.bag.reduce((sum, i) => sum + i.price * i.qty, 0);

  document.getElementById("navBagCount").textContent = String(count);
  document.getElementById("bagTotal").textContent = `₹${total}`;

  const wrap = document.getElementById("bagItems");
  if (!state.bag.length) {
    wrap.innerHTML = `<div class="bag-empty">Your tiffin bag is empty.<br/>Add any dosa, banana-leaf thali, bonda soup or filter kaapi from the hero or 3D Menu Book.</div>`;
    return;
  }

  wrap.innerHTML = state.bag
    .map(
      (item) => `
      <div class="bag-item-row">
        <img src="${item.image}" alt="${item.name}" />
        <div>
          <div class="bag-item-name">${item.name}</div>
          <div class="bag-item-price">₹${item.price} &times; ${item.qty} = ₹${item.price * item.qty}</div>
        </div>
        <div class="qty-control">
          <button type="button" class="qty-btn" data-qty-dec="${item.id}" aria-label="Decrease quantity">&minus;</button>
          <span class="qty-val">${item.qty}</span>
          <button type="button" class="qty-btn" data-qty-inc="${item.id}" aria-label="Increase quantity">+</button>
        </div>
      </div>
    `
    )
    .join("");

  wrap.querySelectorAll("[data-qty-dec]").forEach((btn) => {
    btn.addEventListener("click", () => updateQty(btn.dataset.qtyDec, -1));
  });
  wrap.querySelectorAll("[data-qty-inc]").forEach((btn) => {
    btn.addEventListener("click", () => updateQty(btn.dataset.qtyInc, 1));
  });
}

function initDrawerAndModal() {
  const bagDrawer = document.getElementById("bagDrawer");
  const bagBackdrop = document.getElementById("bagBackdrop");

  const openBag = () => {
    bagBackdrop.hidden = false;
    bagDrawer.classList.add("is-open");
    bagDrawer.setAttribute("aria-hidden", "false");
  };
  const closeBag = () => {
    bagBackdrop.hidden = true;
    bagDrawer.classList.remove("is-open");
    bagDrawer.setAttribute("aria-hidden", "true");
  };

  document.getElementById("openBagBtn").addEventListener("click", openBag);
  document.getElementById("closeBagBtn").addEventListener("click", closeBag);
  bagBackdrop.addEventListener("click", closeBag);

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mode = btn.dataset.mode;
      document.querySelectorAll(".mode-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
    });
  });

  document.getElementById("placeOrderBtn").addEventListener("click", () => {
    if (!state.bag.length) {
      showToast("Add at least one fresh tiffin item first!");
      return;
    }
    const modeLabel = state.mode === "pickup" ? "Self-Pickup (ready in 10 mins)" : "Fresh Dine-In Table";
    const total = state.bag.reduce((sum, i) => sum + i.price * i.qty, 0);
    state.bag = [];
    renderBag();
    closeBag();
    showToast(`Order confirmed (₹${total}) · ${modeLabel} at #772, 8th Cross Rd, Vijayanagar!`);
  });

  // Reservation Modal
  const modal = document.getElementById("reserveModal");
  const openModal = () => { modal.hidden = false; };
  const closeModal = () => { modal.hidden = true; };

  document.getElementById("openReserveBtn").addEventListener("click", openModal);
  document.getElementById("footerReserveBtn").addEventListener("click", openModal);
  document.getElementById("closeReserveBtn").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.getElementById("reserveForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const name = fd.get("name") || "Guest";
    const type = fd.get("type") || "Table";
    e.target.reset();
    closeModal();
    showToast(`Thank you, ${name}! Your ${type} request at Shree Ram Cafe Vijayanagar is received.`);
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeBag();
      closeModal();
    }
  });

  renderBag();
}

function showToast(msg) {
  const banner = document.getElementById("toastBanner");
  if (!banner) return;
  banner.textContent = msg;
  banner.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    banner.classList.remove("is-visible");
  }, 3400);
}

// Eagerly preload all 3D Flip Book & Hero WebP images on load so every flip is 0ms crystal clear
function preloadAllImages() {
  const urls = new Set();
  HERO_TIFFINS.forEach((d) => urls.add(d.image));
  CRAFT_STATIONS.forEach((s) => urls.add(s.image));
  MENU_BOOK_SPREADS.forEach((sp) => sp.items.forEach((it) => urls.add(it.image)));
  urls.forEach((src) => {
    const img = new Image();
    img.src = src;
  });
}

// ============================================================================
// BOOTSTRAP
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  initHeroStage();
  preparePromiseManifesto();
  initStationsGallery();
  init3DMenuBook();
  initDrawerAndModal();
  initScrollChoreography();
});

window.addEventListener("load", () => {
  preloadAllImages();
  if (window.ScrollTrigger) {
    window.ScrollTrigger.refresh();
  }
});
