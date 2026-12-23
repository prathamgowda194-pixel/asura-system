import {
  CLIENT,
  WORKS_SHOWCASE,
  SERVICE_SHOWREELS,
  ALL_SPECIALIZATIONS,
  REAL_FIELD_REELS
} from "./events-data.js";

const state = {
  workIdx: 0,
  pointerX: 0,
  pointerY: 0,
  targetPX: 0,
  targetPY: 0,
  scrollPhase: 0, // 0=heroCobalt, 1=heroWorks, 2=worksCoverflow, 3=emeraldPrism, 4=whiteManifesto, 5=servicesDark, 6=signature, 7=finale
  prismHeroProgress: 0,
  soundEnabled: false,
  audioCtx: null,
  ambientGain: null
};

let toastTimer = null;
let worksScrollTrigger = null;

// ============================================================================
// ACT 0: ARCHITECTURAL PORTAL PRELOADER (Exact f_001 -> f_002)
// ============================================================================
function initPreloader() {
  const el = document.getElementById("portalPreloader");
  const pctEl = document.getElementById("preloaderPct");
  const skipBtn = document.getElementById("skipPreloaderBtn");
  if (!el) return;

  let pct = 0;
  let closed = false;

  const finish = () => {
    if (closed) return;
    closed = true;
    if (pctEl) pctEl.textContent = "100%";
    el.classList.add("is-opening");
    document.body.classList.remove("is-intro");
    window.setTimeout(() => {
      el.classList.add("is-gone");
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    }, 820);
  };

  skipBtn?.addEventListener("click", finish);

  const tick = window.setInterval(() => {
    if (closed) {
      window.clearInterval(tick);
      return;
    }
    pct = Math.min(100, pct + Math.floor(Math.random() * 14 + 9));
    if (pctEl) pctEl.textContent = `${String(pct).padStart(2, "0")}%`;
    if (pct >= 100) {
      window.clearInterval(tick);
      window.setTimeout(finish, 260);
    }
  }, 115);

  window.setTimeout(finish, 2400);
}

