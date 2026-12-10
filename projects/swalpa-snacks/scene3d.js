/**
 * ============================================================================
 * SWALPA SNACKS — THREE.JS WEBGL 3D SCROLL-ANIMATED PRODUCT ENGINE
 * ============================================================================
 * - Parametric sculpted gusseted stand-up pouch geometry (SUPRA-Tex PBR mapped)
 * - Real Swalpa Snacks front artwork + procedural Bengaluru craft back label
 * - Real transparent floating Chakli, Kodubale & Guntur Chilli 3D planes
 * - 180 floating spice/sesame particles synced to cursor & Lenis scroll velocity
 * - Scene A: Hero Interactive 360° Drag + Scroll-Scrubbed Showcase (#hero3dCanvas)
 * - Scene B: 5-Flavor Scroll-Scrubbed 3D Orbit Carousel (#orbit3dCanvas)
 */

import * as THREE from 'https://esm.sh/three@0.164.1';

const ASSET_BASE = '/projects/swalpa-snacks/assets';

const FLAVORS = [
  {
    key: 'chakli',
    productId: 'chakli',
    name: 'Swalpa Chakli',
    foilColor: 0xc91b22,
    lightColor: 0xff3d44,
    haloCss: 'radial-gradient(circle, rgba(242,183,5,0.28) 0%, rgba(217,32,39,0.24) 45%, transparent 72%)',
    albedo: `${ASSET_BASE}/textures/pouch_chakli_albedo.jpg`,
    kannada: 'ಚಕ್ಕುಲಿ',
    badge: 'NO PALM OIL · 120g'
  },
  {
    key: 'periperi',
    productId: 'periperi',
    name: 'Swalpa Peri Peri Chakli',
    foilColor: 0x7a0c23,
    lightColor: 0xe61c46,
    haloCss: 'radial-gradient(circle, rgba(230,28,70,0.3) 0%, rgba(124,11,35,0.28) 48%, transparent 74%)',
    albedo: `${ASSET_BASE}/textures/pouch_periperi_albedo.jpg`,
    kannada: 'ಪೆರಿ ಪೆರಿ ಚಕ್ಲಿ',
    badge: 'SPICY CRUNCH · 120g'
  },
  {
    key: 'kodubale',
    productId: 'kodubale',
    name: 'Swalpa Kodubale',
    foilColor: 0x0d7a32,
    lightColor: 0x22c55e,
    haloCss: 'radial-gradient(circle, rgba(242,183,5,0.24) 0%, rgba(14,124,53,0.28) 48%, transparent 74%)',
    albedo: `${ASSET_BASE}/textures/pouch_kodubale_albedo.jpg`,
    kannada: 'ಕೊಡುಬಳೆ',
    badge: 'SPICED RINGS · 120g'
  },
  {
    key: 'nippattu',
    productId: 'nippattu',
    name: 'Swalpa Nippattu',
    foilColor: 0xe8b600,
    lightColor: 0xfacc15,
    haloCss: 'radial-gradient(circle, rgba(250,204,21,0.32) 0%, rgba(217,119,6,0.22) 48%, transparent 74%)',
    albedo: `${ASSET_BASE}/textures/pouch_nippattu_albedo.jpg`,
    kannada: 'ನಿಪ್ಪಟ್ಟು',
    badge: 'PEANUT CRISP · 120g'
  },
  {
    key: 'muruku',
    productId: 'muruku',
    name: 'Swalpa Butter Muruku',
    foilColor: 0xd84812,
    lightColor: 0xf97316,
    haloCss: 'radial-gradient(circle, rgba(249,115,22,0.3) 0%, rgba(216,72,18,0.24) 48%, transparent 74%)',
    albedo: `${ASSET_BASE}/textures/pouch_muruku_albedo.jpg`,
    kannada: 'ಬೆಣ್ಣೆ ಮುರುಕು',
    badge: 'REAL BUTTER · 120g'
  }
];

/**
 * Parametric Sculpted Gusseted Stand-Up Snack Pouch Geometry (Doypack)
 * Sculpts realistic pinched top heat-seal, zip-lock rib, plump pillow belly,
 * and standing bottom gusset taper with crisp front/back UVs.
 */
