/**
 * ============================================================================
 * CONTINENTAL ESTATES — REAL BLENDER 5.0.1 PBR .GLB STUDIO STAGE
 * ============================================================================
 * Loads our genuine multi-part sculpted Blender 5.0.1 PBR .glb assets via
 * Three.js GLTFLoader + RoomEnvironment (PMREMGenerator) + ACESFilmicToneMapping.
 * Zero crude Three.js primitives!
 */

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const MODEL_PATHS = {
  coffee: 'models/coffee_atelier.glb',
  tea: 'models/tea_caddy.glb',
  honey: 'models/honey_apothecary.glb',
  snacks: 'models/snacks_vessel.glb'
};

export function initBlenderGlbStage(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return { loadModel: () => Promise.resolve() };

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return { loadModel: () => Promise.resolve() };
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.76;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();

  // Calibrated Studio IBL Environment (Rich Shadows + Crisp Legible Labels)
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.05).texture;
  scene.environmentIntensity = 0.36;

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
  camera.position.set(0, 1.48, 4.82);
  camera.lookAt(0, 0.56, 0);

  // Warm Raking Studio Key + Champagne Rim + Subtle Low Warm Bounce
  const keyLight = new THREE.DirectionalLight(0xffdcb0, 1.38);
  keyLight.position.set(-3.4, 4.1, 3.3);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xd9a660, 1.15);
  rimLight.position.set(3.0, 2.8, -3.4);
  scene.add(rimLight);

  const bounceLight = new THREE.DirectionalLight(0xc98b44, 0.42);
  bounceLight.position.set(1.8, -1.2, 2.2);
  scene.add(bounceLight);

  const fillLight = new THREE.AmbientLight(0xf2e6d8, 0.08);
  scene.add(fillLight);

  const stageGroup = new THREE.Group();
  scene.add(stageGroup);

  const loader = new GLTFLoader();
  const cache = {};
  let activeModel = null;
  let activeKey = null;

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

  // Interactive 360° Drag-to-Orbit + Subtle Idle Motion
  let dragging = false;
  let lastX = 0;
  let targetRotY = 0.0;
  let currentRotY = 0.0;
  let targetTiltX = 0.02;
  let currentTiltX = 0.02;
  let userDragged = false;

  canvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    userDragged = true;
    lastX = e.clientX;
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    targetTiltX = 0.02 + ny * 0.14;
    if (dragging) {
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      targetRotY += dx * 0.011;
    }
  });

  const endDrag = () => { dragging = false; };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  async function loadModel(key) {
    const path = MODEL_PATHS[key] || MODEL_PATHS.coffee;
    activeKey = key;

    if (!cache[key]) {
      const gltf = await new Promise((resolve, reject) => {
        loader.load(path, resolve, undefined, reject);
      });
      const root = gltf.scene;
      // Calibrate PBR materials for ACESFilmic WebGL so parchment labels stay crisp & basalt stays dark
      root.traverse((obj) => {
        if (!obj.isMesh || !obj.material) return;
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => {
          const n = (m.name || '').toLowerCase();
          if (m.map || n.includes('label')) {
            m.roughness = 0.90;
            m.metalness = 0.0;
            m.color.setRGB(0.84, 0.81, 0.76);
            m.envMapIntensity = 0.22;
          } else if (n.includes('basalt') || n.includes('plinth')) {
            m.color.setRGB(0.055, 0.052, 0.048);
            m.roughness = 0.62;
            m.envMapIntensity = 0.45;
          } else if (n.includes('honey') || n.includes('amber')) {
            m.color.setRGB(0.84, 0.44, 0.04);
            m.emissive.setRGB(0.38, 0.16, 0.01);
            m.emissiveIntensity = 0.45;
            m.roughness = 0.14;
            m.envMapIntensity = 0.75;
          } else if (n.includes('comb') || n.includes('beeswax')) {
            m.color.setRGB(0.76, 0.48, 0.08);
            m.emissiveIntensity = 0.18;
          }
          m.needsUpdate = true;
        });
      });

      // Center horizontally while preserving plinth resting height
      const box = new THREE.Box3().setFromObject(root);
      const center = box.getCenter(new THREE.Vector3());
      root.position.x -= center.x;
      root.position.z -= center.z;
      root.position.y -= box.min.y;
      cache[key] = root;
    }

    if (activeKey !== key) return;
    if (activeModel) stageGroup.remove(activeModel);
    activeModel = cache[key];
    stageGroup.add(activeModel);
    userDragged = false;
    targetRotY = 0.0;
    const wrap = canvas.parentElement;
    if (wrap) wrap.classList.add('is-webgl-ready');
  }

  // Visibility guard
  let inView = true;
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      inView = entries[0] ? entries[0].isIntersecting : true;
    }, { threshold: 0.02 });
    io.observe(canvas);
  }

  const clock = new THREE.Clock();
  function tick() {
    requestAnimationFrame(tick);
    if (!inView || document.hidden) return;
    const t = clock.getElapsedTime();
    if (!dragging && !userDragged) {
      targetRotY = Math.sin(t * 0.42) * 0.34;
    }
    currentRotY += (targetRotY - currentRotY) * 0.08;
    currentTiltX += (targetTiltX - currentTiltX) * 0.08;

    stageGroup.rotation.y = currentRotY;
    stageGroup.rotation.x = currentTiltX;
    renderer.render(scene, camera);
  }
  tick();

  return { loadModel };
}