// ============================================================================
// THREE.JS WEBGL2 3D ARCHITECTURAL GRID + REFRACTIVE TRIANGULAR CRYSTAL PRISM
// ============================================================================
function initWebGLScene() {
  const canvas = document.getElementById("webglStage");
  if (!canvas || !window.THREE) return;
  const THREE = window.THREE;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
  } catch {
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;

  const scene = new THREE.Scene();
  const bgColor = new THREE.Color(0x050712);
  scene.background = bgColor;
  scene.fog = new THREE.FogExp2(0x050712, 0.045);

  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 9.2);

  // 1. Sculpted Hollow Triangular Crystal Monolith Prism (ALCHE centerpiece!)
  const prismGroup = new THREE.Group();
  const outerShape = new THREE.Shape();
  outerShape.moveTo(0, 2.25);
  outerShape.lineTo(2.15, -1.65);
  outerShape.lineTo(-2.15, -1.65);
  outerShape.closePath();

  const innerHole = new THREE.Path();
  innerHole.moveTo(0, 0.92);
  innerHole.lineTo(-1.05, -0.92);
  innerHole.lineTo(1.05, -0.92);
  innerHole.closePath();
  outerShape.holes.push(innerHole);

  const extrudeGeom = new THREE.ExtrudeGeometry(outerShape, {
    depth: 0.72,
    bevelEnabled: true,
    bevelSegments: 5,
    steps: 1,
    bevelSize: 0.12,
    bevelThickness: 0.14
  });
  extrudeGeom.center();

  const prismMat = new THREE.MeshPhysicalMaterial({
    color: 0xdbeafe,
    metalness: 0.18,
    roughness: 0.09,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    reflectivity: 1.0,
    iridescence: 1.0,
    iridescenceIOR: 1.45,
    emissive: new THREE.Color(0x162cff),
    emissiveIntensity: 0.28,
    transparent: true,
    opacity: 0.92
  });

  const prismMesh = new THREE.Mesh(extrudeGeom, prismMat);
  prismGroup.add(prismMesh);

  // Sharp neon wireframe outline hugging the beveled prism edges
  const edgesGeom = new THREE.EdgesGeometry(extrudeGeom, 24);
  const edgeMat = new THREE.LineBasicMaterial({
    color: 0x93c5fd,
    transparent: true,
    opacity: 0.65
  });
  const prismWire = new THREE.LineSegments(edgesGeom, edgeMat);
  prismGroup.add(prismWire);

  // Inner kinetic energy halo
  const coreGeom = new THREE.TorusGeometry(0.46, 0.045, 16, 48);
  const coreMat = new THREE.MeshBasicMaterial({
    color: 0x60a5fa,
    transparent: true,
    opacity: 0.65
  });
  const coreRing = new THREE.Mesh(coreGeom, coreMat);
  coreRing.position.set(0, -0.25, 0);
  prismGroup.add(coreRing);

  scene.add(prismGroup);

  // 2. Architectural 3D Perspective Grid & Crosshair Plus-Marks (Exact f_003/006/020/028!)
  const gridGroup = new THREE.Group();
  const gridColor = new THREE.Color(0x2e4575);
  const gridMat = new THREE.LineBasicMaterial({ color: gridColor, transparent: true, opacity: 0.24 });

  const gridLinesVerts = [];
  const halfW = 16;
  const halfH = 10;
  for (let x = -halfW; x <= halfW; x += 1.6) {
    gridLinesVerts.push(x, -halfH, -4.5, x, halfH, -4.5);
  }
  for (let y = -halfH; y <= halfH; y += 1.6) {
    gridLinesVerts.push(-halfW, y, -4.5, halfW, y, -4.5);
  }
  const gridGeom = new THREE.BufferGeometry();
  gridGeom.setAttribute("position", new THREE.Float32BufferAttribute(gridLinesVerts, 3));
  gridGroup.add(new THREE.LineSegments(gridGeom, gridMat));

  // Registration `+` Crosshairs floating in subtle 3D parallax depth
  const plusVerts = [];
  const plusSize = 0.14;
  for (let x = -11.2; x <= 11.2; x += 3.2) {
    for (let y = -6.4; y <= 6.4; y += 3.2) {
      const z = -3.8 + ((Math.abs(x * y) % 1.4) - 0.5) * 0.4;
      plusVerts.push(x - plusSize, y, z, x + plusSize, y, z);
      plusVerts.push(x, y - plusSize, z, x, y + plusSize, z);
    }
  }
  const plusGeom = new THREE.BufferGeometry();
  plusGeom.setAttribute("position", new THREE.Float32BufferAttribute(plusVerts, 3));
  const plusMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.34 });
  gridGroup.add(new THREE.LineSegments(plusGeom, plusMat));

  // Diagonal architectural slash beams visible during Hero -> Works morph (f_005/006!)
  const slashVerts = [];
  for (let i = -8; i <= 8; i++) {
    slashVerts.push(i * 1.4 - 6, -9, -2.8, i * 1.4 + 6, 9, -2.8);
  }
  const slashGeom = new THREE.BufferGeometry();
  slashGeom.setAttribute("position", new THREE.Float32BufferAttribute(slashVerts, 3));
  const slashMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.08 });
  const slashMesh = new THREE.LineSegments(slashGeom, slashMat);
  gridGroup.add(slashMesh);

  scene.add(gridGroup);

  // 3. Dynamic Cinema Lights (Cobalt -> Prismatic Rainbow -> Emerald Matrix -> Deep Indigo)
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
  scene.add(ambientLight);

  const keyLight = new THREE.PointLight(0x2244ff, 42, 30);
  keyLight.position.set(2.4, 2.2, 5.2);
  scene.add(keyLight);

  const rimLightA = new THREE.PointLight(0xff44aa, 24, 26);
  rimLightA.position.set(-4.5, -1.8, 3.6);
  scene.add(rimLightA);

  const rimLightB = new THREE.PointLight(0x18e070, 22, 26);
  rimLightB.position.set(4.5, -2.4, 3.2);
  scene.add(rimLightB);

  const clock = new THREE.Clock();
  const targetBg = new THREE.Color(0x050819);
  const targetEmissive = new THREE.Color(0x1638ff);
  const targetKey = new THREE.Color(0x2848ff);
  const targetEdge = new THREE.Color(0x93c5fd);

  function animate() {
    window.requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    // Smooth pointer inertia
    state.pointerX += (state.targetPX - state.pointerX) * 0.08;
    state.pointerY += (state.targetPY - state.pointerY) * 0.08;

    // Update camera parallax
    camera.position.x = state.pointerX * 1.15;
    camera.position.y = -state.pointerY * 0.85;
    camera.lookAt(0, 0, 0);

    // Phase-driven lighting, prism morph & scale (Exact ALCHE scroll arc!)
    let targetScale = 1.05;
    let targetOpacity = 0.94;
    let targetRotY = t * 0.32 + state.pointerX * 0.55;
    let targetRotX = Math.sin(t * 0.55) * 0.12 + state.pointerY * 0.35;
    let slashOpacity = 0.05;

    if (state.scrollPhase === 0) {
      // Act 1A: Cobalt Sapphire Prism Hero (f_003)
      targetBg.setHex(0x05081a);
      targetEmissive.setHex(0x1838ff);
      targetKey.setHex(0x2448ff);
      targetEdge.setHex(0x93c5fd);
      targetScale = 1.12;
      targetRotY = t * 0.35 + state.prismHeroProgress * 3.1 + state.pointerX * 0.6;
      slashOpacity = 0.06 + state.prismHeroProgress * 0.14;
    } else if (state.scrollPhase === 1) {
      // Act 1B: Prismatic Iridescent WORKS Monolith (f_006)
      targetBg.setHex(0x07070b);
      targetEmissive.setHSL((t * 0.16) % 1, 0.72, 0.52);
      targetKey.setHSL(((t * 0.16) + 0.33) % 1, 0.85, 0.6);
      targetEdge.setHex(0xffffff);
      targetScale = 1.18;
      targetRotY = t * 0.45 + state.prismHeroProgress * 4.2 + state.pointerX * 0.7;
      slashOpacity = 0.16;
    } else if (state.scrollPhase === 2) {
      // Act 2: Works Coverflow — prism recedes gracefully behind floating 3D event cards
      const w = WORKS_SHOWCASE[state.workIdx] || WORKS_SHOWCASE[0];
      targetBg.setHex(0x06070c);
      targetEmissive.set(w.ambientHex);
      targetKey.set(w.ambientHex);
      targetEdge.set(w.ambientHex);
      targetScale = 0.62;
      targetOpacity = 0.32;
      slashOpacity = 0.02;
    } else if (state.scrollPhase === 3) {
      // Act 3A: Glowing Emerald Matrix Prism Morph (f_019 -> f_020!)
      targetBg.setHex(0x04120a);
      targetEmissive.setHex(0x14e06e);
      targetKey.setHex(0x18f278);
      targetEdge.setHex(0x86efac);
      targetScale = 1.32;
      targetOpacity = 0.96;
      targetRotY = t * 0.72 + state.pointerX * 0.6;
      slashOpacity = 0.05;
    } else if (state.scrollPhase === 4) {
      // Act 3B: Pure White Gallery Manifesto (canvas softly dims behind white section)
      targetBg.setHex(0xf3f4f6);
      targetEmissive.setHex(0xffffff);
      targetKey.setHex(0xffffff);
      targetEdge.setHex(0xd1d5db);
      targetScale = 0.8;
      targetOpacity = 0.1;
      slashOpacity = 0;
    } else {
      // Act 4/5/6: Deep Architectural Obsidian Grid with Indigo Glow
      targetBg.setHex(0x050609);
      targetEmissive.setHex(0x1e3aff);
      targetKey.setHex(0x3b82f6);
      targetEdge.setHex(0x60a5fa);
      targetScale = 0.52;
      targetOpacity = 0.24;
      slashOpacity = 0.03;
    }

    bgColor.lerp(targetBg, 0.07);
    scene.background = bgColor;
    scene.fog.color.copy(bgColor);

    prismMat.emissive.lerp(targetEmissive, 0.08);
    keyLight.color.lerp(targetKey, 0.08);
    edgeMat.color.lerp(targetEdge, 0.08);
    prismMat.opacity += (targetOpacity - prismMat.opacity) * 0.08;
    edgeMat.opacity += (targetOpacity * 0.72 - edgeMat.opacity) * 0.08;
    coreMat.opacity = prismMat.opacity * 0.55;
    slashMat.opacity += (slashOpacity - slashMat.opacity) * 0.08;

    const mobileFactor = window.innerWidth < 860 ? 0.68 : 1.0;
    const scaledTarget = targetScale * mobileFactor;
    const s = prismGroup.scale.x + (scaledTarget - prismGroup.scale.x) * 0.07;
    prismGroup.scale.set(s, s, s);
    prismGroup.rotation.y += (targetRotY - prismGroup.rotation.y) * 0.08;
    prismGroup.rotation.x += (targetRotX - prismGroup.rotation.x) * 0.08;
    coreRing.rotation.z = -t * 1.1;
    coreRing.rotation.x = Math.sin(t * 0.8) * 0.6;

    // Gentle orbital drift of key lights
    keyLight.position.x = Math.cos(t * 0.7) * 3.4;
    keyLight.position.y = Math.sin(t * 0.5) * 2.2;
    rimLightA.position.x = Math.sin(t * 0.6) * -4.2;

    renderer.render(scene, camera);
  }

  animate();

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

