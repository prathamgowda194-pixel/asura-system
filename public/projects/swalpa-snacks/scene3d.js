/**
 * ============================================================================
 * SWALPA SNACKS — STUDIO-LIT 3D HERO ENGINE (ZERO NEON SLOP)
 * ============================================================================
 * - Matte-satin sculpted gusseted stand-up pouch with SUPRA-Tex PBR maps
 * - Natural photography softbox studio lighting (no neon colored point lights)
 * - Real transparent Chakli, Kodubale & Chilli sprites floating in Z-depth
 * - Smooth circular warm roasted sesame dust (no pixelated rainbow squares)
 * - 360° drag spin + smooth GSAP scroll-scrub choreography
 */

import * as THREE from 'https://esm.sh/three@0.164.1';

const ASSET_BASE = '/projects/swalpa-snacks/assets';

const FLAVORS = [
  { key: 'chakli', foilColor: 0xc81e24, albedo: `${ASSET_BASE}/textures/pouch_chakli_albedo.jpg`, badge: 'NO PALM OIL · 120g' },
  { key: 'periperi', foilColor: 0x790d24, albedo: `${ASSET_BASE}/textures/pouch_periperi_albedo.jpg`, badge: 'SPICY CRUNCH · 120g' },
  { key: 'kodubale', foilColor: 0x107634, albedo: `${ASSET_BASE}/textures/pouch_kodubale_albedo.jpg`, badge: 'SPICED RINGS · 120g' },
  { key: 'nippattu', foilColor: 0xe6b500, albedo: `${ASSET_BASE}/textures/pouch_nippattu_albedo.jpg`, badge: 'PEANUT CRISP · 120g' },
  { key: 'muruku', foilColor: 0xd44914, albedo: `${ASSET_BASE}/textures/pouch_muruku_albedo.jpg`, badge: 'REAL BUTTER · 120g' }
];

function createStandupPouchGeometry(w = 1.66, h = 2.20, d = 0.48) {
  const geo = new THREE.BoxGeometry(w, h, d, 28, 38, 8);
  const pos = geo.attributes.position;
  const halfW = w * 0.5;
  const halfH = h * 0.5;
  const halfD = d * 0.5;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const nx = x / halfW;
    const ny = y / halfH;
    const nz = z / halfD;

    x *= 1.0 - ny * 0.042;

    let zProfile;
    if (ny > 0.77) {
      zProfile = 0.07;
    } else if (ny > 0.67) {
      const t = (0.77 - ny) / 0.10;
      zProfile = 0.07 + t * 0.34;
    } else {
      const bell = Math.cos(((ny + 0.12) / 1.05) * Math.PI * 0.52);
      zProfile = 0.22 + Math.max(0, bell) * 0.84;
    }

    const edgeFalloff = Math.cos(Math.min(1, Math.abs(nx)) * Math.PI * 0.48);
    const edgeScale = 0.08 + edgeFalloff * 0.92;

    let zipRidge = 0;
    if (Math.abs(ny - 0.74) < 0.02 && Math.abs(nx) < 0.92) {
      zipRidge = Math.cos(((ny - 0.74) / 0.02) * Math.PI * 0.5) * 0.018;
    }

    if (ny < -0.92) {
      const bt = (-0.92 - ny) / 0.08;
      y += bt * Math.abs(nx) * 0.036;
    }

    z = z * zProfile * edgeScale + Math.sign(nz || 1) * zipRidge;
    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

function createBackLabelTexture(flavor) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 680;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#' + flavor.foilColor.toString(16).padStart(6, '0');
  ctx.fillRect(0, 0, 512, 680);

  ctx.fillStyle = 'rgba(0,0,0,0.08)';
  ctx.fillRect(0, 0, 512, 74);

  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(22, 74); ctx.lineTo(490, 74);
  ctx.moveTo(22, 84); ctx.lineTo(490, 84);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255,255,255,0.92)';
  ctx.lineWidth = 4;
  ctx.strokeRect(172, 122, 168, 78);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 30px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SWALPA', 256, 158);
  ctx.fillText('SNACKS', 256, 188);

  ctx.fillStyle = 'rgba(255,255,255,0.94)';
  ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('MADE THE SWALPA WAY', 256, 250);

  ctx.fillStyle = '#F8EFE6';
  ctx.beginPath();
  ctx.roundRect(56, 294, 400, 210, 14);
  ctx.fill();

  ctx.fillStyle = '#171A1F';
  ctx.font = '800 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('SMALL-BATCH BENGALURU CRAFT', 256, 334);
  ctx.fillStyle = '#434952';
  ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Zero Palm Oil  ·  Zero Preservatives', 256, 372);
  ctx.fillText('Zero Artificial Colours', 256, 402);
  ctx.fillText('Best Enjoyed Within 15 Days', 256, 432);
  ctx.fillStyle = '#D3322D';
  ctx.font = '700 15px "IBM Plex Mono", monospace';
  ctx.fillText(flavor.badge, 256, 474);

  ctx.fillStyle = 'rgba(255,255,255,0.82)';
  ctx.font = '600 14px "IBM Plex Mono", monospace';
  ctx.fillText('BENGALURU · KARNATAKA · SWALPASNACKS.COM', 256, 588);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Crisp circular soft-alpha mote texture (replaces square WebGL points) */
function createCircularDustTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0, 'rgba(255, 244, 214, 0.95)');
  g.addColorStop(0.5, 'rgba(232, 184, 96, 0.55)');
  g.addColorStop(1, 'rgba(232, 184, 96, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

function createSubtleStudioEnv(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0xfbf3e6);

  const softWarm = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const softBounce = new THREE.MeshBasicMaterial({ color: 0xfae7cf });

  const b1 = new THREE.Mesh(new THREE.PlaneGeometry(8, 10), softWarm);
  b1.position.set(6, 5, 6);
  b1.lookAt(0, 0, 0);
  envScene.add(b1);

  const b2 = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), softBounce);
  b2.position.set(-7, 2, 4);
  b2.lookAt(0, 0, 0);
  envScene.add(b2);

  const rt = pmrem.fromScene(envScene, 0.05);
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
    roughness: 0.52,
    metalness: 0.12,
    clearcoat: 0.12,
    roughnessMap: roughMap
  });

  const frontMat = new THREE.MeshPhysicalMaterial({
    map: frontTex,
    roughness: 0.56,
    metalness: 0.06,
    clearcoat: 0.12,
    clearcoatRoughness: 0.42,
    roughnessMap: roughMap,
    bumpMap: bumpMap,
    bumpScale: 0.016
  });

  const backMat = new THREE.MeshPhysicalMaterial({
    map: backTex,
    roughness: 0.58,
    metalness: 0.08,
    clearcoat: 0.10,
    roughnessMap: roughMap,
    bumpMap: bumpMap,
    bumpScale: 0.014
  });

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
  return new THREE.Mesh(new THREE.PlaneGeometry(size, size), mat);
}

function createNaturalSpiceDust(count = 75) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 1.65 + Math.random() * 2.4;
    const theta = Math.random() * Math.PI * 2;
    positions[i * 3] = Math.cos(theta) * r;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 3.8;
    positions[i * 3 + 2] = Math.sin(theta) * r * 0.65 - 0.5;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const mat = new THREE.PointsMaterial({
    size: 0.075,
    map: createCircularDustTexture(),
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
    sizeAttenuation: true
  });
  return new THREE.Points(geo, mat);
}

