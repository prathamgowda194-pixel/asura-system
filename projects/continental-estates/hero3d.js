/**
 * ============================================================================
 * CONTINENTAL ESTATES — INTERACTIVE 3D ESTATE VESSEL STAGE (Three.js ESM)
 * ============================================================================
 * Renders a real-time tactile PBR 3D flagship container that morphs cleanly
 * across all 4 Continental Estates FMCG categories:
 *   - coffee : Matte Espresso Brushed Tin + Hammered Copper Lid
 *   - tea    : Deep Highland Forest-Bronze Caddy + Warm Brass Collar
 *   - honey  : Faceted Hexagonal Crystal-Amber Apothecary Jar (Backlit Core)
 *   - snacks : Roasted Terracotta-Umber Craft Tin + Copper Lid
 * Features procedural 1024x512 embossed Canvas label textures reading
 * "CONTINENTAL ESTATES", warm raking studio key lighting, orbiting harvest
 * motes, and smooth pointer drag-to-orbit inspection.
 */

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.168.0/build/three.module.js';

const VESSEL_PRESETS = {
  coffee: {
    title: 'COORG ARABICA',
    subtitle: 'SINGLE-ESTATE ROAST · 1,420M',
    batch: 'LOT CE-CF-01 · 250G',
    bodyColor: 0x171411,
    bodyRoughness: 0.36,
    bodyMetalness: 0.58,
    lidColor: 0xc87a32,
    lidRoughness: 0.24,
    lidMetalness: 0.88,
    labelBg: '#F4EDE0',
    labelInk: '#1A1612',
    labelAccent: '#965319',
    keyColor: 0xffc78a,
    rimColor: 0xe0984b,
    shape: 'cylinder',
    scaleY: 1.0,
    radius: 0.92
  },
  tea: {
    title: 'NILGIRI FROST',
    subtitle: 'WHOLE-LEAF FIRST FLUSH · 2,100M',
    batch: 'LOT CE-TE-04 · 150G',
    bodyColor: 0x16241d,
    bodyRoughness: 0.32,
    bodyMetalness: 0.64,
    lidColor: 0xd4a459,
    lidRoughness: 0.22,
    lidMetalness: 0.9,
    labelBg: '#EFE9DC',
    labelInk: '#141D18',
    labelAccent: '#3C6B4F',
    keyColor: 0xffd59e,
    rimColor: 0x89c49e,
    shape: 'cylinder',
    scaleY: 1.08,
    radius: 0.84
  },
  honey: {
    title: 'FOREST HONEY',
    subtitle: 'RAW WESTERN GHATS · UNFILTERED',
    batch: 'LOT CE-HN-09 · 350G',
    bodyColor: 0xc97316,
    bodyRoughness: 0.12,
    bodyMetalness: 0.08,
    lidColor: 0x261f1a,
    lidRoughness: 0.35,
    lidMetalness: 0.72,
    labelBg: '#F7F0E3',
    labelInk: '#1C1610',
    labelAccent: '#B86416',
    keyColor: 0xffcf73,
    rimColor: 0xffa62b,
    shape: 'hexjar',
    scaleY: 0.94,
    radius: 0.94
  },
  snacks: {
    title: 'MALABAR CASHEW',
    subtitle: 'BLACK PEPPER ROAST · SMALL BATCH',
    batch: 'LOT CE-SN-02 · 200G',
    bodyColor: 0x3b2218,
    bodyRoughness: 0.42,
    bodyMetalness: 0.46,
    lidColor: 0xc97b38,
    lidRoughness: 0.26,
    lidMetalness: 0.85,
    labelBg: '#F4EBE0',
    labelInk: '#211510',
    labelAccent: '#9A431D',
    keyColor: 0xffbe7d,
    rimColor: 0xe38443,
    shape: 'cylinder',
    scaleY: 0.86,
    radius: 1.02
  }
};