// ============================================================================
// HUD: POINTER PERSPECTIVE COMPASS + VERTICAL MILLIMETER RULER
// ============================================================================
function initHUDControls() {
  // Build ruler ticks
  const ticksWrap = document.getElementById("rulerTicks");
  if (ticksWrap) {
    ticksWrap.innerHTML = Array.from({ length: 33 }, (_, i) => {
      return `<span class="ruler-tick ${i % 4 === 0 ? "is-major" : ""}"></span>`;
    }).join("");
  }

  const coordsEl = document.getElementById("compassCoords");
  const reticle = document.getElementById("dialReticle");
  const resetBtn = document.getElementById("resetCameraBtn");

  window.addEventListener("mousemove", (e) => {
    state.targetPX = (e.clientX / window.innerWidth) * 2 - 1;
    state.targetPY = (e.clientY / window.innerHeight) * 2 - 1;
    if (coordsEl) {
      coordsEl.textContent = `X:${state.targetPX.toFixed(2)} Y:${state.targetPY.toFixed(2)}`;
    }
    if (reticle) {
      reticle.style.transform = `translate(${(state.targetPX * 16).toFixed(1)}px, ${(state.targetPY * 16).toFixed(1)}px)`;
    }
  });

  resetBtn?.addEventListener("click", () => {
    state.targetPX = 0;
    state.targetPY = 0;
    if (coordsEl) coordsEl.textContent = "X:0.00 Y:0.00";
    if (reticle) reticle.style.transform = "translate(0px, 0px)";
    playClickChime(520);
    showToast("3D Camera orientation centered");
  });

  // Update left-edge scroll ruler AND ironclad header light/dark HUD contrast continuously!
  const pointer = document.getElementById("rulerPointer");
  const label = document.getElementById("rulerLabel");
  const hudHeader = document.getElementById("hudHeader");
  const hudCompass = document.getElementById("hudCompass");
  const hudRuler = document.getElementById("hudRuler");
  const manifestoSec = document.getElementById("act-manifesto");

  const updateRuler = () => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    if (pointer) pointer.style.top = `${(ratio * 100).toFixed(2)}%`;

    if (manifestoSec) {
      const r = manifestoSec.getBoundingClientRect();
      const onWhite = r.top <= 68 && r.bottom > 68;
      hudHeader?.classList.toggle("is-light-hud", onWhite);
      hudCompass?.classList.toggle("is-light-hud", onWhite);
      hudRuler?.classList.toggle("is-light-hud", onWhite);
    }

    if (label) {
      if (ratio < 0.14) label.textContent = "TOP";
      else if (ratio < 0.38) label.textContent = "WORKS";
      else if (ratio < 0.56) label.textContent = "ABOUT";
      else if (ratio < 0.78) label.textContent = "SERVICES";
      else if (ratio < 0.92) label.textContent = "ENTRY";
      else label.textContent = "CONTACT";
    }
  };
  window.addEventListener("scroll", updateRuler, { passive: true });
  updateRuler();
}

