import * as THREE from 'three';
import { buildSolmere3DWorld, VILLA_CATALOG } from './world3d.js';
import { createLaptopScreenCanvas } from './materials3d.js';

/* ============================================================================
   SOLMERE 3D // CONTINUOUS 6-DOF SPLINE CAMERA, PLANAR MIRROR LAKE & RAYCASTER
   + ZERO-ERROR SOFTWARE 3D PERSPECTIVE ENGINE FOR WEBGL-DISABLED BROWSERS
   - Real-time Planar Mirror Lake Reflection (reflects 3D SOLMERE + 4 Villas)
   - Raycast Hover Highlight & Click-to-Enter on all 4 3D Lakeside Villas
   - C1-Continuous CatmullRomCurve3 Camera Spline:
     Lake -> Terrace Pool & Firepit -> Open Glass Front Doors -> Foyer ->
     Great Room -> Kitchen & Dining -> The Study -> 3D Laptop Screen Zoom!
============================================================================ */

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const smoothstep = (e0, e1, x) => {
  const t = clamp((x - e0) / Math.max(0.0001, e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};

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
  uniform float uTextureMatrixEnabled;
  uniform float uTime;
  uniform vec3 uCamPos;

  varying vec4 vMirrorCoord;
  varying vec3 vWorldPos;
  varying vec2 vUv;

  void main() {
    float w1 = sin(vWorldPos.z * 2.3 - uTime * 1.65 + sin(vWorldPos.x * 0.45 + uTime * 0.4));
    float w2 = cos(vWorldPos.x * 1.35 + vWorldPos.z * 1.1 + uTime * 1.25);
    float w3 = sin((vWorldPos.x - vWorldPos.z) * 3.4 - uTime * 2.1) * 0.5;

    vec2 ripple = vec2(w1 * 0.45 + w2 * 0.35, w2 * 0.4 + w3 * 0.4) * 0.014;

    vec3 viewDir = normalize(uCamPos - vWorldPos);
    float fresnel = pow(1.0 - clamp(viewDir.y, 0.0, 1.0), 2.6);
    vec3 deepLake = vec3(0.018, 0.048, 0.098);

    vec3 reflCol = vec3(0.09, 0.19, 0.34) + vec3(0.28, 0.19, 0.09) * smoothstep(26.0, 2.0, abs(vWorldPos.z - 6.0)) * (0.5 + 0.5 * w1);
    if (uTextureMatrixEnabled > 0.5) {
      vec4 proj = vMirrorCoord;
      vec2 reflUv = clamp(proj.xy / max(0.001, proj.w) + ripple, 0.002, 0.998);
      reflCol = texture2D(uMirrorTex, reflUv).rgb;
    }

    vec3 col = mix(deepLake, reflCol * 0.94, clamp(0.42 + fresnel * 0.56, 0.0, 0.96));

    float shoreMist = smoothstep(42.0, 95.0, length(vWorldPos.xz));
    col = mix(col, vec3(0.04, 0.09, 0.19), shoreMist * 0.65);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function buildCameraSplines(villaX) {
  const vx = villaX;
  const vy = 1.6;
  const vz = 0.8;

  // 14 C1-Continuous Architectural Waypoints (Zero wall collisions, exact bbb.mp4 framing)
  const posPoints = [
    new THREE.Vector3(0, 4.4, 48.0),                      // 0.00: Panoramic 4-Villa Lake Hero (frames all 4 villas at 16%..84%)
    new THREE.Vector3(vx * 0.52, 3.35, 25.0),             // 0.08: Gliding across mirror lake toward chosen villa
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

/* ============================================================================
   SOFTWARE 3D PERSPECTIVE WALKTHROUGH FALLBACK (60FPS CANVAS2D + 3D CAMERA)
   Activates silently ONLY if WebGL2/WebGL1 hardware context is disabled.
   Projects the exact same 14-point 3D spline, 4 hit-testable 3D villas,
   champagne-gold 3D wireframe hover outlines, swinging 3D glass front doors,
   room-to-room 3D portals, and optical zoom into the 3D Study Laptop Screen!
============================================================================ */

function initSoftware3DWalkthrough(canvas, viewportEl, callbacks = {}) {
  let activeCanvas = canvas;
  let ctx = activeCanvas.getContext('2d', { alpha: false });
  if (!ctx) {
    const fresh = activeCanvas.cloneNode(false);
    activeCanvas.replaceWith(fresh);
    activeCanvas = fresh;
    ctx = activeCanvas.getContext('2d', { alpha: false });
  }
  if (!ctx) return null;

  const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.08, 260);
  const camPos = new THREE.Vector3();
  const camLook = new THREE.Vector3();
  const projTmp = new THREE.Vector3();

  let selectedVillaIdx = 1;
  let splines = buildCameraSplines(VILLA_CATALOG[selectedVillaIdx].x);
  let targetProgress = 0;
  let smoothProgress = 0;
  let pointerHoverIdx = -1;
  let externalHoverIdx = -1;
  const hoverMixes = [0, 0, 0, 0];
  const ptr = { x: 0, y: 0, sx: 0, sy: 0 };

  const plates = {};
  const plateSources = {
    estate: 'assets/estate_hero.jpg',
    lantern: 'assets/lantern_hero.jpg',
    foyer: 'assets/room_foyer.jpg',
    great: 'assets/room_great.jpg',
    kitchen: 'assets/room_kitchen.jpg',
    study: 'assets/room_study.jpg',
  };

  const laptopScreen = createLaptopScreenCanvas();

  Object.entries(plateSources).forEach(([key, src]) => {
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
    img.onload = () => {
      if (key === 'lantern') {
        laptopScreen.draw(VILLA_CATALOG[selectedVillaIdx], img);
      }
    };
    plates[key] = img;
  });
  laptopScreen.draw(VILLA_CATALOG[selectedVillaIdx], null);

  let cw = 1280;
  let ch = 720;
  let dpr = 1;

  function resize() {
    cw = Math.max(1, viewportEl.clientWidth || window.innerWidth);
    ch = Math.max(1, viewportEl.clientHeight || window.innerHeight);
    const maxDpr = cw < 760 ? 1.2 : 1.5;
    dpr = Math.min(window.devicePixelRatio || 1, maxDpr);

    activeCanvas.width = Math.round(cw * dpr);
    activeCanvas.height = Math.round(ch * dpr);

    const aspect = cw / ch;
    camera.fov = aspect < 1.0 ? 56 : 42;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  function project3D(wx, wy, wz) {
    projTmp.set(wx, wy, wz).project(camera);
    return {
      sx: (projTmp.x * 0.5 + 0.5) * cw,
      sy: (-projTmp.y * 0.5 + 0.5) * ch,
      inFront: projTmp.z >= -1.0 && projTmp.z <= 1.0,
    };
  }

  function projectVillaPeak(idx) {
    const cfg = VILLA_CATALOG[clamp(idx, 0, 3)];
    return project3D(cfg.x, 12.6, 0.8);
  }

  function getVillaScreenBox(idx) {
    const cfg = VILLA_CATALOG[idx];
    const pts = [
      project3D(cfg.x - 5.7, 0.6, 2.8),
      project3D(cfg.x + 5.7, 0.6, 2.8),
      project3D(cfg.x - 5.7, 12.2, 0.8),
      project3D(cfg.x + 5.7, 12.2, 0.8),
      project3D(cfg.x, 12.4, -3.5),
    ];
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    let valid = false;
    for (const pt of pts) {
      if (!pt.inFront) continue;
      valid = true;
      if (pt.sx < minX) minX = pt.sx;
      if (pt.sx > maxX) maxX = pt.sx;
      if (pt.sy < minY) minY = pt.sy;
      if (pt.sy > maxY) maxY = pt.sy;
    }
    return { valid, minX, maxX, minY, maxY };
  }

  function hitTestVilla(clientX, clientY) {
    const rect = viewportEl.getBoundingClientRect();
    const lx = clientX - rect.left;
    const ly = clientY - rect.top;
    ptr.x = (lx / Math.max(1, rect.width)) * 2 - 1;
    ptr.y = -((ly / Math.max(1, rect.height)) * 2 - 1);

    if (smoothProgress > 0.11) {
      if (pointerHoverIdx !== -1) {
        pointerHoverIdx = -1;
        viewportEl.style.cursor = '';
        callbacks.onVillaHover?.(null, 0, 0);
      }
      return -1;
    }

    let bestIdx = -1;
    let bestDist = Infinity;
    for (let i = 0; i < VILLA_CATALOG.length; i++) {
      const box = getVillaScreenBox(i);
      if (!box.valid) continue;
      if (lx >= box.minX && lx <= box.maxX && ly >= box.minY && ly <= box.maxY) {
        const cx = (box.minX + box.maxX) * 0.5;
        const d = Math.abs(lx - cx);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      }
    }

    if (bestIdx !== pointerHoverIdx) {
      pointerHoverIdx = bestIdx;
      viewportEl.style.cursor = bestIdx !== -1 ? 'pointer' : '';
    }

    if (bestIdx !== -1) {
      const cfg = VILLA_CATALOG[bestIdx];
      const peak = projectVillaPeak(bestIdx);
      callbacks.onVillaHover?.(cfg, peak.sx, peak.sy);
    } else if (externalHoverIdx === -1) {
      callbacks.onVillaHover?.(null, 0, 0);
    }

    return bestIdx;
  }

  viewportEl.addEventListener('pointermove', (e) => hitTestVilla(e.clientX, e.clientY), { passive: true });
  viewportEl.addEventListener('pointerleave', () => {
    pointerHoverIdx = -1;
    viewportEl.style.cursor = '';
    if (externalHoverIdx === -1) callbacks.onVillaHover?.(null, 0, 0);
  });

  viewportEl.addEventListener('click', (e) => {
    if (e.target.closest('button, a, nav, header')) return;
    if (smoothProgress > 0.11) return;
    const hitIdx = hitTestVilla(e.clientX, e.clientY);
    if (hitIdx !== -1) {
      const chosenCfg = selectActiveVilla(hitIdx);
      callbacks.onVillaClick?.(chosenCfg);
    }
  });

  function selectActiveVilla(idx) {
    selectedVillaIdx = clamp(idx, 0, 3);
    const cfg = VILLA_CATALOG[selectedVillaIdx];
    splines = buildCameraSplines(cfg.x);
    laptopScreen.draw(cfg, plates.lantern);
    return cfg;
  }

  function drawCoverImage(img, scale = 1, panX = 0, panY = 0, alpha = 1) {
    if (alpha <= 0.002) return;
    ctx.save();
    ctx.globalAlpha = clamp(alpha, 0, 1);

    if (!img || !img.complete || img.naturalWidth === 0) {
      const grad = ctx.createLinearGradient(0, 0, 0, ch);
      grad.addColorStop(0, '#071428');
      grad.addColorStop(0.55, '#173152');
      grad.addColorStop(1, '#091829');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, cw, ch);
      ctx.restore();
      return;
    }

    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const baseScale = Math.max(cw / iw, ch / ih) * scale;
    const dw = iw * baseScale;
    const dh = ih * baseScale;
    const dx = (cw - dw) * 0.5 + panX * cw;
    const dy = (ch - dh) * 0.5 + panY * ch;
    ctx.drawImage(img, dx, dy, dw, dh);
    ctx.restore();
  }

  function draw3DPoly(worldPts, fillStyle, strokeStyle, lineWidth = 1.5) {
    const screenPts = [];
    for (const [wx, wy, wz] of worldPts) {
      const sp = project3D(wx, wy, wz);
      if (!sp.inFront) return;
      screenPts.push(sp);
    }
    ctx.beginPath();
    ctx.moveTo(screenPts[0].sx, screenPts[0].sy);
    for (let i = 1; i < screenPts.length; i++) {
      ctx.lineTo(screenPts[i].sx, screenPts[i].sy);
    }
    ctx.closePath();
    if (fillStyle) {
      ctx.fillStyle = fillStyle;
      ctx.fill();
    }
    if (strokeStyle) {
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
  }

  function drawArchitecturalPortal(passMix, tone = 'limestone') {
    if (passMix <= 0.01 || passMix >= 0.99) return;
    // Simulates physical 3D stone/walnut portal jambs & lintel expanding past camera lens!
    const expand = 0.52 + passMix * 1.15;
    const holeW = cw * expand;
    const holeH = ch * Math.min(1.35, 0.62 + passMix * 0.95);
    const left = (cw - holeW) * 0.5;
    const top = (ch - holeH) * 0.5;
    const alpha = Math.sin(passMix * Math.PI) * 0.82;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = tone === 'walnut' ? '#2c1d14' : '#cfc5b4';
    if (left > 0) {
      ctx.fillRect(0, 0, left, ch);
      ctx.fillRect(cw - left, 0, left, ch);
    }
    if (top > 0) {
      ctx.fillRect(Math.max(0, left), 0, Math.min(cw, holeW), top);
    }
    ctx.strokeStyle = tone === 'walnut' ? 'rgba(255, 214, 156, 0.35)' : 'rgba(255, 245, 225, 0.42)';
    ctx.lineWidth = 2;
    ctx.strokeRect(left, top, holeW, holeH);
    ctx.restore();
  }

  function renderFrame(tSec) {
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ptr.sx += (ptr.x - ptr.sx) * 0.08;
    ptr.sy += (ptr.y - ptr.sy) * 0.08;

    smoothProgress += (targetProgress - smoothProgress) * 0.14;
    const p = clamp(smoothProgress, 0, 1);

    splines.posCurve.getPointAt(p, camPos);
    splines.lookCurve.getPointAt(p, camLook);

    const freeLookFade = 1.0 - Math.max(0, (p - 0.88) / 0.12);
    const swayX = ptr.sx * 0.52 * freeLookFade;
    const swayY = ptr.sy * 0.24 * freeLookFade;
    const aspect = cw / ch;
    const portraitLakePullback = aspect < 1.0
      ? (1.0 - smoothstep(0.0, 0.16, p)) * clamp((1.18 / aspect - 1.0) * 33.0, 0, 56.0)
      : 0;

    camera.position.set(camPos.x + swayX * 0.35, camPos.y + swayY * 0.25 + portraitLakePullback * 0.04, camPos.z + portraitLakePullback);
    camera.lookAt(camLook.x + swayX, camLook.y + swayY, camLook.z);
    camera.updateMatrixWorld();

    const activeHoverIdx = pointerHoverIdx !== -1 ? pointerHoverIdx : externalHoverIdx;
    for (let i = 0; i < 4; i++) {
      const targetH = i === activeHoverIdx && p <= 0.11 ? 1 : 0;
      hoverMixes[i] += (targetH - hoverMixes[i]) * 0.18;
    }

    ctx.fillStyle = '#061020';
    ctx.fillRect(0, 0, cw, ch);

    const selectedCfg = VILLA_CATALOG[selectedVillaIdx];
    const villaShiftX = -(selectedCfg.x / 52.0);

    /* ---- 1. EXTERIOR LAKEFRONT -> CHOSEN VILLA TERRACE FLY-IN (p = 0.00..0.25) ---- */
    if (p < 0.26) {
      const extT = clamp(p / 0.23, 0, 1);
      const estateScale = 1.0 + extT * 1.45;
      const estatePanX = villaShiftX * smoothstep(0.0, 0.75, extT) * 0.85 - ptr.sx * 0.025;
      const estatePanY = extT * 0.04 + ptr.sy * 0.018;
      drawCoverImage(plates.estate, estateScale, estatePanX, estatePanY, 1.0);

      // Blend in flagship chalet close-up as camera skims heated infinity pool & fire bowl
      const closeMix = smoothstep(0.07, 0.18, p);
      if (closeMix > 0.005) {
        const closeScale = 0.92 + smoothstep(0.07, 0.24, p) * 0.78;
        drawCoverImage(plates.lantern, closeScale, -ptr.sx * 0.02, ptr.sy * 0.015, closeMix);
      }

      // Project Giant 3D SOLMERE Monument behind the villa roofs + mirror reflection in lake!
      const monAlpha = 1.0 - smoothstep(0.11, 0.20, p);
      if (monAlpha > 0.01) {
        const monCenter = project3D(0, 8.85, -13.5);
        const monLeft = project3D(-27.5, 8.85, -13.5);
        const monRight = project3D(27.5, 8.85, -13.5);
        if (monCenter.inFront) {
          const spanPx = Math.max(120, Math.abs(monRight.sx - monLeft.sx));
          const fontSize = Math.round(spanPx * 0.215);
          ctx.save();
          ctx.globalAlpha = monAlpha * 0.92;
          ctx.fillStyle = '#f6f9fd';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.font = `800 ${fontSize}px "Barlow Condensed", "Arial Narrow", sans-serif`;
          ctx.shadowColor = 'rgba(6, 16, 32, 0.65)';
          ctx.shadowBlur = 22;
          ctx.fillText('SOLMERE', monCenter.sx, monCenter.sy);

          // Inverted Rippling Lake Reflection of SOLMERE Monument!
          const reflCenter = project3D(0, -8.35, -13.5);
          if (reflCenter.inFront) {
            ctx.globalAlpha = monAlpha * 0.26;
            ctx.translate(reflCenter.sx + Math.sin(tSec * 2.1) * 3.5, reflCenter.sy);
            ctx.scale(1, -0.78);
            ctx.fillText('SOLMERE', 0, 0);
          }
          ctx.restore();
        }
      }

      // Project 3D Interactive Gable Silhouettes, Infinity Pools, Swinging Doors & Gold Hover Outlines!
      const doorOpen = p < 0.09 ? 0 : p < 0.20 ? (p - 0.09) / 0.11 : 1;

      VILLA_CATALOG.forEach((vCfg, i) => {
        const vx = vCfg.x;
        const vy = 1.6;
        const vz = 0.8;
        const hm = hoverMixes[i];
        const isSel = i === selectedVillaIdx;

        // Subtle warm interior radiance + turquoise infinity pool glow in 3D space
        if (hm > 0.01 || (isSel && p > 0.04)) {
          const glowAlpha = clamp(hm * 0.36 + (isSel ? smoothstep(0.04, 0.15, p) * 0.22 : 0), 0, 0.52);
          draw3DPoly(
            [
              [vx - 4.8, vy + 0.1, vz],
              [vx - 4.8, vy + 6.1, vz],
              [vx, vy + 10.2, vz],
              [vx + 4.8, vy + 6.1, vz],
              [vx + 4.8, vy + 0.1, vz],
            ],
            `rgba(255, 212, 138, ${glowAlpha.toFixed(3)})`,
            null
          );

          // Heated Turquoise Infinity Pool Rim
          draw3DPoly(
            [
              [vx - 4.3, vy - 0.18, vz + 1.1],
              [vx + 1.7, vy - 0.18, vz + 1.1],
              [vx + 1.7, vy - 0.18, vz + 3.5],
              [vx - 4.3, vy - 0.18, vz + 3.5],
            ],
            `rgba(30, 227, 207, ${(0.18 + hm * 0.35).toFixed(3)})`,
            hm > 0.02 ? `rgba(255, 228, 168, ${(hm * 0.9).toFixed(3)})` : null,
            1.6
          );
        }

        // Champagne-Gold 3D Architectural Hover Wireframe Outline + Lake Mirror Reflection!
        if (hm > 0.01) {
          const goldStroke = `rgba(255, 228, 168, ${(hm * 0.96).toFixed(3)})`;
          draw3DPoly(
            [
              [vx - 5.35, vy, vz + 0.18],
              [vx - 5.35, vy + 6.2, vz + 0.18],
              [vx, vy + 10.55, vz + 0.18],
              [vx + 5.35, vy + 6.2, vz + 0.18],
              [vx + 5.35, vy, vz + 0.18],
            ],
            null,
            goldStroke,
            2.4
          );

          // Reflected gold gable shimmer on glacial lake surface
          const reflStroke = `rgba(255, 228, 168, ${(hm * 0.32).toFixed(3)})`;
          const rx = Math.sin(tSec * 3.0 + i) * 0.25;
          draw3DPoly(
            [
              [vx - 5.2 + rx, -vy, vz + 0.18],
              [vx - 5.2 - rx, -(vy + 6.0), vz + 0.18],
              [vx + rx, -(vy + 9.8), vz + 0.18],
              [vx + 5.2 - rx, -(vy + 6.0), vz + 0.18],
              [vx + 5.2 + rx, -vy, vz + 0.18],
            ],
            null,
            reflStroke,
            1.4
          );
        }

        // Animated Swinging Double-Height 3D Glass Front Doors on Active Villa!
        if (isSel && p > 0.06 && p < 0.25) {
          const ang = doorOpen * 1.38;
          const dw = 1.5;
          const lx1 = vx - 1.52 + Math.cos(ang) * dw;
          const lz1 = vz - Math.sin(ang) * dw;
          const rx1 = vx + 1.52 - Math.cos(ang) * dw;
          const rz1 = vz - Math.sin(ang) * dw;

          draw3DPoly(
            [[vx - 1.52, vy, vz], [lx1, vy, lz1], [lx1, vy + 4.55, lz1], [vx - 1.52, vy + 4.55, vz]],
            'rgba(180, 220, 248, 0.18)',
            'rgba(255, 236, 198, 0.65)',
            1.6
          );
          draw3DPoly(
            [[vx + 1.52, vy, vz], [rx1, vy, rz1], [rx1, vy + 4.55, rz1], [vx + 1.52, vy + 4.55, vz]],
            'rgba(180, 220, 248, 0.18)',
            'rgba(255, 236, 198, 0.65)',
            1.6
          );
        }

        // Live Flickering 3D Terrace Fire-Bowl Flame Ember
        const firePt = project3D(vx + 3.15, vy + 0.58, vz + 2.45);
        if (firePt.inFront && p < 0.21) {
          const r = (3.5 + Math.sin(tSec * 11 + i * 2) * 1.2) * (1 + extT * 1.4);
          const fg = ctx.createRadialGradient(firePt.sx, firePt.sy, 0.5, firePt.sx, firePt.sy, r * 3.2);
          fg.addColorStop(0, 'rgba(255, 232, 152, 0.92)');
          fg.addColorStop(0.4, 'rgba(255, 142, 42, 0.55)');
          fg.addColorStop(1, 'rgba(255, 110, 20, 0)');
          ctx.fillStyle = fg;
          ctx.beginPath();
          ctx.arc(firePt.sx, firePt.sy, r * 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    }

    /* ---- 2. CONTINUOUS 3D MULTI-ROOM INTERIOR WALKTHROUGH (p = 0.19..1.00) ---- */
    if (p >= 0.19) {
      // Room 1: THE FRONT DOOR (Limestone Foyer, 0.19 .. 0.41)
      if (p < 0.42) {
        const fIn = smoothstep(0.19, 0.24, p);
        const fProg = clamp((p - 0.19) / 0.22, 0, 1);
        const fScale = 1.0 + fProg * 0.34;
        const fPanX = smoothstep(0.32, 0.41, p) * 0.11 - ptr.sx * 0.025;
        drawCoverImage(plates.foyer, fScale, fPanX, ptr.sy * 0.018, fIn);
        drawArchitecturalPortal(clamp((p - 0.195) / 0.055, 0, 1), 'limestone');
      }

      // Room 2: THE GREAT ROOM (Limestone Hearth & Mountain Windows, 0.35 .. 0.59)
      if (p >= 0.35 && p < 0.60) {
        const gIn = smoothstep(0.35, 0.41, p);
        const gProg = clamp((p - 0.35) / 0.23, 0, 1);
        const gScale = 1.0 + gProg * 0.28;
        const gPanX = (0.08 - gProg * 0.16) - ptr.sx * 0.025;
        drawCoverImage(plates.great, gScale, gPanX, ptr.sy * 0.018, gIn);
        drawArchitecturalPortal(clamp((p - 0.355) / 0.055, 0, 1), 'limestone');

        // Subtle live warm hearth flicker in Great Room
        const flicker = (0.07 + 0.03 * Math.sin(tSec * 10.5)) * gIn * (1 - smoothstep(0.53, 0.59, p));
        const hg = ctx.createRadialGradient(cw * 0.48, ch * 0.58, 10, cw * 0.48, ch * 0.58, cw * 0.42);
        hg.addColorStop(0, `rgba(255, 172, 78, ${flicker.toFixed(3)})`);
        hg.addColorStop(1, 'rgba(255, 140, 40, 0)');
        ctx.fillStyle = hg;
        ctx.fillRect(0, 0, cw, ch);
      }

      // Room 3: THE KITCHEN & DINING (Veined Marble Island & Globe Pendants, 0.53 .. 0.79)
      if (p >= 0.53 && p < 0.80) {
        const kIn = smoothstep(0.53, 0.59, p);
        const kProg = clamp((p - 0.53) / 0.25, 0, 1);
        const kScale = 1.0 + kProg * 0.32;
        const kPanX = (-0.07 + kProg * 0.12) - ptr.sx * 0.024;
        drawCoverImage(plates.kitchen, kScale, kPanX, ptr.sy * 0.018, kIn);
        drawArchitecturalPortal(clamp((p - 0.535) / 0.055, 0, 1), 'limestone');
      }

      // Room 4: THE STUDY -> 3D OPTICAL LAPTOP SCREEN ZOOM! (0.74 .. 1.00)
      if (p >= 0.74) {
        const sIn = smoothstep(0.74, 0.79, p);
        const sProg = clamp((p - 0.74) / 0.26, 0, 1);
        const sScale = 1.0 + Math.pow(sProg, 1.65) * 1.55;
        const sPanX = -ptr.sx * 0.02 * freeLookFade;
        const sPanY = -sProg * 0.06 + ptr.sy * 0.015 * freeLookFade;
        drawCoverImage(plates.study, sScale, sPanX, sPanY, sIn);
        drawArchitecturalPortal(clamp((p - 0.745) / 0.055, 0, 1), 'walnut');

        // Project the 3D Study Desk Laptop Screen & Zoom Seamlessly to 100% Fullscreen at p = 1.00!
        const vx = selectedCfg.x;
        const vy = 1.6;
        const vz = 0.8;
        const tl = project3D(vx + 11.5 - 0.276, vy + 0.97 + 0.1725, vz - 19.475);
        const br = project3D(vx + 11.5 + 0.276, vy + 0.97 - 0.1725, vz - 19.475);

        if (tl.inFront && br.inFront && sIn > 0.05) {
          const fullLock = smoothstep(0.91, 0.995, p);
          const lx = tl.sx * (1 - fullLock) + 0 * fullLock;
          const ly = tl.sy * (1 - fullLock) + 0 * fullLock;
          const lw = Math.max(16, (br.sx - tl.sx) * (1 - fullLock) + cw * fullLock);
          const lh = Math.max(10, (br.sy - tl.sy) * (1 - fullLock) + ch * fullLock);

          ctx.save();
          ctx.globalAlpha = sIn;
          // Brushed dark bezel around 3D laptop lid (fades away cleanly at fullscreen lock)
          const pad = Math.max(2, lw * 0.018) * (1 - fullLock);
          if (pad > 0.5) {
            ctx.fillStyle = '#12161c';
            ctx.fillRect(lx - pad, ly - pad, lw + pad * 2, lh + pad * 2);
            ctx.strokeStyle = 'rgba(205, 214, 226, 0.55)';
            ctx.lineWidth = 1.2;
            ctx.strokeRect(lx - pad, ly - pad, lw + pad * 2, lh + pad * 2);
          }
          ctx.drawImage(laptopScreen.canvas, lx, ly, lw, lh);
          ctx.restore();
        }
      }
    }

    ctx.restore();
    callbacks.onFrameProgress?.(p);
  }

  let visible = true;
  let lastWakeMs = performance.now();
  let lastRenderMs = 0;

  const wake = () => {
    lastWakeMs = performance.now();
  };
  viewportEl.addEventListener('pointermove', wake, { passive: true });
  window.addEventListener('scroll', wake, { passive: true });
  window.addEventListener('resize', wake, { passive: true });

  const obs = new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? true;
      if (visible) wake();
    },
    { threshold: 0.001 }
  );
  obs.observe(viewportEl);

  function tick(now) {
    const needsCatchup = Math.abs(targetProgress - smoothProgress) > 0.0004;
    if ((!visible || document.hidden) && !needsCatchup) return;

    const isActive = needsCatchup || now - lastWakeMs < 1400;
    const minInterval = isActive ? 0 : 120;
    if (now - lastRenderMs < minInterval) return;

    lastRenderMs = now;
    renderFrame(now * 0.001);
  }

  // Paint frame 0 immediately so canvas is crisp on first paint
  renderFrame(0);
  activeCanvas.classList.add('is-ready');

  return {
    mode: 'software3d',
    tick,
    setTargetProgress(p, immediate = false) {
      targetProgress = clamp(p, 0, 1);
      lastWakeMs = performance.now();
      if (immediate) {
        smoothProgress = targetProgress;
        renderFrame(lastWakeMs * 0.001);
      }
    },
    selectVilla(idx) {
      lastWakeMs = performance.now();
      return selectActiveVilla(idx);
    },
    setExternalHoverVilla(idx) {
      lastWakeMs = performance.now();
      externalHoverIdx = idx >= 0 && idx <= 3 ? idx : -1;
    },
    projectVillaPeak,
    getSelectedVilla: () => VILLA_CATALOG[selectedVillaIdx],
  };
}

function isSoftwareWebGL(gl) {
  try {
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererStr = String(
      (dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : '') ||
      gl.getParameter(gl.RENDERER) ||
      ''
    );
    const vendorStr = String(
      (dbg ? gl.getParameter(dbg.UNMASKED_VENDOR_WEBGL) : '') ||
      gl.getParameter(gl.VENDOR) ||
      ''
    );
    const combined = `${vendorStr} ${rendererStr}`;
    return /SwiftShader|Software|llvmpipe|Basic Render|SubZero|Disabled|Google Inc\.\s*\(Google\)/i.test(combined);
  } catch {
    return false;
  }
}

/* ============================================================================
   PRIMARY HARDWARE-ACCELERATED THREE.JS WEBGL2 3D ENGINE
   (Automatically avoids CPU SwiftShader stalls & adapts DPR/Mirror for 60fps!)
============================================================================ */

export function initSolmereWalkthrough(canvas, viewportEl, callbacks = {}) {
  if (!canvas || !viewportEl) return null;

  const preferAntialias = (window.devicePixelRatio || 1) <= 1.25;
  const ctxAttrs = {
    antialias: preferAntialias,
    alpha: false,
    powerPreference: 'high-performance',
  };

  // Probe on a 1x1 offscreen canvas first so dom.canvas stays untouched if SwiftShader/disabled!
  let useHardwareWebGL = false;
  try {
    const probe = document.createElement('canvas');
    probe.width = 1;
    probe.height = 1;
    const probeGl = probe.getContext('webgl2', ctxAttrs) || probe.getContext('webgl', ctxAttrs);
    if (probeGl && !isSoftwareWebGL(probeGl)) {
      useHardwareWebGL = true;
    }
    if (probeGl) {
      try { probeGl.getExtension('WEBGL_lose_context')?.loseContext(); } catch {}
    }
  } catch {
    useHardwareWebGL = false;
  }

  if (!useHardwareWebGL) {
    return initSoftware3DWalkthrough(canvas, viewportEl, callbacks);
  }

  let gl = null;
  try {
    gl = canvas.getContext('webgl2', ctxAttrs) || canvas.getContext('webgl', ctxAttrs);
  } catch {
    gl = null;
  }
  if (!gl) {
    return initSoftware3DWalkthrough(canvas, viewportEl, callbacks);
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      context: gl,
      ...ctxAttrs,
    });
  } catch {
    const cleanCanvas = canvas.cloneNode(false);
    canvas.replaceWith(cleanCanvas);
    return initSoftware3DWalkthrough(cleanCanvas, viewportEl, callbacks);
  }

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.setClearColor(0x061020, 1);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x081529, 0.0055);

  const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.08, 260);
  const mirrorCam = camera.clone();

  const world = buildSolmere3DWorld(scene);

  const mirrorRT = new THREE.WebGLRenderTarget(512, 288, {
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    type: THREE.UnsignedByteType,
  });

  const textureMatrix = new THREE.Matrix4();
  const lakeMat = new THREE.ShaderMaterial({
    uniforms: {
      uMirrorTex: { value: mirrorRT.texture },
      uTextureMatrixEnabled: { value: 1.0 },
      uTextureMatrix: { value: textureMatrix },
      uTime: { value: 0 },
      uCamPos: { value: new THREE.Vector3() },
    },
    vertexShader: LAKE_VERT,
    fragmentShader: LAKE_FRAG,
  });

  const lakeMesh = new THREE.Mesh(new THREE.PlaneGeometry(240, 150, 1, 1), lakeMat);
  lakeMesh.rotation.x = -Math.PI * 0.5;
  lakeMesh.position.set(0, 0.0, 68.0);
  scene.add(lakeMesh);

  let splines = buildCameraSplines(world.getSelectedVilla().x);
  let targetProgress = 0;
  let smoothProgress = 0;
  let hoveredVillaIdx = -1;
  let externalHoverIdx = -1;
  let viewAspect = 16 / 9;
  let mirrorPassEnabled = true;
  let slowFrameStreak = 0;

  function resize(forceLowDpr = false) {
    const w = Math.max(1, viewportEl.clientWidth || window.innerWidth);
    const h = Math.max(1, viewportEl.clientHeight || window.innerHeight);
    const maxDpr = forceLowDpr ? 1.0 : w < 760 ? 1.2 : 1.5;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);

    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);

    viewAspect = w / h;
    camera.fov = viewAspect < 1.0 ? 56 : 42;
    camera.aspect = viewAspect;
    camera.updateProjectionMatrix();

    mirrorRT.setSize(Math.max(256, Math.round(w * 0.45)), Math.max(144, Math.round(h * 0.45)));
  }
  resize();
  window.addEventListener('resize', () => resize(!mirrorPassEnabled));

  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const ptr = { x: 0, y: 0, sx: 0, sy: 0 };
  const projTmp = new THREE.Vector3();

  function projectVillaPeak(idx) {
    const rect = viewportEl.getBoundingClientRect();
    const cfg = VILLA_CATALOG[clamp(idx, 0, 3)];
    projTmp.set(cfg.x, 12.6, 0.8).project(camera);
    return {
      sx: (projTmp.x * 0.5 + 0.5) * Math.max(1, rect.width),
      sy: (-projTmp.y * 0.5 + 0.5) * Math.max(1, rect.height),
    };
  }

  let lastWakeMs = performance.now();
  let lastRenderMs = 0;
  const wake = () => {
    lastWakeMs = performance.now();
  };

  function updateRaycast(clientX, clientY) {
    wake();
    const rect = viewportEl.getBoundingClientRect();
    ndc.x = ((clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    ndc.y = -(((clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);

    ptr.x = ndc.x;
    ptr.y = ndc.y;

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
      const peak = projectVillaPeak(hitIdx);
      callbacks.onVillaHover?.(cfg, peak.sx, peak.sy);
    } else if (externalHoverIdx === -1) {
      callbacks.onVillaHover?.(null, 0, 0);
    }

    return hitIdx;
  }

  viewportEl.addEventListener('pointermove', (e) => updateRaycast(e.clientX, e.clientY), { passive: true });
  viewportEl.addEventListener('pointerleave', () => {
    hoveredVillaIdx = -1;
    viewportEl.style.cursor = '';
    if (externalHoverIdx === -1) callbacks.onVillaHover?.(null, 0, 0);
  });
  window.addEventListener('scroll', wake, { passive: true });

  viewportEl.addEventListener('click', (e) => {
    if (e.target.closest('button, a, nav, header')) return;
    if (smoothProgress > 0.11) return;

    const hitIdx = updateRaycast(e.clientX, e.clientY);
    if (hitIdx !== -1) {
      const chosenCfg = selectActiveVilla(hitIdx);
      callbacks.onVillaClick?.(chosenCfg);
    }
  });

  function selectActiveVilla(idx) {
    wake();
    const cfg = world.selectVilla(idx);
    splines = buildCameraSplines(cfg.x);
    return cfg;
  }

  let visible = true;
  const obs = new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? true;
      if (visible) wake();
    },
    { threshold: 0.001 }
  );
  obs.observe(viewportEl);

  const camPos = new THREE.Vector3();
  const camLook = new THREE.Vector3();

  function renderStep(t) {
    const startMs = performance.now();

    ptr.sx += (ptr.x - ptr.sx) * 0.06;
    ptr.sy += (ptr.y - ptr.sy) * 0.06;

    smoothProgress += (targetProgress - smoothProgress) * 0.12;
    const p = clamp(smoothProgress, 0, 1);

    splines.posCurve.getPointAt(p, camPos);
    splines.lookCurve.getPointAt(p, camLook);

    const freeLookFade = 1.0 - Math.max(0, (p - 0.88) / 0.12);
    const swayX = ptr.sx * 0.55 * freeLookFade;
    const swayY = ptr.sy * 0.26 * freeLookFade;
    const portraitLakePullback = viewAspect < 1.0
      ? (1.0 - smoothstep(0.0, 0.16, p)) * clamp((1.18 / viewAspect - 1.0) * 33.0, 0, 56.0)
      : 0;

    camera.position.set(camPos.x + swayX * 0.35, camPos.y + swayY * 0.25 + portraitLakePullback * 0.04, camPos.z + portraitLakePullback);
    camera.lookAt(camLook.x + swayX, camLook.y + swayY, camLook.z);
    camera.updateMatrixWorld();

    const activeHover = hoveredVillaIdx !== -1 ? hoveredVillaIdx : externalHoverIdx;
    const doorOpen = p < 0.09 ? 0 : p < 0.20 ? (p - 0.09) / 0.11 : p < 0.36 ? 1 : Math.max(0, 1 - (p - 0.36) / 0.1);
    world.updateWorldAnimations(t, p <= 0.11 ? activeHover : -1, doorOpen, camera.position, p);

    scene.fog.density = p > 0.21 ? 0.0012 : 0.0055;

    if (p < 0.25) {
      if (mirrorPassEnabled) {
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
      }

      lakeMat.uniforms.uTextureMatrixEnabled.value = mirrorPassEnabled ? 1.0 : 0.0;
      lakeMat.uniforms.uTime.value = t;
      lakeMat.uniforms.uCamPos.value.copy(camera.position);
    }

    renderer.render(scene, camera);
    callbacks.onFrameProgress?.(p);

    // Real-time 60fps GPU Frame-Budget Guard: if integrated/mobile GPU exceeds 28ms,
    // automatically switch lake to single-pass shader & 1.0x DPR to lock 60fps!
    const costMs = performance.now() - startMs;
    if (mirrorPassEnabled && t > 0.25 && costMs > 28) {
      slowFrameStreak++;
      if (slowFrameStreak >= 3) {
        mirrorPassEnabled = false;
        resize(true);
      }
    } else {
      slowFrameStreak = 0;
    }
  }

  function tick(now) {
    const needsCatchup = Math.abs(targetProgress - smoothProgress) > 0.0004;
    if ((!visible || document.hidden) && !needsCatchup) return;

    const isActive = needsCatchup || now - lastWakeMs < 1400;
    const minInterval = isActive ? 0 : 120;
    if (now - lastRenderMs < minInterval) return;

    lastRenderMs = now;
    renderStep(now * 0.001);
  }

  renderStep(0);
  canvas.classList.add('is-ready');

  return {
    mode: 'webgl',
    tick,
    setTargetProgress(p, immediate = false) {
      targetProgress = clamp(p, 0, 1);
      wake();
      if (immediate) {
        smoothProgress = targetProgress;
        renderStep(performance.now() * 0.001);
      }
    },
    selectVilla: selectActiveVilla,
    setExternalHoverVilla(idx) {
      wake();
      externalHoverIdx = idx >= 0 && idx <= 3 ? idx : -1;
    },
    projectVillaPeak,
    getSelectedVilla: () => world.getSelectedVilla(),
  };
}