function createStandupPouchGeometry(w = 1.64, h = 2.18, d = 0.52) {
  const geo = new THREE.BoxGeometry(w, h, d, 26, 36, 8);
  const pos = geo.attributes.position;
  const halfW = w * 0.5;
  const halfH = h * 0.5;
  const halfD = d * 0.5;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const nx = x / halfW; // -1 .. 1
    const ny = y / halfH; // -1 (bottom) .. +1 (top)
    const nz = z / halfD; // -1 .. 1

    // Slight trapezoidal widening toward base like a real stand-up pouch
    const widthScale = 1.0 - ny * 0.045;
    x *= widthScale;

    // Thickness profile along vertical axis:
    // Pinched thin at top seal (ny > 0.72), plump in belly, standing base near bottom
    let zProfile;
    if (ny > 0.76) {
      zProfile = 0.085; // crisp flat heat-sealed header
    } else if (ny > 0.66) {
      const t = (0.76 - ny) / 0.10;
      zProfile = 0.085 + t * 0.34;
    } else {
      // Smooth filled-pouch pillow contour peaking near lower-middle
      const bell = Math.cos(((ny + 0.14) / 1.05) * Math.PI * 0.52);
      zProfile = 0.24 + Math.max(0, bell) * 0.88;
    }

    // Pinch left & right heat-seal crimps smoothly toward edges
    const edgeFalloff = Math.cos(Math.min(1, Math.abs(nx)) * Math.PI * 0.48);
    const edgeScale = 0.10 + edgeFalloff * 0.90;

    // Raised horizontal zip-lock ridge around ny = 0.72..0.75
    let zipRidge = 0;
    if (Math.abs(ny - 0.735) < 0.022 && Math.abs(nx) < 0.92) {
      zipRidge = Math.cos(((ny - 0.735) / 0.022) * Math.PI * 0.5) * 0.024;
    }

    // Soft bottom gusset curve
    if (ny < -0.92) {
      const bt = (-0.92 - ny) / 0.08;
      y += bt * Math.abs(nx) * 0.04;
    }

    z = z * zProfile * edgeScale + Math.sign(nz || 1) * zipRidge;
    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Generates an authentic back-of-pouch canvas texture matching each flavor's foil color
 * so 360-degree spins look genuinely packaged from every angle.
 */
function createBackLabelTexture(flavor) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 680;
  const ctx = canvas.getContext('2d');

  const hex = '#' + flavor.foilColor.toString(16).padStart(6, '0');
  ctx.fillStyle = hex;
  ctx.fillRect(0, 0, 512, 680);

  // Subtle foil sheen gradient
  const grad = ctx.createLinearGradient(0, 0, 512, 680);
  grad.addColorStop(0, 'rgba(255,255,255,0.12)');
  grad.addColorStop(0.5, 'rgba(0,0,0,0.04)');
  grad.addColorStop(1, 'rgba(0,0,0,0.22)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 680);

  // Top zip-lock horizontal lines
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(20, 78);
  ctx.lineTo(492, 78);
  ctx.moveTo(20, 88);
  ctx.lineTo(492, 88);
  ctx.stroke();

  // Brand crest
  ctx.strokeStyle = 'rgba(255,255,255,0.92)';
  ctx.lineWidth = 4;
  ctx.strokeRect(172, 122, 168, 78);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 30px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SWALPA', 256, 158);
  ctx.fillText('SNACKS', 256, 188);

  // Story block
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('MADE THE SWALPA WAY', 256, 250);

  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.font = '500 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Small-batch Karnataka savouries', 256, 286);
  ctx.fillText('crafted fresh in Bengaluru.', 256, 312);

  // Clean-label cream card
  ctx.fillStyle = 'rgba(250, 245, 237, 0.96)';
  ctx.beginPath();
  ctx.roundRect(54, 354, 404, 178, 18);
  ctx.fill();

  ctx.fillStyle = '#161C24';
  ctx.font = '800 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('CLEAN LABEL PROMISE', 256, 392);
  ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#3E4856';
  ctx.fillText('• Zero Palm Oil   • Zero Preservatives', 256, 428);
  ctx.fillText('• Zero Artificial Colours', 256, 456);
  ctx.fillText('• Best Enjoyed Fresh (15-Day Shelf Life)', 256, 484);
  ctx.fillStyle = '#D92027';
  ctx.font = '700 16px "IBM Plex Mono", monospace';
  ctx.fillText(`NET WT: 120g  |  ${flavor.badge}`, 256, 514);

  // Footer barcode vibe
  ctx.fillStyle = 'rgba(255,255,255,0.82)';
  ctx.font = '600 15px "IBM Plex Mono", monospace';
  ctx.fillText('BENGALURU · KARNATAKA · INDIA', 256, 588);
  ctx.fillText('SWALPASNACKS.COM', 256, 616);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Generates a lightweight softbox studio environment texture via PMREM
 * so pouch foil highlights catch soft studio light strips.
 */
function createStudioEnv(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0c1828);

  const softboxMat1 = new THREE.MeshBasicMaterial({ color: 0xfff6e5 });
  const softboxMat2 = new THREE.MeshBasicMaterial({ color: 0xffd2b8 });
  const softboxMat3 = new THREE.MeshBasicMaterial({ color: 0x9ec5ff });

  const box1 = new THREE.Mesh(new THREE.PlaneGeometry(8, 12), softboxMat1);
  box1.position.set(6, 5, 6);
  box1.lookAt(0, 0, 0);
  envScene.add(box1);

  const box2 = new THREE.Mesh(new THREE.PlaneGeometry(8, 10), softboxMat2);
  box2.position.set(-7, 2, 4);
  box2.lookAt(0, 0, 0);
  envScene.add(box2);

  const box3 = new THREE.Mesh(new THREE.PlaneGeometry(10, 6), softboxMat3);
  box3.position.set(0, 8, -6);
  box3.lookAt(0, 0, 0);
  envScene.add(box3);

  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return rt.texture;
}