function makeLabelTexture(preset) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d');

  // Warm cotton paper base
  ctx.fillStyle = preset.labelBg;
  ctx.fillRect(0, 0, c.width, c.height);

  // Fine tactile paper grain
  for (let i = 0; i < 4200; i++) {
    const x = (i * 197.3) % c.width;
    const y = (i * 89.7) % c.height;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(26,22,18,0.025)' : 'rgba(255,255,255,0.05)';
    ctx.fillRect(x, y, 2, 2);
  }

  // Top & Bottom hairline rules
  ctx.fillStyle = preset.labelAccent;
  ctx.fillRect(0, 26, c.width, 3);
  ctx.fillRect(0, c.height - 29, c.width, 3);

  ctx.strokeStyle = 'rgba(26,22,18,0.18)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(48, 52, c.width - 96, c.height - 104);

  // Center emblem on front face (center x = 512)
  ctx.textAlign = 'center';
  ctx.fillStyle = preset.labelAccent;
  ctx.font = '500 18px "IBM Plex Mono", monospace';
  ctx.fillText('SINGLE-ORIGIN HARVEST · TRENDING STREAMS', 512, 118);

  ctx.fillStyle = preset.labelInk;
  ctx.font = 'italic 500 62px "EB Garamond", Georgia, serif';
  ctx.fillText('Continental Estates', 512, 212);

  // Divider diamond
  ctx.fillStyle = preset.labelAccent;
  ctx.fillRect(412, 240, 200, 2);

  ctx.fillStyle = preset.labelInk;
  ctx.font = '600 34px "Familjen Grotesk", "Switzer", sans-serif';
  ctx.fillText(preset.title, 512, 304);

  ctx.fillStyle = 'rgba(26,22,18,0.68)';
  ctx.font = '500 19px "IBM Plex Mono", monospace';
  ctx.fillText(preset.subtitle, 512, 352);

  ctx.fillStyle = preset.labelAccent;
  ctx.font = '500 16px "IBM Plex Mono", monospace';
  ctx.fillText(preset.batch, 512, 412);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function initEstateHero3D(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return { setCategory: () => {} };

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return { setCategory: () => {} };
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
  camera.position.set(0, 0.28, 6.25);
  camera.lookAt(0, -0.05, 0);

  // Named Directional Studio Lighting (Warm Raking Morning Key + Rim Backlight)
  const ambient = new THREE.AmbientLight(0xfff1dc, 0.55);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xffc78a, 2.7);
  keyLight.position.set(-3.4, 3.8, 4.2);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(0xe0984b, 6.2, 16);
  rimLight.position.set(2.8, 1.4, -2.2);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight(0xd9c7b2, 0.85);
  fillLight.position.set(3.2, -1.6, 2.5);
  scene.add(fillLight);

  // Architectural Basalt Pedestal Disc
  const pedestalGroup = new THREE.Group();
  const plinthGeo = new THREE.CylinderGeometry(1.58, 1.72, 0.24, 64);
  const plinthMat = new THREE.MeshStandardMaterial({
    color: 0x161310,
    roughness: 0.78,
    metalness: 0.14
  });
  const plinth = new THREE.Mesh(plinthGeo, plinthMat);
  plinth.position.y = -1.32;
  pedestalGroup.add(plinth);

  const brassRingGeo = new THREE.TorusGeometry(1.59, 0.016, 16, 96);
  const brassRingMat = new THREE.MeshStandardMaterial({
    color: 0xd98c3e,
    roughness: 0.28,
    metalness: 0.9
  });
  const brassRing = new THREE.Mesh(brassRingGeo, brassRingMat);
  brassRing.rotation.x = Math.PI / 2;
  brassRing.position.y = -1.2;
  pedestalGroup.add(brassRing);
  pedestalGroup.position.y = -0.18;
  scene.add(pedestalGroup);

  // Vessel Root Group
  const vesselGroup = new THREE.Group();
  vesselGroup.position.y = -0.14;
  scene.add(vesselGroup);

  // Reusable Sub-Meshes: Cylinder Tin vs Hexagonal Honey Jar
  const cylBodyMat = new THREE.MeshStandardMaterial({ color: 0x171411, roughness: 0.36, metalness: 0.58 });
  const cylBody = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.92, 2.22, 64), cylBodyMat);
  vesselGroup.add(cylBody);

  const hexGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xd98218,
    emissive: 0x5c2b04,
    emissiveIntensity: 0.42,
    roughness: 0.1,
    metalness: 0.05,
    transmission: 0.35,
    thickness: 1.2,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08
  });
  const hexJar = new THREE.Mesh(new THREE.CylinderGeometry(0.96, 0.96, 2.02, 6), hexGlassMat);
  hexJar.visible = false;
  vesselGroup.add(hexJar);

  // Inner backlit amber core for honey jar
  const honeyCore = new THREE.Mesh(
    new THREE.CylinderGeometry(0.76, 0.76, 1.72, 24),
    new THREE.MeshStandardMaterial({ color: 0xf0a030, emissive: 0xd47812, emissiveIntensity: 0.65, roughness: 0.25 })
  );
  honeyCore.visible = false;
  vesselGroup.add(honeyCore);

  // Brushed Copper / Dark Bronze Lid
  const lidMat = new THREE.MeshStandardMaterial({ color: 0xc87a32, roughness: 0.24, metalness: 0.88 });
  const lidMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.94, 0.94, 0.36, 64), lidMat);
  lidMesh.position.y = 1.22;
  vesselGroup.add(lidMesh);

  const lidBevel = new THREE.Mesh(new THREE.TorusGeometry(0.93, 0.025, 16, 64), lidMat);
  lidBevel.rotation.x = Math.PI / 2;
  lidBevel.position.y = 1.39;
  vesselGroup.add(lidBevel);

  // Embossed Parchment Label Wrap
  const labelMat = new THREE.MeshStandardMaterial({
    map: makeLabelTexture(VESSEL_PRESETS.coffee),
    roughness: 0.68,
    metalness: 0.04
  });
  const labelMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.935, 0.935, 1.18, 64, 1, true), labelMat);
  labelMesh.position.y = -0.04;
  labelMesh.rotation.y = Math.PI;
  vesselGroup.add(labelMesh);

  const hexLabelMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.972, 0.972, 1.06, 6, 1, true), labelMat);
  hexLabelMesh.position.y = -0.06;
  hexLabelMesh.rotation.y = Math.PI;
  hexLabelMesh.visible = false;
  vesselGroup.add(hexLabelMesh);

  // Orbiting Golden Harvest Motes
  const particleCount = 68;
  const pPos = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    const ang = (i / particleCount) * Math.PI * 2;
    const rad = 1.55 + ((i * 37) % 100) / 85;
    pPos[i * 3] = Math.cos(ang) * rad;
    pPos[i * 3 + 1] = (((i * 53) % 100) / 100 - 0.5) * 2.6;
    pPos[i * 3 + 2] = Math.sin(ang) * rad;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0xe6a85c,
    size: 0.036,
    transparent: true,
    opacity: 0.65
  });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  // Responsive Resize
  function resize() {
    const parent = canvas.parentElement;
    if (!parent) return;
    const w = Math.max(240, parent.clientWidth);
    const h = Math.max(260, parent.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  // Pointer Drag-to-Orbit & Parallax
  let dragging = false;
  let lastX = 0;
  let targetRotY = -0.08;
  let currentRotY = -0.08;
  let targetTiltX = 0.08;
  let currentTiltX = 0.08;
  let targetScaleY = 1.0;
  let currentScaleY = 1.0;

  canvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    lastX = e.clientX;
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    targetTiltX = 0.08 + ny * 0.22;
    if (dragging) {
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      targetRotY += dx * 0.012;
    }
  });

  const endDrag = () => { dragging = false; };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  // Category Switcher with Smooth Scale & Label Morph
  const labelCache = {};
  function setCategory(catKey) {
    const preset = VESSEL_PRESETS[catKey] || VESSEL_PRESETS.coffee;
    if (!labelCache[catKey]) {
      labelCache[catKey] = makeLabelTexture(preset);
    }
    labelMat.map = labelCache[catKey];
    labelMat.needsUpdate = true;

    const isHoney = preset.shape === 'hexjar';
    cylBody.visible = !isHoney;
    labelMesh.visible = !isHoney;
    hexJar.visible = isHoney;
    honeyCore.visible = isHoney;
    hexLabelMesh.visible = isHoney;

    cylBodyMat.color.setHex(preset.bodyColor);
    cylBodyMat.roughness = preset.bodyRoughness;
    cylBodyMat.metalness = preset.bodyMetalness;

    lidMat.color.setHex(preset.lidColor);
    lidMat.roughness = preset.lidRoughness;
    lidMat.metalness = preset.lidMetalness;

    keyLight.color.setHex(preset.keyColor);
    rimLight.color.setHex(preset.rimColor);
    pMat.color.setHex(preset.rimColor);

    targetScaleY = preset.scaleY;
    // Settle gently toward front-facing label on switch
    targetRotY = -0.08;
  }

  // Visibility Guard
  let inView = true;
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      inView = entries[0] ? entries[0].isIntersecting : true;
    }, { threshold: 0.02 });
    io.observe(canvas);
  }

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    if (!inView || document.hidden) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;

    if (!dragging) {
      targetRotY = -0.08 + Math.sin(t * 0.55) * 0.32;
    }
    currentRotY += (targetRotY - currentRotY) * 0.08;
    currentTiltX += (targetTiltX - currentTiltX) * 0.08;
    currentScaleY += (targetScaleY - currentScaleY) * 0.09;

    vesselGroup.rotation.y = currentRotY;
    vesselGroup.rotation.x = currentTiltX;
    vesselGroup.position.y = -0.14 + Math.sin(t * 1.45) * 0.05;
    vesselGroup.scale.set(1, currentScaleY, 1);

    particles.rotation.y = t * 0.09;
    particles.rotation.x = Math.sin(t * 0.3) * 0.06;

    renderer.render(scene, camera);
  }
  animate();

  return { setCategory };
}