// ============================================================================
// REAL WEB AUDIO API AMBIENT SOUND ENGINE (Exact ALCHE Sound Bar!)
// ============================================================================
function initSoundEngine() {
  const enableBtn = document.getElementById("enableSoundBtn");
  const muteBtn = document.getElementById("muteSoundBtn");
  const quickBtn = document.getElementById("toggleSoundQuick");
  const promptEl = document.getElementById("soundPromptText");
  const actionsEl = document.getElementById("soundBarActions");
  const triEl = document.getElementById("soundTri");
  const statePill = document.getElementById("soundStatePill");

  const startAudio = () => {
    const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextCtor) return;
    if (!state.audioCtx) {
      const ctx = new AudioContextCtor();
      const master = ctx.createGain();
      master.gain.value = 0.0001;
      master.connect(ctx.destination);

      // Warm subtle crystalline ambient chord pad (A2 + E3 + B3)
      [110, 164.81, 246.94].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = i === 0 ? "sine" : "triangle";
        osc.frequency.value = freq;
        oscGain.gain.value = i === 0 ? 0.032 : 0.014;
        osc.connect(oscGain);
        oscGain.connect(master);
        osc.start();
      });

      state.audioCtx = ctx;
      state.ambientGain = master;
    }

    if (state.audioCtx.state === "suspended") {
      state.audioCtx.resume();
    }
    state.ambientGain.gain.setTargetAtTime(0.42, state.audioCtx.currentTime, 0.35);
    state.soundEnabled = true;
    triEl?.classList.add("is-live");
    if (statePill) statePill.textContent = "ON";
    if (promptEl) promptEl.textContent = "Ambient soundscape active · Raj's Events 3D Audio";
    if (actionsEl) actionsEl.style.display = "none";
    playClickChime(660);
  };

  const stopAudio = (dismissPrompt = false) => {
    if (state.ambientGain && state.audioCtx) {
      state.ambientGain.gain.setTargetAtTime(0.0001, state.audioCtx.currentTime, 0.25);
    }
    state.soundEnabled = false;
    triEl?.classList.remove("is-live");
    if (statePill) statePill.textContent = "OFF";
    if (dismissPrompt) {
      if (promptEl) promptEl.textContent = "Audio muted · Click sound icon anytime to enable";
      if (actionsEl) actionsEl.style.display = "none";
    }
  };

  enableBtn?.addEventListener("click", startAudio);
  muteBtn?.addEventListener("click", () => stopAudio(true));
  quickBtn?.addEventListener("click", () => {
    if (state.soundEnabled) stopAudio(false);
    else startAudio();
  });
}

