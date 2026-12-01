import * as THREE from 'three';
import { createAlpineEnvironment } from './materials3d.js';
import { buildSolmere3DWorld, VILLA_CATALOG } from './world3d.js';

/* ============================================================================
   SOLMERE 3D // CONTINUOUS 6-DOF SPLINE CAMERA, PLANAR MIRROR LAKE & RAYCASTER
   - Real-time Planar Mirror Lake Reflection (reflects 3D SOLMERE + 4 Villas)
   - Raycast Hover Highlight & Click-to-Enter on all 4 3D Lakeside Villas
   - C1-Continuous CatmullRomCurve3 Camera Spline:
     Lake -> Terrace Pool & Firepit -> Open Glass Front Doors -> Foyer ->
     Great Room -> Kitchen & Dining -> The Study -> 3D Laptop Screen Zoom!
============================================================================ */

const BIAS_MATRIX = new THREE.Matrix4().set(
  0.5, 0.0, 0.0, 0.5,
  0.0, 0.5, 0.0, 0.5,
  0.0, 0.0, 0.5, 0.5,
  0.0, 0.0, 0.0, 1.0
);

const LAKE_VERT = /* glsl */ `
  uniform mat4 uTextureMatrix;
  varying vec4 vMirrorCoord;
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    vMirrorCoord = uTextureMatrix * worldPos;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const LAKE_FRAG = /* glsl */ `
  precision highp float;

  uniform sampler2D uMirrorTex;
  uniform float uTime;
  uniform vec3 uCamPos;

  varying vec4 vMirrorCoord;
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    // Multi-wave calm alpine twilight lake ripples
    float w1 = sin(vWorldPos.z * 2.3 - uTime * 1.65 + sin(vWorldPos.x * 0.45 + uTime * 0.4));
    float w2 = cos(vWorldPos.x * 1.35 + vWorldPos.z * 1.1 + uTime * 1.25);
    float w3 = sin((vWorldPos.x - vWorldPos.z) * 3.4 - uTime * 2.1) * 0.5;

    vec2 ripple = vec2(w1 * 0.45 + w2 * 0.35, w2 * 0.4 + w3 * 0.4) * 0.014;

    vec4 proj = vMirrorCoord;
    vec2 reflUv = clamp(proj.xy / max(0.001, proj.w) + ripple, 0.002, 0.998);
    vec3 reflCol = texture2D(uMirrorTex, reflUv).rgb;

    // Fresnel grazing angle reflection boost
    vec3 viewDir = normalize(uCamPos - vWorldPos);
    float fresnel = pow(1.0 - clamp(viewDir.y, 0.0, 1.0), 2.6);

    vec3 deepLake = vec3(0.018, 0.048, 0.098);
    vec3 col = mix(deepLake, reflCol * 0.94, clamp(0.42 + fresnel * 0.56, 0.0, 0.96));

    // Subtle distance shoreline horizon blend
    float shoreMist = smoothstep(42.0, 95.0, length(vWorldPos.xz));
    col = mix(col, vec3(0.04, 0.09, 0.19), shoreMist * 0.65);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function buildCameraSplines(villaX) {
  const vx = villaX;
  const vy = 1.6;
  const vz = 0.8;

  // 14 C1-Continuous Architectural Waypoints (Zero wall collisions, exact bbb.mp4 framing!)
  const posPoints = [
    new THREE.Vector3(0, 3.9, 36.8),                      // 0.00: Panoramic 4-Villa Lake Hero
    new THREE.Vector3(vx * 0.52, 3.15, 21.5),             // 0.08: Gliding across mirror lake toward chosen villa
    new THREE.Vector3(vx + 0.35, vy + 1.82, vz + 8.4),    // 0.15: Skimming heated infinity pool & burning fire bowl
    new THREE.Vector3(vx, vy + 1.72, vz + 1.15),          // 0.23: Crossing open double-height glass front doors
    new THREE.Vector3(vx, vy + 1.72, vz - 2.85),          // 0.31: THE FRONT DOOR (Foyer, Halo Light & Floating Stairs)
    new THREE.Vector3(vx - 3.6, vy + 1.70, vz - 6.6),     // 0.38: Turning left through West Travertine Portal
    new THREE.Vector3(vx - 8.5, vy + 1.66, vz - 7.4),     // 0.46: THE GREAT ROOM (Hearth, Ribbon Fire & Twin Windows)
    new THREE.Vector3(vx - 1.5, vy + 1.72, vz - 6.8),     // 0.54: Sweeping right back across Foyer
    new THREE.Vector3(vx + 4.8, vy + 1.74, vz - 6.5),     // 0.62: Entering East Kitchen Portal
    new THREE.Vector3(vx + 7.6, vy + 1.72, vz - 5.75),    // 0.70: THE KITCHEN & DINING (Marble Island & Globe Pendants)
    new THREE.Vector3(vx + 11.5, vy + 1.70, vz - 13.1),   // 0.78: Walking north through Walnut Study Portal
    new THREE.Vector3(vx + 11.5, vy + 1.46, vz - 16.45),  // 0.85: THE STUDY Overview (Symmetrical Backlit Bookshelves)
    new THREE.Vector3(vx + 11.5, vy + 1.06, vz - 18.22),  // 0.92: Approaching Walnut Study Desk
    new THREE.Vector3(vx + 11.5, vy + 0.97, vz - 19.015), // 1.00: Optical Fullscreen Lock on 3D Laptop LCD!
  ];

  const lookPoints = [
    new THREE.Vector3(0, 5.15, -5.5),
    new THREE.Vector3(vx, 4.1, -1.5),
    new THREE.Vector3(vx, vy + 2.35, vz - 3.2),
    new THREE.Vector3(vx, vy + 2.15, vz - 7.2),
    new THREE.Vector3(vx + 0.25, vy + 2.45, vz - 10.8),
    new THREE.Vector3(vx - 14.2, vy + 2.05, vz - 7.4),
    new THREE.Vector3(vx - 16.2, vy + 2.12, vz - 7.4),
    new THREE.Vector3(vx + 9.2, vy + 1.95, vz - 7.4),
    new THREE.Vector3(vx + 12.8, vy + 1.85, vz - 8.3),
    new THREE.Vector3(vx + 13.4, vy + 1.82, vz - 8.6),
    new THREE.Vector3(vx + 11.5, vy + 1.62, vz - 20.6),
    new THREE.Vector3(vx + 11.5, vy + 1.14, vz - 19.48),
    new THREE.Vector3(vx + 11.5, vy + 0.97, vz - 19.48),
    new THREE.Vector3(vx + 11.5, vy + 0.97, vz - 19.475),
  ];

  return {
    posCurve: new THREE.CatmullRomCurve3(posPoints, false, 'catmullrom', 0.38),
    lookCurve: new THREE.CatmullRomCurve3(lookPoints, false, 'catmullrom', 0.38),
  };
}