function buildPouchMaterials(flavor, texLoader, roughMap, bumpMap) {
  const frontTex = texLoader.load(flavor.albedo);
  frontTex.colorSpace = THREE.SRGBColorSpace;
  frontTex.anisotropy = 8;

  const backTex = createBackLabelTexture(flavor);

  const sideMat = new THREE.MeshPhysicalMaterial({
    color: flavor.foilColor,
    roughness: 0.34,
    metalness: 0.22,
    clearcoat: 0.35,
    clearcoatRoughness: 0.28,
    roughnessMap: roughMap
  });

  const frontMat = new THREE.MeshPhysicalMaterial({
    map: frontTex,
    roughness: 0.42,
    metalness: 0.10,
    clearcoat: 0.32,
    clearcoatRoughness: 0.25,
    roughnessMap: roughMap,
    bumpMap: bumpMap,
    bumpScale: 0.022
  });

  const backMat = new THREE.MeshPhysicalMaterial({
    map: backTex,
    roughness: 0.44,
    metalness: 0.12,
    clearcoat: 0.28,
    roughnessMap: roughMap,
    bumpMap: bumpMap,
    bumpScale: 0.018
  });

  // BoxGeometry material order: +x, -x, +y, -y, +z (front), -z (back)
  return [sideMat, sideMat, sideMat, sideMat, frontMat, backMat];
}

function createFloatingSprite(tex, size = 0.72) {
  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    alphaTest: 0.06,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(size, size), mat);
  return mesh;
}

function createSpiceParticles(count = 160) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = [
    new THREE.Color(0xf4b942), // golden sesame
    new THREE.Color(0xec3338), // guntur chili flake
    new THREE.Color(0xffe7a8), // crisp crumb
    new THREE.Color(0x289948)  // curry leaf hint
  ];

  for (let i = 0; i < count; i++) {
    const r = 1.6 + Math.random() * 2.9;
    const theta = Math.random() * Math.PI * 2;
    const y = (Math.random() - 0.5) * 4.4;
    positions[i * 3] = Math.cos(theta) * r;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = Math.sin(theta) * r * 0.75 - 0.3;

    const c = palette[i % palette.length];
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const mat = new THREE.PointsMaterial({
    size: 0.055,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    sizeAttenuation: true
  });

  return new THREE.Points(geo, mat);
}

/* ============================================================================
   SCENE A — HERO 3D INTERACTIVE POUCH + ORBITING MACRO SNACKS + SCROLL SCRUB
   ============================================================================ */