function playClickChime(freq = 580) {
  if (!state.soundEnabled || !state.audioCtx) return;
  const ctx = state.audioCtx;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(freq * 1.25, ctx.currentTime + 0.09);
  g.gain.setValueAtTime(0.05, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.14);
  osc.connect(g);
  g.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.15);
}

// ============================================================================
// ACT 2: 3D PERSPECTIVE COVERFLOW WORKS GALLERY
// ============================================================================
function initWorksCoverflow() {
  const stage = document.getElementById("coverflowStage");
  const dotsWrap = document.getElementById("workDots");

  stage.innerHTML = WORKS_SHOWCASE.map(
    (w, i) => `
      <article class="cf-card" data-work-idx="${i}" tabindex="0" aria-label="${w.title}">
        <img src="${w.image}" alt="${w.title}" loading="eager" />
        <span class="cf-card-chip">0${i + 1} · ${w.badge}</span>
      </article>
    `
  ).join("");

  dotsWrap.innerHTML = WORKS_SHOWCASE.map(
    (w, i) => `<button type="button" class="cf-dot ${i === 0 ? "is-active" : ""}" data-work-dot="${i}" aria-label="View ${w.title}"></button>`
  ).join("");

  stage.querySelectorAll(".cf-card").forEach((card) => {
    card.addEventListener("click", () => {
      const idx = Number(card.dataset.workIdx);
      if (idx === state.workIdx) {
        openProjectModal(WORKS_SHOWCASE[idx]);
      } else {
        selectWork(idx, true);
      }
    });
  });

  dotsWrap.querySelectorAll("[data-work-dot]").forEach((dot) => {
    dot.addEventListener("click", () => selectWork(Number(dot.dataset.workDot), true));
  });

  document.getElementById("workPrevBtn").addEventListener("click", () => {
    selectWork((state.workIdx - 1 + WORKS_SHOWCASE.length) % WORKS_SHOWCASE.length, true);
  });

  document.getElementById("workNextBtn").addEventListener("click", () => {
    selectWork((state.workIdx + 1) % WORKS_SHOWCASE.length, true);
  });

  document.getElementById("inspectWorkBtn").addEventListener("click", () => {
    openProjectModal(WORKS_SHOWCASE[state.workIdx]);
  });

  selectWork(0, false, true);
}