export function initSolmereWalkthrough(canvas, viewportEl, callbacks = {}) {
  if (!canvas || !viewportEl) return null;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
  } catch {
    return null;
  }

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.setClearColor(0x061020, 1);

  const scene = new THREE.Scene();
  scene.environment = createAlpineEnvironment(renderer);
  scene.fog = new THREE.FogExp2(0x081529, 0.0055);

  const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.08, 220);
  const mirrorCam = camera.clone();

  // Build Complete 3D Resort + 4 Villas + Interconnected 4-Room Suite
  const world = buildSolmere3DWorld(scene);

  // Planar Mirror Lake Surface (y = 0.0) + Half-Res Reflection RenderTarget
  const mirrorRT = new THREE.WebGLRenderTarget(512, 288, {
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    type: THREE.UnsignedByteType,
  });

  const textureMatrix = new THREE.Matrix4();
  const lakeMat = new THREE.ShaderMaterial({
    uniforms: {
      uMirrorTex: { value: mirrorRT.texture },
      uTextureMatrix: { value: textureMatrix },
      uTime: { value: 0 },
      uCamPos: { value: new THREE.Vector3() },
    },
    vertexShader: LAKE_VERT,
    fragmentShader: LAKE_FRAG,
  });

  const lakeMesh = new THREE.Mesh(new THREE.PlaneGeometry(220, 110, 1, 1), lakeMat);
  lakeMesh.rotation.x = -Math.PI * 0.5;
  lakeMesh.position.set(0, 0.0, 52.0);
  scene.add(lakeMesh);

  let splines = buildCameraSplines(world.getSelectedVilla().x);
  let targetProgress = 0;
  let smoothProgress = 0;
  let hoveredVillaIdx = -1;

  // Resize handler (clamps DPR for locked 60fps on mobile & desktop)
  function resize() {
    const w = Math.max(1, viewportEl.clientWidth || window.innerWidth);
    const h = Math.max(1, viewportEl.clientHeight || window.innerHeight);
    const maxDpr = w < 760 ? 1.25 : 1.5;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);

    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);

    const aspect = w / h;
    // Slightly widen FOV on narrow portrait phones so all 4 lakeside villas & rooms frame generously
    camera.fov = aspect < 1.0 ? 54 : 42;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();

    mirrorRT.setSize(Math.max(256, Math.round(w * 0.5)), Math.max(144, Math.round(h * 0.5)));
  }
  resize();
  window.addEventListener('resize', resize);

  // Raycaster for Interactive 4-Villa Hover Highlight & Click-to-Enter!
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const ptr = { x: 0, y: 0, sx: 0, sy: 0 };
  const projTmp = new THREE.Vector3();

  function updateRaycast(clientX, clientY) {
    const rect = viewportEl.getBoundingClientRect();
    ndc.x = ((clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    ndc.y = -(((clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);

    ptr.x = ndc.x;
    ptr.y = ndc.y;

    // Interactive villa picking active while outside at the lakefront
    if (smoothProgress > 0.11) {
      if (hoveredVillaIdx !== -1) {
        hoveredVillaIdx = -1;
        viewportEl.style.cursor = '';
        callbacks.onVillaHover?.(null, 0, 0);
      }
      return -1;
    }

    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(world.raycastTargets, false);
    const hitIdx = hits.length > 0 ? hits[0].object.userData.villaIndex : -1;

    if (hitIdx !== hoveredVillaIdx) {
      hoveredVillaIdx = hitIdx;
      viewportEl.style.cursor = hitIdx !== -1 ? 'pointer' : '';
    }

    if (hitIdx !== -1) {
      const cfg = VILLA_CATALOG[hitIdx];
      // Project roof peak above hovered villa to 2D screen coordinates for floating tooltip!
      projTmp.set(cfg.x, 12.6, 0.8).project(camera);
      const sx = (projTmp.x * 0.5 + 0.5) * rect.width;
      const sy = (-projTmp.y * 0.5 + 0.5) * rect.height;
      callbacks.onVillaHover?.(cfg, sx, sy);
    } else {
      callbacks.onVillaHover?.(null, 0, 0);
    }

    return hitIdx;
  }

  viewportEl.addEventListener(
    'pointermove',
    (e) => updateRaycast(e.clientX, e.clientY),
    { passive: true }
  );

  viewportEl.addEventListener('pointerleave', () => {
    hoveredVillaIdx = -1;
    viewportEl.style.cursor = '';
    callbacks.onVillaHover?.(null, 0, 0);
  });

  viewportEl.addEventListener('click', (e) => {
    // Ignore clicks on HUD buttons/links
    if (e.target.closest('button, a, nav, header')) return;
    if (smoothProgress > 0.11) return;

    const hitIdx = updateRaycast(e.clientX, e.clientY);
    if (hitIdx !== -1) {
      const chosenCfg = selectActiveVilla(hitIdx);
      callbacks.onVillaClick?.(chosenCfg);
    }
  });

  function selectActiveVilla(idx) {
    const cfg = world.selectVilla(idx);
    splines = buildCameraSplines(cfg.x);
    return cfg;
  }

  // Pause WebGL loop cleanly when user scrolls down into Act 3 Blueprint Dossier
  let visible = true;
  const obs = new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    },
    { threshold: 0.01 }
  );
  obs.observe(viewportEl);

  const camPos = new THREE.Vector3();
  const camLook = new THREE.Vector3();

  function animate(now) {
    requestAnimationFrame(animate);
    if (!visible) return;

    const t = now * 0.001;
    ptr.sx += (ptr.x - ptr.sx) * 0.06;
    ptr.sy += (ptr.y - ptr.sy) * 0.06;

    // Smooth camera spline inertia
    smoothProgress += (targetProgress - smoothProgress) * 0.11;
    const p = Math.max(0, Math.min(1, smoothProgress));

    splines.posCurve.getPointAt(p, camPos);
    splines.lookCurve.getPointAt(p, camLook);

    // Subtle organic mouse look-around (attenuates cleanly to zero during final laptop screen lock!)
    const freeLookFade = 1.0 - Math.max(0, (p - 0.88) / 0.12);
    const swayX = ptr.sx * 0.55 * freeLookFade;
    const swayY = ptr.sy * 0.26 * freeLookFade;

    camera.position.set(camPos.x + swayX * 0.35, camPos.y + swayY * 0.25, camPos.z);
    camera.lookAt(camLook.x + swayX, camLook.y + swayY, camLook.z);
    camera.updateMatrixWorld();

    // Open front glass doors smoothly as camera approaches & crosses threshold (p in [0.11..0.34])
    const doorOpen = p < 0.09 ? 0 : p < 0.20 ? (p - 0.09) / 0.11 : p < 0.36 ? 1 : Math.max(0, 1 - (p - 0.36) / 0.1);
    world.updateWorldAnimations(t, hoveredVillaIdx, doorOpen);

    // Reduce fog inside warm interiors so limestone walls stay crisp & luminous
    scene.fog.density = p > 0.21 ? 0.0012 : 0.0055;

    // Render Planar Lake Reflection ONLY while exterior lake is visible (p < 0.25) -> 0 GPU cost indoors!
    if (p < 0.25) {
      lakeMesh.visible = false;
      mirrorCam.fov = camera.fov;
      mirrorCam.aspect = camera.aspect;
      mirrorCam.near = camera.near;
      mirrorCam.far = camera.far;
      mirrorCam.updateProjectionMatrix();

      mirrorCam.position.set(camera.position.x, -camera.position.y, camera.position.z);
      mirrorCam.lookAt(camLook.x + swayX, -(camLook.y + swayY), camLook.z);
      mirrorCam.updateMatrixWorld();

      textureMatrix.copy(BIAS_MATRIX);
      textureMatrix.multiply(mirrorCam.projectionMatrix);
      textureMatrix.multiply(mirrorCam.matrixWorldInverse);

      renderer.setRenderTarget(mirrorRT);
      renderer.clear();
      renderer.render(scene, mirrorCam);
      renderer.setRenderTarget(null);

      lakeMesh.visible = true;
      lakeMat.uniforms.uTime.value = t;
      lakeMat.uniforms.uCamPos.value.copy(camera.position);
    }

    renderer.render(scene, camera);
    callbacks.onFrameProgress?.(p);
  }

  // Mark canvas ready immediately on first frame
  canvas.classList.add('is-ready');
  requestAnimationFrame(animate);

  return {
    setTargetProgress(p) {
      targetProgress = Math.max(0, Math.min(1, p));
    },
    selectVilla: selectActiveVilla,
    getSelectedVilla: () => world.getSelectedVilla(),
  };
}