function initHero3D(texLoader, roughMap, bumpMap, sprites) {
  const canvas = document.getElementById('hero3dCanvas');
  if (!canvas) return null;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  } catch (err) {
    console.warn('Hero WebGL unavailable, keeping studio fallback:', err);
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  scene.environment = createStudioEnv(renderer);

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
  camera.position.set(0, 0.05, 5.15);

  // Studio Three-Point + Accent Lighting
  scene.add(new THREE.AmbientLight(0xfff4e6, 0.9));

  const keyLight = new THREE.DirectionalLight(0xfff6ea, 1.9);
  keyLight.position.set(3.5, 4.2, 5.0);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xa3c8ff, 0.85);
  fillLight.position.set(-4.2, 1.5, 3.0);
  scene.add(fillLight);

  const rimLight = new THREE.PointLight(0xff3d44, 2.8, 12);
  rimLight.position.set(2.4, -1.2, -1.8);
  scene.add(rimLight);

  const warmUnderLight = new THREE.PointLight(0xf2b705, 1.4, 9);
  warmUnderLight.position.set(-1.8, -2.0, 2.2);
  scene.add(warmUnderLight);

  // Main Sculpted Pouch
  const pouchGeo = createStandupPouchGeometry(1.68, 2.24, 0.54);
  const flavorMatCache = {};
  FLAVORS.forEach((f) => {
    flavorMatCache[f.key] = buildPouchMaterials(f, texLoader, roughMap, bumpMap);
  });

  const heroGroup = new THREE.Group();
  const pouchMesh = new THREE.Mesh(pouchGeo, flavorMatCache.chakli);
  heroGroup.add(pouchMesh);
  scene.add(heroGroup);

  // Orbiting real transparent macro snacks around the 3D pouch!
  const orbitersGroup = new THREE.Group();
  const orbiterConfigs = [
    { tex: sprites.chakli, size: 1.02, radius: 1.52, angle: 0.45, y: 0.68, zBias: 0.35, speed: 0.42 },
    { tex: sprites.kodubale, size: 0.82, radius: 1.55, angle: 2.55, y: -0.58, zBias: 0.25, speed: 0.36 },
    { tex: sprites.chilli, size: 0.78, radius: 1.62, angle: 4.35, y: 0.32, zBias: -0.22, speed: 0.31 },
    { tex: sprites.chakli, size: 0.66, radius: 1.72, angle: 5.45, y: -0.78, zBias: -0.35, speed: 0.48 },
    { tex: sprites.kodubale, size: 0.62, radius: 1.44, angle: 1.45, y: 0.96, zBias: -0.3, speed: 0.38 }
  ];

  const orbiters = orbiterConfigs.map((cfg) => {
    const mesh = createFloatingSprite(cfg.tex, cfg.size);
    orbitersGroup.add(mesh);
    return { mesh, cfg };
  });
  scene.add(orbitersGroup);

  // Floating golden spice & sesame particle field
  const particles = createSpiceParticles(180);
  scene.add(particles);

  // Hide static fallback once WebGL is live
  const fallback = document.getElementById('hero3dFallback');
  if (fallback) fallback.classList.add('is-hidden');

  // Interaction state: drag spin + pointer parallax + scroll scrub + flavor flip
  let isDragging = false;
  let lastX = 0;
  let lastY = 0;
  let dragRotY = -0.22;
  let dragRotX = 0.06;
  let targetDragRotY = -0.22;
  let targetDragRotX = 0.06;
  let pointerX = 0;
  let pointerY = 0;
  let scrollProgress = 0;
  let scrollVelocity = 0;
  let spinImpulse = 0;
  let activeFlavorKey = 'chakli';
  let isVisible = true;

  const wrap = canvas.parentElement;

  function onPointerDown(e) {
    isDragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
  }
  function onPointerMove(e) {
    const rect = wrap.getBoundingClientRect();
    pointerX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    pointerY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    if (isDragging) {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      targetDragRotY += dx * 0.012;
      targetDragRotX = Math.max(-0.45, Math.min(0.45, targetDragRotX + dy * 0.008));
      lastX = e.clientX;
      lastY = e.clientY;
    }
  }
  function onPointerUp() { isDragging = false; }

  wrap.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerup', onPointerUp);

  function resize() {
    const w = wrap.clientWidth || 520;
    const h = wrap.clientHeight || 500;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  const io = new IntersectionObserver((entries) => {
    isVisible = entries[0].isIntersecting;
  }, { threshold: 0.02 });
  io.observe(wrap);

  // Public API for Flavor Switcher
  window.setHero3DFlavor = function (key) {
    const fl = FLAVORS.find((f) => f.key === key);
    if (!fl || !flavorMatCache[key]) return;
    activeFlavorKey = key;
    pouchMesh.material = flavorMatCache[key];
    rimLight.color.setHex(fl.lightColor);
    spinImpulse = Math.PI * 2; // joyful full 360° flip on flavor switch!
    const halo = document.getElementById('hero3dHalo');
    if (halo) halo.style.background = fl.haloCss;
  };

  window.getHero3DFlavor = () => activeFlavorKey;

  window.setHero3DScroll = function (progress, velocity = 0) {
    scrollProgress = Math.max(0, Math.min(1, progress));
    scrollVelocity = velocity;
  };

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    if (!isVisible) return;

    const dt = Math.min(0.05, clock.getDelta());
    const t = clock.getElapsedTime();

    // Decay flavor switch 360° impulse smoothly
    if (Math.abs(spinImpulse) > 0.002) {
      const step = spinImpulse * Math.min(1, dt * 6.5);
      targetDragRotY += step;
      spinImpulse -= step;
    } else if (!isDragging) {
      // Gentle living showcase sway
      targetDragRotY += Math.sin(t * 0.55) * 0.0012;
    }

    dragRotY += (targetDragRotY - dragRotY) * 0.09;
    dragRotX += (targetDragRotX - dragRotX) * 0.09;

    // Combine drag rotation + pointer look + GSAP scroll-scrub choreography
    heroGroup.rotation.y = dragRotY + pointerX * 0.22 + scrollProgress * Math.PI * 1.15;
    heroGroup.rotation.x = dragRotX + pointerY * 0.12 - scrollProgress * 0.28;
    heroGroup.rotation.z = -0.04 + Math.sin(t * 1.1) * 0.025 + scrollProgress * 0.14;
    heroGroup.position.y = Math.sin(t * 1.65) * 0.085 - scrollProgress * 0.35;

    const scaleBoost = 1.0 + scrollProgress * 0.12;
    heroGroup.scale.setScalar(scaleBoost);

    // Orbit real transparent Chakli / Kodubale / Chilli sprites in 3D depth
    const spread = 1.0 + scrollProgress * 0.45;
    orbiters.forEach(({ mesh, cfg }, idx) => {
      const a = cfg.angle + t * cfg.speed + scrollProgress * 1.4;
      mesh.position.x = Math.cos(a) * cfg.radius * spread + pointerX * 0.18 * (idx % 2 === 0 ? 1 : -1);
      mesh.position.y = cfg.y + Math.sin(t * 1.4 + idx * 1.7) * 0.12 + scrollProgress * (idx % 2 === 0 ? 0.35 : -0.25);
      mesh.position.z = Math.sin(a) * 0.95 + cfg.zBias;
      mesh.rotation.z = Math.sin(t * 0.9 + idx) * 0.38 + scrollProgress * 0.8;
      mesh.lookAt(camera.position);
    });

    // Spice particles react to Lenis scroll velocity
    particles.rotation.y = t * 0.08 + scrollProgress * 0.9;
    particles.rotation.x = pointerY * 0.15 + Math.max(-0.5, Math.min(0.5, scrollVelocity * 0.004));

    renderer.render(scene, camera);
  }
  animate();

  return { scene, camera, renderer };
}