function selectWork(idx, syncScroll = false, immediate = false) {
  const total = WORKS_SHOWCASE.length;
  state.workIdx = idx;
  const w = WORKS_SHOWCASE[idx];

  const cards = document.querySelectorAll(".cf-card");
  cards.forEach((card, i) => {
    card.classList.remove("is-center", "is-prev", "is-next", "is-far-left", "is-far-right");
    const diff = i - idx;
    const wrapPrev = idx === 0 && i === total - 1;
    const wrapNext = idx === total - 1 && i === 0;

    if (diff === 0) card.classList.add("is-center");
    else if (diff === -1 || wrapPrev) card.classList.add("is-prev");
    else if (diff === 1 || wrapNext) card.classList.add("is-next");
    else if (diff < 0) card.classList.add("is-far-left");
    else card.classList.add("is-far-right");
  });

  // Dynamic ambient stage glow matching active event!
  const aura = document.getElementById("worksAmbientAura");
  if (aura) {
    aura.style.background = `radial-gradient(circle at 50% 45%, rgba(${w.ambientRgb}, 0.30) 0%, rgba(5, 6, 8, 0) 64%)`;
  }

  const meta = document.getElementById("worksMetaLeft");
  const updateMeta = () => {
    document.getElementById("workDate").textContent = w.date;
    document.getElementById("workBadge").textContent = w.badge;
    document.getElementById("workTitle").textContent = w.title;
    document.getElementById("workSubtitle").textContent = w.subtitle;
    document.getElementById("workCounter").textContent = `0${idx + 1} / 0${total}`;
    document.getElementById("workTags").innerHTML = w.tags
      .map((t) => `<span class="work-tag-pill">${t}</span>`)
      .join("");
  };

  if (immediate || !meta) {
    updateMeta();
  } else {
    meta.classList.add("is-swapping");
    playClickChime(480 + idx * 45);
    window.setTimeout(() => {
      updateMeta();
      meta.classList.remove("is-swapping");
    }, 115);
  }

  document.querySelectorAll("[data-work-dot]").forEach((dot) => {
    dot.classList.toggle("is-active", Number(dot.dataset.workDot) === idx);
  });

  if (syncScroll && worksScrollTrigger && window.innerWidth > 860) {
    const p = idx / (total - 1);
    const targetY = worksScrollTrigger.start + p * (worksScrollTrigger.end - worksScrollTrigger.start);
    window.scrollTo({ top: targetY, behavior: "smooth" });
  }
}

// ============================================================================
// ACT 4: RENDER 4 3D SHOWREELS + ALL 9 SPECIALIZATIONS + REAL @RAJSEVENTS REELS
// ============================================================================
function initServicesAndFieldGallery() {
  const showreelStack = document.getElementById("showreelStack");
  showreelStack.innerHTML = SERVICE_SHOWREELS.map(
    (s) => `
      <article class="showreel-row">
        <div class="sr-media">
          <img src="${s.image}" alt="${s.title}" loading="eager" />
          <span class="sr-num-badge">DIVISION ${s.num}</span>
        </div>
        <div class="sr-copy">
          <span class="mono-kicker">${s.kicker}</span>
          <h3>${s.title}</h3>
          <p>${s.desc}</p>
          <ul class="sr-bullets">
            ${s.bullets.map((b) => `<li>${b}</li>`).join("")}
          </ul>
          <button type="button" class="btn-prism-outline" data-book-service="${s.serviceName}">Book ${s.serviceName} &rarr;</button>
        </div>
      </article>
    `
  ).join("");

  const nineGrid = document.getElementById("nineGrid");
  nineGrid.innerHTML = ALL_SPECIALIZATIONS.map(
    (s) => `
      <button type="button" class="nine-card" data-book-service="${s.name}">
        <div class="nine-card-top">
          <span>${s.num} //</span>
          <span class="nine-cat">${s.category}</span>
        </div>
        <strong>${s.name}</strong>
        <p>${s.detail}</p>
        <span class="nine-book-cta">Request Best Deal &rarr;</span>
      </button>
    `
  ).join("");

  const fieldGrid = document.getElementById("fieldReelsGrid");
  fieldGrid.innerHTML = REAL_FIELD_REELS.map(
    (r) => `
      <a href="${r.link}" target="_blank" rel="noopener noreferrer" class="field-card">
        <img src="${r.image}" alt="${r.title}" loading="eager" />
        <div class="field-card-meta">
          <span class="field-tag">${r.tag}</span>
          <strong>${r.title}</strong>
          <span>${r.caption}</span>
        </div>
      </a>
    `
  ).join("");

  document.querySelectorAll("[data-book-service]").forEach((btn) => {
    btn.addEventListener("click", () => openQuoteModal(btn.dataset.bookService));
  });
}