function initHero3D() {
  const canvas = document.getElementById('hero3dCanvas');
  if (!canvas) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  } catch (_) {
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;

  const scene = new THREE.Scene();
  scene.environment = createSubtleStudioEnv(renderer);

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
  camera.position.set(0, 0.04, 5.1);

  // Bright Daylight Commercial Food Studio Lighting + Soft Grounding Contact Shadow
  scene.add(new THREE.AmbientLight(0xfffaf2, 1.18));

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.38);
  keyLight.position.set(3.2, 4.6, 5.2);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xfff0d8, 0.82);
  fillLight.position.set(-4.0, 1.8, 3.6);
  scene.add(fillLight);

  const backRim = new THREE.DirectionalLight(0xffe6c7, 0.55);
  backRim.position.set(0.8, 2.4, -4.5);
  scene.add(backRim);

  // Crisp soft studio contact shadow ellipse beneath pouch so it grounds on sunlit ivory
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 256;
  shadowCanvas.height = 128;
  const sctx = shadowCanvas.getContext('2d');
  const sg = sctx.createRadialGradient(128, 64, 12, 128, 64, 118);
  sg.addColorStop(0, 'rgba(72, 46, 24, 0.28)');
  sg.addColorStop(0.55, 'rgba(72, 46, 24, 0.11)');
  sg.addColorStop(1, 'rgba(72, 46, 24, 0)');
  sctx.fillStyle = sg;
  sctx.fillRect(0, 0, 256, 128);
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 0.72),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shadowCanvas), transparent: true, depthWrite: false })
  );
  shadowPlane.position.set(0, -1.24, -0.1);
  scene.add(shadowPlane);

  const texLoader = new THREE.TextureLoader();
  const roughMap = texLoader.load(`${ASSET_BASE}/textures/pouch_foil_roughness.png`);
  const bumpMap = texLoader.load(`${ASSET_BASE}/textures/pouch_foil_bump.png`);

  const sprites = {
    chakli: texLoader.load(`${ASSET_BASE}/sprites/chakli-sprite.png`),
    kodubale: texLoader.load(`${ASSET_BASE}/sprites/kodubale-sprite.png`),
    chilli: texLoader.load(`${ASSET_BASE}/sprites/chilli-sprite.png`)
  };
  Object.values(sprites).forEach((s) => { s.colorSpace = THREE.SRGBColorSpace; });

  const pouchGeo = createStandupPouchGeometry(1.66, 2.20, 0.48);
  const matCache = {};
  FLAVORS.forEach((f) => {
    matCache[f.key] = buildPouchMaterials(f, texLoader, roughMap, bumpMap);
  });

  const heroGroup = new THREE.Group();
  const pouchMesh = new THREE.Mesh(pouchGeo, matCache.chakli);
  heroGroup.add(pouchMesh);
  scene.add(heroGroup);

  // Orbiting real studio-photographed snack cutouts framing the pouch silhouette cleanly
  const orbitersGroup = new THREE.Group();
  const orbiterConfigs = [
    { tex: sprites.chakli, size: 0.92, radius: 1.88, angle: 0.36, y: 0.72, zBias: -0.22, speed: 0.22 },
    { tex: sprites.kodubale, size: 0.74, radius: 1.78, angle: 2.65, y: -0.62, zBias: -0.18, speed: 0.20 },
    { tex: sprites.chilli, size: 0.72, radius: 1.84, angle: 4.45, y: 0.24, zBias: -0.28, speed: 0.18 },
    { tex: sprites.chakli, size: 0.58, radius: 1.82, angle: 5.55, y: -0.82, zBias: -0.34, speed: 0.24 }
  ];

  const orbiters = orbiterConfigs.map((cfg) => {
    const mesh = createFloatingSprite(cfg.tex, cfg.size);
    orbitersGroup.add(mesh);
    return { mesh, cfg };
  });
  scene.add(orbitersGroup);

  const fallback = document.getElementById('hero3dFallback');
  if (fallback) fallback.classList.add('is-hidden');

  let isDragging = false;
  let lastX = 0;
  let lastY = 0;
  let dragRotY = -0.18;
  let dragRotX = 0.04;
  let targetDragRotY = -0.18;
  let targetDragRotX = 0.04;
  let pointerX = 0;
  let pointerY = 0;
  let scrollProgress = 0;
  let spinImpulse = 0;
  let activeFlavorKey = 'chakli';
  let isVisible = true;

  const wrap = canvas.parentElement;

  wrap.addEventListener('pointerdown', (e) => {
    isDragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
  });
  window.addEventListener('pointermove', (e) => {
    const rect = wrap.getBoundingClientRect();
    pointerX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    pointerY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    if (isDragging) {
      targetDragRotY += (e.clientX - lastX) * 0.011;
      targetDragRotX = Math.max(-0.4, Math.min(0.4, targetDragRotX + (e.clientY - lastY) * 0.007));
      lastX = e.clientX;
      lastY = e.clientY;
    }
  }, { passive: true });
  window.addEventListener('pointerup', () => { isDragging = false; });

  function resize() {
    const w = wrap.clientWidth || 520;
    const h = wrap.clientHeight || 480;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  new IntersectionObserver((entries) => {
    isVisible = entries[0].isIntersecting;
  }, { threshold: 0.02 }).observe(wrap);

  window.setHero3DFlavor = function (key) {
    if (!matCache[key]) return;
    activeFlavorKey = key;
    pouchMesh.material = matCache[key];
    spinImpulse = Math.PI * 2;
  };
  window.getHero3DFlavor = () => activeFlavorKey;
  window.setHero3DScroll = (progress) => { scrollProgress = Math.max(0, Math.min(1, progress)); };

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    if (!isVisible) return;
    const dt = Math.min(0.05, clock.getDelta());
    const t = clock.getElapsedTime();

    if (Math.abs(spinImpulse) > 0.003) {
      const step = spinImpulse * Math.min(1, dt * 6.5);
      targetDragRotY += step;
      spinImpulse -= step;
    } else if (!isDragging) {
      targetDragRotY += Math.sin(t * 0.45) * 0.0009;
    }

    dragRotY += (targetDragRotY - dragRotY) * 0.085;
    dragRotX += (targetDragRotX - dragRotX) * 0.085;

    heroGroup.rotation.y = dragRotY + pointerX * 0.16 + scrollProgress * Math.PI * 0.85;
    heroGroup.rotation.x = dragRotX + pointerY * 0.09 - scrollProgress * 0.22;
    heroGroup.rotation.z = -0.03 + Math.sin(t * 0.9) * 0.018;
    heroGroup.position.y = Math.sin(t * 1.4) * 0.065 - scrollProgress * 0.28;

    const spread = 1.0 + scrollProgress * 0.42;
    orbiters.forEach(({ mesh, cfg }, idx) => {
      const a = cfg.angle + t * cfg.speed + scrollProgress * 1.15;
      mesh.position.x = Math.cos(a) * cfg.radius * spread + pointerX * 0.14 * (idx % 2 === 0 ? 1 : -1);
      mesh.position.y = cfg.y + Math.sin(t * 1.2 + idx * 1.6) * 0.09 + scrollProgress * (idx % 2 === 0 ? 0.3 : -0.2);
      mesh.position.z = Math.sin(a) * 0.88 + cfg.zBias;
      mesh.lookAt(camera.position);
    });

    renderer.render(scene, camera);
  }
  animate();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initHero3D);
else initHero3D();