/* ============================================================================
   SCENE B — 5-FLAVOR SCROLL-SCRUBBED 3D ORBIT CAROUSEL (#orbit3dCanvas)
   ============================================================================ */
function initOrbit3D(texLoader, roughMap, bumpMap, sprites) {
  const canvas = document.getElementById('orbit3dCanvas');
  if (!canvas) return null;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  } catch (err) {
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  const scene = new THREE.Scene();
  scene.environment = createStudioEnv(renderer);

  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 45);
  camera.position.set(0, 0.22, 6.85);
  camera.lookAt(0, 0, 0);

  scene.add(new THREE.AmbientLight(0xfff3e2, 0.92));

  const key = new THREE.DirectionalLight(0xfff6eb, 1.85);
  key.position.set(3, 5, 6);
  scene.add(key);

  const accentSpot = new THREE.PointLight(0xff3d44, 3.2, 14);
  accentSpot.position.set(0, 1.8, 3.5);
  scene.add(accentSpot);

  const ringGroup = new THREE.Group();
  scene.add(ringGroup);

  const pouchGeo = createStandupPouchGeometry(1.32, 1.76, 0.42);
  const radius = 2.25;
  const pouchNodes = [];

  FLAVORS.forEach((f, idx) => {
    const angle = (idx / FLAVORS.length) * Math.PI * 2;
    const mats = buildPouchMaterials(f, texLoader, roughMap, bumpMap);
    const mesh = new THREE.Mesh(pouchGeo, mats);
    mesh.position.set(Math.sin(angle) * radius, 0, Math.cos(angle) * radius);
    mesh.rotation.y = angle;
    ringGroup.add(mesh);
    pouchNodes.push({ mesh, flavor: f, baseAngle: angle });
  });

  // Central floating golden Chakli + spice ring
  const centerChakli = createFloatingSprite(sprites.chakli, 1.08);
  centerChakli.position.set(0, 0.15, 0);
  scene.add(centerChakli);

  const dust = createSpiceParticles(110);
  scene.add(dust);

  let activeIdx = 0;
  let targetRingAngle = 0;
  let currentRingAngle = 0;
  let isVisible = false;

  const wrap = canvas.parentElement;
  function resize() {
    const w = wrap.clientWidth || 560;
    const h = wrap.clientHeight || 480;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  const io = new IntersectionObserver((entries) => {
    isVisible = entries[0].isIntersecting;
  }, { threshold: 0.02 });
  io.observe(wrap);

  function notifyFlavor(idx) {
    const normalized = ((idx % FLAVORS.length) + FLAVORS.length) % FLAVORS.length;
    if (normalized === activeIdx && arguments[1] !== true) return;
    activeIdx = normalized;
    const fl = FLAVORS[activeIdx];
    accentSpot.color.setHex(fl.lightColor);
    if (typeof window.onOrbitFlavorChange === 'function') {
      window.onOrbitFlavorChange(fl.key, activeIdx, FLAVORS.length);
    }
  }

  window.setOrbit3DIndex = function (idx) {
    const normalized = ((idx % FLAVORS.length) + FLAVORS.length) % FLAVORS.length;
    targetRingAngle = -(normalized / FLAVORS.length) * Math.PI * 2;
    notifyFlavor(normalized, true);
  };

  window.stepOrbit3D = function (delta) {
    const next = activeIdx + delta;
    const normalized = ((next % FLAVORS.length) + FLAVORS.length) % FLAVORS.length;
    targetRingAngle -= (delta / FLAVORS.length) * Math.PI * 2;
    notifyFlavor(normalized, true);
  };

  window.setOrbit3DScroll = function (progress) {
    const p = Math.max(0, Math.min(0.999, progress));
    const idx = Math.floor(p * FLAVORS.length);
    targetRingAngle = -(idx / FLAVORS.length) * Math.PI * 2;
    notifyFlavor(idx);
  };

  notifyFlavor(0, true);

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    if (!isVisible) return;

    const t = clock.getElapsedTime();
    currentRingAngle += (targetRingAngle - currentRingAngle) * 0.085;
    ringGroup.rotation.y = currentRingAngle;

    pouchNodes.forEach(({ mesh }, idx) => {
      const isFront = idx === activeIdx;
      const targetScale = isFront ? 1.15 : 0.86;
      mesh.scale.x += (targetScale - mesh.scale.x) * 0.09;
      mesh.scale.y = mesh.scale.x;
      mesh.scale.z = mesh.scale.x;
      mesh.position.y = Math.sin(t * 1.8 + idx * 1.3) * 0.08 + (isFront ? 0.14 : -0.06);
    });

    centerChakli.rotation.z = t * 0.45;
    centerChakli.position.y = 0.12 + Math.sin(t * 1.4) * 0.1;
    dust.rotation.y = -t * 0.09;

    renderer.render(scene, camera);
  }
  animate();

  return { scene, camera, renderer };
}

/* ============================================================================
   BOOT BOTH 3D WEBGL SCENES
   ============================================================================ */
function boot3DScenes() {
  const texLoader = new THREE.TextureLoader();
  const roughMap = texLoader.load(`${ASSET_BASE}/textures/pouch_foil_roughness.png`);
  const bumpMap = texLoader.load(`${ASSET_BASE}/textures/pouch_foil_bump.png`);

  const sprites = {
    chakli: texLoader.load(`${ASSET_BASE}/sprites/chakli-sprite.png`),
    kodubale: texLoader.load(`${ASSET_BASE}/sprites/kodubale-sprite.png`),
    chilli: texLoader.load(`${ASSET_BASE}/sprites/chilli-sprite.png`)
  };
  Object.values(sprites).forEach((s) => { s.colorSpace = THREE.SRGBColorSpace; });

  initHero3D(texLoader, roughMap, bumpMap, sprites);
  initOrbit3D(texLoader, roughMap, bumpMap, sprites);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot3DScenes);
} else {
  boot3DScenes();
}