// ============================================================================
// GSAP SCROLLTRIGGER 3D CHOREOGRAPHY (EXACT ALCHE MULTI-ACT SEQUENCE!)
// ============================================================================
function initScrollChoreography() {
  if (!window.gsap || !window.ScrollTrigger) return;
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);

  const header = document.getElementById("hudHeader");
  const compass = document.getElementById("hudCompass");
  const ruler = document.getElementById("hudRuler");
  const brandLayer = document.getElementById("heroBrandLayer");
  const worksLayer = document.getElementById("heroWorksLayer");
  const rainbowWipe = document.getElementById("rainbowWipe");
  const portalFrame = document.getElementById("signaturePortal");

  const setLightHUD = (isLight) => {
    header?.classList.toggle("is-light-hud", isLight);
    compass?.classList.toggle("is-light-hud", isLight);
    ruler?.classList.toggle("is-light-hud", isLight);
  };

  const mm = gsap.matchMedia();

  // Desktop Pinned 3D Scroll Choreography
  mm.add("(min-width: 861px)", () => {
    // ACT 1: Pinned Hero RAJ'S -> WORKS Prismatic Morph (f_002 -> f_006!)
    ScrollTrigger.create({
      trigger: "#act-hero",
      pin: "#heroSticky",
      start: "top top",
      end: "+=1400",
      scrub: 0.55,
      anticipatePin: 1,
      onUpdate: (self) => {
        const p = self.progress;
        state.prismHeroProgress = p;
        state.scrollPhase = p < 0.52 ? 0 : 1;

        const brandOp = Math.max(0, 1 - p * 2.3);
        const worksOp = Math.max(0, Math.min(1, (p - 0.42) * 2.4));

        if (brandLayer) {
          brandLayer.style.opacity = brandOp.toFixed(3);
          brandLayer.style.transform = `scale(${(1 + p * 0.25).toFixed(3)})`;
        }
        if (worksLayer) {
          worksLayer.style.opacity = worksOp.toFixed(3);
          worksLayer.style.transform = `scale(${(0.84 + worksOp * 0.16).toFixed(3)})`;
        }
      }
    });

    // ACT 2: Pinned 3D Coverflow Works Runway (f_007 -> f_018!)
    worksScrollTrigger = ScrollTrigger.create({
      trigger: "#act-works",
      pin: "#worksSticky",
      start: "top top",
      end: "+=2800",
      scrub: 0.5,
      anticipatePin: 1,
      onEnter: () => { state.scrollPhase = 2; },
      onEnterBack: () => { state.scrollPhase = 2; },
      onUpdate: (self) => {
        state.scrollPhase = 2;
        const target = Math.round(self.progress * (WORKS_SHOWCASE.length - 1));
        if (target !== state.workIdx) {
          selectWork(target, false, false);
        }
      }
    });

    // ACT 5: Floating 3D Portal -> Full-Bleed Expansion (Exact f_032 -> f_036!)
    if (portalFrame) {
      gsap.fromTo(
        portalFrame,
        {
          scale: 0.62,
          rotateY: -18,
          rotateX: 6,
          borderRadius: "20px"
        },
        {
          scale: 1,
          rotateY: 0,
          rotateX: 0,
          borderRadius: "0px",
          ease: "none",
          scrollTrigger: {
            trigger: "#act-signature",
            pin: "#signatureSticky",
            start: "top top",
            end: "+=1100",
            scrub: 0.6,
            anticipatePin: 1,
            onEnter: () => {
              state.scrollPhase = 6;
              compass?.classList.add("is-hidden-hud");
            },
            onLeave: () => compass?.classList.remove("is-hidden-hud"),
            onEnterBack: () => {
              state.scrollPhase = 6;
              compass?.classList.add("is-hidden-hud");
            },
            onLeaveBack: () => compass?.classList.remove("is-hidden-hud")
          }
        }
      );
    }

    return () => {
      worksScrollTrigger = null;
    };
  });

  // ACT 3A: Emerald Matrix Prism Phase (f_019 -> f_020!)
  ScrollTrigger.create({
    trigger: "#act-emerald",
    start: "top 70%",
    end: "bottom 30%",
    onEnter: () => { state.scrollPhase = 3; },
    onEnterBack: () => { state.scrollPhase = 3; }
  });

  // ACT 3B: Pure Gallery White Black-Box Manifesto + Rainbow Chromatic Wipe (f_021 -> f_026!)
  ScrollTrigger.create({
    trigger: "#act-manifesto",
    start: "top 45%",
    end: "bottom 25%",
    onEnter: () => { state.scrollPhase = 4; },
    onLeave: () => { state.scrollPhase = 5; },
    onEnterBack: () => { state.scrollPhase = 4; },
    onLeaveBack: () => { state.scrollPhase = 3; }
  });

  // Mobile non-pinned works phase detection so 3D prism recedes cleanly behind mobile Coverflow
  mm.add("(max-width: 860px)", () => {
    ScrollTrigger.create({
      trigger: "#act-works",
      start: "top 65%",
      end: "bottom 35%",
      onEnter: () => { state.scrollPhase = 2; },
      onEnterBack: () => { state.scrollPhase = 2; },
      onLeaveBack: () => { state.scrollPhase = 0; }
    });
  });

  // Black-box kinetic text reveal inside Act 3B (vertical slide — zero horizontal left-edge clipping!)
  gsap.from(".m-black-box", {
    y: 22,
    opacity: 0,
    duration: 0.52,
    stagger: 0.11,
    ease: "power3.out",
    scrollTrigger: {
      trigger: "#manifestoBlocks",
      start: "top 92%",
      once: true
    }
  });

  // Chromatic Rainbow Prism Wave Wipe sweeping from White Manifesto into Dark Services (f_026!)
  if (rainbowWipe) {
    ScrollTrigger.create({
      trigger: "#act-manifesto",
      start: "bottom 90%",
      end: "bottom 15%",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        const xPct = -120 + p * 245;
        const op = Math.sin(p * Math.PI) * 0.88;
        rainbowWipe.style.opacity = op.toFixed(3);
        rainbowWipe.style.transform = `translate3d(${xPct.toFixed(1)}%, 0, 0) skewX(-12deg) scale(1.25)`;
      },
      onLeave: () => { rainbowWipe.style.opacity = "0"; },
      onLeaveBack: () => { rainbowWipe.style.opacity = "0"; }
    });
  }

  // ACT 4 Services Phase
  ScrollTrigger.create({
    trigger: "#act-services",
    start: "top 55%",
    end: "bottom 40%",
    onEnter: () => { state.scrollPhase = 5; },
    onEnterBack: () => { state.scrollPhase = 5; }
  });
}

// ============================================================================
// MODALS: PROJECT CASE STUDY & WHATSAPP BOOKING FORM
// ============================================================================
function openProjectModal(work) {
  const modal = document.getElementById("projectModal");
  document.getElementById("pmImg").src = work.image;
  document.getElementById("pmImg").alt = work.title;
  document.getElementById("pmDate").textContent = `${work.date} · ${work.badge}`;
  document.getElementById("pmTitle").textContent = work.title;
  document.getElementById("pmOverview").textContent = work.overview;
  document.getElementById("pmHighlights").innerHTML = work.highlights.map((h) => `<li>${h}</li>`).join("");

  const bookBtn = document.getElementById("pmBookBtn");
  bookBtn.onclick = () => {
    modal.hidden = true;
    openQuoteModal(work.serviceMatch);
  };

  modal.hidden = false;
  playClickChime(620);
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
  modal.hidden = false;
  playClickChime(640);
}

function initModals() {
  const pm = document.getElementById("projectModal");
  const qm = document.getElementById("quoteModal");

  document.getElementById("closeProjectModal").addEventListener("click", () => { pm.hidden = true; });
  document.getElementById("closeQuoteModal").addEventListener("click", () => { qm.hidden = true; });
  pm.addEventListener("click", (e) => { if (e.target === pm) pm.hidden = true; });
  qm.addEventListener("click", (e) => { if (e.target === qm) qm.hidden = true; });

  document.getElementById("openQuoteBtn").addEventListener("click", () => openQuoteModal());
  document.getElementById("servicesQuoteBtn").addEventListener("click", () => openQuoteModal());
  document.getElementById("footerQuoteBtn").addEventListener("click", () => openQuoteModal());

  document.getElementById("quoteForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const name = fd.get("name") || "Client";
    const phone = fd.get("phone") || "";
    const service = fd.get("service") || "Event Planning";
    const date = fd.get("date") || "Flexible";
    const notes = fd.get("notes") || "Please share your best deal package.";

    const msg = encodeURIComponent(
      `Hello RAJ'S EVENTS! I am ${name} (${phone}). Looking for ${service} on ${date}. Details: ${notes}`
    );
    const waUrl = `${CLIENT.whatsappBase}?text=${msg}`;

    qm.hidden = true;
    e.target.reset();
    showToast(`Inquiry ready for ${service} — opening WhatsApp (+91 74116 37807)!`);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      pm.hidden = true;
      qm.hidden = true;
    }
  });
}

function showToast(msg) {
  const el = document.getElementById("toastHud");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove("is-visible"), 3400);
}

// ============================================================================
// BOOTSTRAP
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  initPreloader();
  initWebGLScene();
  initHUDControls();
  initSoundEngine();
  initWorksCoverflow();
  initServicesAndFieldGallery();
  initModals();
  initScrollChoreography();
});

window.addEventListener("load", () => {
  if (window.ScrollTrigger) window.ScrollTrigger.refresh();
});
