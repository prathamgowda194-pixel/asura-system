// ============================================================================
// RAJ'S EVENTS — HARDENED VARIATION 2 WEBGL2 FBO REFRACTION ENGINE
// Zero-lag adaptive mobile GPU scaling, half-res FBO refraction, lazy font
// textures, debounced URL-bar resize guard, and automatic pause when hidden
// or covered by opaque fullscreen sections.
// ============================================================================

export function createWebGLEngine(canvas) {
  const THREE = window.THREE;
  if (!THREE || !canvas) return null;

  const isCoarsePointer = () =>
    window.innerWidth <= 960 || (window.matchMedia && window.matchMedia("(pointer: coarse)").matches);

  let isMobile = isCoarsePointer();

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !isMobile,
    alpha: false,
    powerPreference: "high-performance",
    stencil: false
  });
  renderer.setClearColor(0x030305, 1);
  renderer.autoClear = false;

  // Handle WebGL context loss gracefully on constrained mobile GPUs
  let contextLost = false;
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    contextLost = true;
  });
  canvas.addEventListener("webglcontextrestored", () => {
    contextLost = false;
  });

  const camera = new THREE.PerspectiveCamera(40, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 100);
  camera.position.set(0, 0, 7.6);

  const bgScene = new THREE.Scene();
  const fgScene = new THREE.Scene();

  const getEffectiveDpr = () => Math.min(window.devicePixelRatio || 1, isMobile ? 1.35 : 1.75);
  const getFboScale = () => (isMobile ? 0.52 : 0.74);

  const screenResolution = new THREE.Vector2(1, 1);
  const fbo = new THREE.WebGLRenderTarget(2, 2, {
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    format: THREE.RGBAFormat,
    depthBuffer: false,
    stencilBuffer: false
  });

  // --------------------------------------------------------------------------
  // 1. CONCAVE CURVED 3D ARCHITECTURAL STUDIO GRID + 45° DIAGONAL BEAMS SHADER
  // --------------------------------------------------------------------------
  const segX = isMobile ? 28 : 44;
  const segY = isMobile ? 18 : 26;
  const wallGeo = new THREE.PlaneGeometry(18.5, 11.2, segX, segY);
  const posAttr = wallGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const y = posAttr.getY(i);
    const zCurve = -(x * x) * 0.042 - (y * y) * 0.016;
    posAttr.setZ(i, zCurve);
  }
  wallGeo.computeVertexNormals();

  const wallUniforms = {
    uTime: { value: 0 },
    uStripeIntensity: { value: 1.0 },
    uEmeraldMix: { value: 0.0 },
    uLilacMix: { value: 0.0 },
    uCardGlow: { value: 0.0 },
    uCardTint: { value: new THREE.Color("#D9A441") },
    uGridOpacity: { value: 1.0 }
  };

  const wallMat = new THREE.ShaderMaterial({
    uniforms: wallUniforms,
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vPos;
      void main() {
        vUv = uv;
        vPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      precision mediump float;
      varying vec2 vUv;
      varying vec3 vPos;

      uniform float uTime;
      uniform float uStripeIntensity;
      uniform float uEmeraldMix;
      uniform float uLilacMix;
      uniform float uCardGlow;
      uniform vec3 uCardTint;
      uniform float uGridOpacity;

      void main() {
        vec3 baseObsidian = vec3(0.012, 0.012, 0.018);
        vec3 baseEmerald  = vec3(0.008, 0.036, 0.020);
        vec3 baseLilac    = vec3(0.085, 0.068, 0.135);

        vec3 col = mix(baseObsidian, baseEmerald, uEmeraldMix);
        col = mix(col, baseLilac, uLilacMix);

        vec2 cUv = (vUv - 0.5) * 2.0;

        // 45-degree brutalist platinum-silver diagonal architectural beams (Page 1 Variation 2)
        if (uStripeIntensity > 0.001) {
          float diagCoord = (vPos.x * 0.62 - vPos.y * 0.62) + sin(uTime * 0.18) * 0.16;
          float wave = fract(diagCoord * 0.48);
          float band = smoothstep(0.46, 0.495, wave) * (1.0 - smoothstep(0.86, 0.895, wave));

          float hMask = 1.0 - smoothstep(0.25, 0.58, abs(cUv.x));
          float vMask = 1.0 - smoothstep(0.46, 0.78, abs(cUv.y));
          float stripeMask = band * hMask * vMask * uStripeIntensity;

          float sheen = 0.72 + 0.28 * smoothstep(-0.6, 0.6, cUv.y);
          vec3 platinum = vec3(0.83, 0.85, 0.89) * sheen;
          col = mix(col, platinum, stripeMask * 0.82);
        }

        if (uCardGlow > 0.001) {
          float radial = exp(-dot(cUv * vec2(1.15, 1.35), cUv * vec2(1.15, 1.35)) * 1.45);
          col += uCardTint * radial * 0.24 * uCardGlow;
        }

        if (uEmeraldMix > 0.001) {
          float emGlow = exp(-dot(cUv * vec2(1.25, 1.15), cUv * vec2(1.25, 1.15)) * 1.6);
          col += vec3(0.03, 0.34, 0.18) * emGlow * 0.52 * uEmeraldMix;
        }

        // Concave architectural wireframe grid (20 x 12 cells)
        vec2 gridCells = vec2(20.0, 12.0);
        vec2 g = fract(vUv * gridCells);
        float lineX = 1.0 - smoothstep(0.0, 0.024, min(g.x, 1.0 - g.x));
        float lineY = 1.0 - smoothstep(0.0, 0.032, min(g.y, 1.0 - g.y));
        float gridLine = max(lineX, lineY);

        float edgeFade = (1.0 - smoothstep(0.76, 1.02, abs(cUv.x))) * (1.0 - smoothstep(0.72, 1.0, abs(cUv.y)));

        vec3 gridColor = mix(vec3(0.26, 0.28, 0.34), vec3(0.14, 0.68, 0.42), uEmeraldMix);
        gridColor = mix(gridColor, vec3(0.74, 0.64, 0.96), uLilacMix);
        col += gridColor * gridLine * 0.34 * edgeFade * uGridOpacity;

        // Crisp tiny "+" crosshairs at major intersections
        vec2 majorCells = gridCells * 0.5;
        vec2 m = fract(vUv * majorCells + 0.5) - 0.5;
        vec2 mAspect = vec2(m.x, m.y * (11.2 / 18.5) * (majorCells.x / majorCells.y));
        float crossH = step(abs(mAspect.x), 0.055) * (1.0 - smoothstep(0.0, 0.012, abs(mAspect.y)));
        float crossV = step(abs(mAspect.y), 0.055) * (1.0 - smoothstep(0.0, 0.012, abs(mAspect.x)));
        float crosshair = max(crossH, crossV) * edgeFade;
        vec3 crossCol = mix(vec3(0.76, 0.79, 0.85), vec3(0.42, 0.98, 0.68), uEmeraldMix);
        col += crossCol * crosshair * 0.55 * uGridOpacity;

        gl_FragColor = vec4(col, 1.0);
      }
    `,
    depthWrite: false
  });

  const curvedWall = new THREE.Mesh(wallGeo, wallMat);
  curvedWall.position.set(0, 0, -2.5);
  bgScene.add(curvedWall);

  // --------------------------------------------------------------------------
  // 2. COMPACT CRISP 3D TYPOGRAPHY PLANES (LOW VRAM, ZERO STARTUP STUTTER!)
  // --------------------------------------------------------------------------
  const texW = isMobile ? 1024 : 1536;
  const texH = isMobile ? 320 : 480;

  function makeWordTexture(word, { fill = "#FFFFFF", fontScale = 0.72, stretchX = 1.16 } = {}) {
    const c = document.createElement("canvas");
    c.width = texW;
    c.height = texH;
    const ctx = c.getContext("2d");
    ctx.clearRect(0, 0, texW, texH);

    ctx.save();
    ctx.translate(texW / 2, texH / 2 + Math.round(texH * 0.036));
    ctx.scale(stretchX, 1.0);
    const px = Math.round(texH * fontScale);
    ctx.font = `900 ${px}px "Montserrat", "Plus Jakarta Sans", Arial Black, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = fill;
    ctx.fillText(word, 0, 0);
    ctx.restore();

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.generateMipmaps = false;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.needsUpdate = true;
    return tex;
  }

  let heroTex = makeWordTexture("RAJ'S", { fill: "#FFFFFF", fontScale: 0.74, stretchX: 1.18 });
  let worksTex = null;
  let servicesTex = null;

  const heroPlaneMat = new THREE.MeshBasicMaterial({ map: heroTex, transparent: true, opacity: 1.0, depthWrite: false });
  const worksPlaneMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.0, depthWrite: false });
  const servicesPlaneMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.0, depthWrite: false });

  const heroTextPlane = new THREE.Mesh(new THREE.PlaneGeometry(10.2, 3.2), heroPlaneMat);
  heroTextPlane.position.set(0, -0.1, -1.25);
  bgScene.add(heroTextPlane);

  const worksTextPlane = new THREE.Mesh(new THREE.PlaneGeometry(10.0, 3.1), worksPlaneMat);
  worksTextPlane.position.set(0, -0.06, -1.3);
  worksTextPlane.visible = false;
  bgScene.add(worksTextPlane);

  const servicesTextPlane = new THREE.Mesh(new THREE.PlaneGeometry(11.4, 3.5), servicesPlaneMat);
  servicesTextPlane.position.set(0, 1.08, -1.7);
  servicesTextPlane.visible = false;
  bgScene.add(servicesTextPlane);

  // Build secondary word textures lazily after first paint + refresh once Montserrat is ready
  const ensureSecondaryTextures = () => {
    if (!worksTex) {
      worksTex = makeWordTexture("WORKS", { fill: "#E5E7EB", fontScale: 0.64, stretchX: 1.14 });
      worksPlaneMat.map = worksTex;
      worksPlaneMat.needsUpdate = true;
    }
    if (!servicesTex) {
      servicesTex = makeWordTexture("SERVICES", { fill: "#FFFFFF", fontScale: 0.56, stretchX: 1.08 });
      servicesPlaneMat.map = servicesTex;
      servicesPlaneMat.needsUpdate = true;
    }
  };

  const idleSchedule = window.requestIdleCallback || ((fn) => setTimeout(fn, 280));
  idleSchedule(ensureSecondaryTextures);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      idleSchedule(() => {
        if (heroTex) heroTex.dispose();
        heroTex = makeWordTexture("RAJ'S", { fill: "#FFFFFF", fontScale: 0.74, stretchX: 1.18 });
        heroPlaneMat.map = heroTex;
        heroPlaneMat.needsUpdate = true;

        if (worksTex) worksTex.dispose();
        worksTex = makeWordTexture("WORKS", { fill: "#E5E7EB", fontScale: 0.64, stretchX: 1.14 });
        worksPlaneMat.map = worksTex;
        worksPlaneMat.needsUpdate = true;

        if (servicesTex) servicesTex.dispose();
        servicesTex = makeWordTexture("SERVICES", { fill: "#FFFFFF", fontScale: 0.56, stretchX: 1.08 });
        servicesPlaneMat.map = servicesTex;
        servicesPlaneMat.needsUpdate = true;
      });
    });
  }

  // --------------------------------------------------------------------------
  // 3. SCULPTED HOLLOW BEVELED CRYSTAL GLASS TRIANGLE PRISM (FBO REFRACTION!)
  // --------------------------------------------------------------------------
  const outerShape = new THREE.Shape();
  outerShape.moveTo(0, 1.88);
  outerShape.lineTo(1.74, -1.16);
  outerShape.lineTo(-1.74, -1.16);
  outerShape.closePath();

  const innerHole = new THREE.Path();
  innerHole.moveTo(0, 0.94);
  innerHole.lineTo(-0.88, -0.60);
  innerHole.lineTo(0.88, -0.60);
  innerHole.closePath();
  outerShape.holes.push(innerHole);

  const prismGeo = new THREE.ExtrudeGeometry(outerShape, {
    depth: 0.46,
    bevelEnabled: true,
    bevelThickness: 0.14,
    bevelSize: 0.12,
    bevelSegments: isMobile ? 3 : 5,
    curveSegments: 1
  });
  prismGeo.center();
  prismGeo.computeVertexNormals();

  const prismUniforms = {
    uSceneTex: { value: fbo.texture },
    uResolution: { value: screenResolution.clone() },
    uTime: { value: 0 },
    uOpacity: { value: 1.0 },
    uRefractPower: { value: 0.085 },
    uDispersion: { value: 0.022 },
    uEmeraldMode: { value: 0.0 },
    uTintColor: { value: new THREE.Color("#FFFFFF") },
    uTintMix: { value: 0.0 }
  };

  const prismMat = new THREE.ShaderMaterial({
    uniforms: prismUniforms,
    transparent: true,
    depthWrite: true,
    side: THREE.FrontSide,
    vertexShader: `
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      precision mediump float;
      varying vec3 vNormalView;
      varying vec3 vViewDir;

      uniform sampler2D uSceneTex;
      uniform vec2 uResolution;
      uniform float uTime;
      uniform float uOpacity;
      uniform float uRefractPower;
      uniform float uDispersion;
      uniform float uEmeraldMode;
      uniform vec3 uTintColor;
      uniform float uTintMix;

      void main() {
        vec3 N = normalize(vNormalView);
        vec3 V = normalize(vViewDir);
        vec2 screenUv = gl_FragCoord.xy / uResolution;

        float ndotv = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = pow(1.0 - ndotv, 2.75);

        vec2 refrVec = N.xy * uRefractPower * (0.65 + fresnel * 1.15);
        vec2 uvR = clamp(screenUv - refrVec * (1.0 + uDispersion * 15.0), 0.003, 0.997);
        vec2 uvG = clamp(screenUv - refrVec, 0.003, 0.997);
        vec2 uvB = clamp(screenUv - refrVec * (1.0 - uDispersion * 15.0), 0.003, 0.997);

        float r = texture2D(uSceneTex, uvR).r;
        float g = texture2D(uSceneTex, uvG).g;
        float b = texture2D(uSceneTex, uvB).b;
        vec3 glassCol = vec3(r, g, b);

        glassCol = mix(glassCol * 0.92, glassCol * 1.24, smoothstep(0.15, 0.85, fresnel));

        vec3 L1 = normalize(vec3(0.55, 0.82, 0.75));
        vec3 L2 = normalize(vec3(-0.72, -0.40, 0.55));
        float spec1 = pow(max(dot(N, normalize(L1 + V)), 0.0), 82.0);
        float spec2 = pow(max(dot(N, normalize(L2 + V)), 0.0), 38.0);

        float iridPhase = dot(N, vec3(0.7, 0.4, 0.5)) * 7.5 + uTime * 0.45;
        vec3 irid = 0.5 + 0.5 * cos(iridPhase + vec3(0.0, 2.09, 4.18));
        float edgeBevel = smoothstep(0.18, 0.88, fresnel);

        vec3 chromeRim = vec3(0.92, 0.95, 1.0) * (fresnel * 0.60 + spec1 * 1.12 + spec2 * 0.35);
        chromeRim += irid * edgeBevel * (0.20 + uDispersion * 7.5);

        vec3 emeraldInterior = mix(vec3(0.03, 0.45, 0.24), vec3(0.18, 0.98, 0.56), fresnel);
        vec3 emeraldCol = glassCol * vec3(0.55, 1.55, 0.95) + emeraldInterior * (0.36 + fresnel * 0.55);
        emeraldCol += vec3(0.72, 1.0, 0.86) * (spec1 * 1.2 + spec2 * 0.45);

        vec3 finalCol = glassCol + chromeRim;
        finalCol = mix(finalCol, finalCol * (0.78 + uTintColor * 0.48) + uTintColor * fresnel * 0.28, uTintMix);
        finalCol = mix(finalCol, emeraldCol, uEmeraldMode);

        gl_FragColor = vec4(finalCol, uOpacity);
      }
    `
  });

  const prismGroup = new THREE.Group();
  prismGroup.add(new THREE.Mesh(prismGeo, prismMat));

  const edgesGeo = new THREE.EdgesGeometry(prismGeo, 24);
  const edgesMat = new THREE.LineBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.32,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  prismGroup.add(new THREE.LineSegments(edgesGeo, edgesMat));
  fgScene.add(prismGroup);

  // --------------------------------------------------------------------------
  // 4. DETERMINISTIC STATE PARAMS & ADAPTIVE RESIZE GUARD
  // --------------------------------------------------------------------------
  const params = {
    pointerX: 0,
    pointerY: 0,
    targetPX: 0,
    targetPY: 0,
    introScale: 1.0,
    canvasCovered: false,

    heroTextOpacity: 1.0,
    heroTextScale: 1.0,
    worksTextOpacity: 0.0,
    servicesTextOpacity: 0.0,
    servicesTextX: 0.0,
    servicesTextScale: 1.0,

    stripeIntensity: 1.0,
    emeraldMix: 0.0,
    lilacMix: 0.0,
    cardGlow: 0.0,
    cardTintHex: "#D9A441",
    gridOpacity: 1.0,

    prismOpacity: 1.0,
    prismScale: 1.0,
    prismPosX: 0.0,
    prismPosY: -0.05,
    prismPosZ: 0.52,
    prismRotX: 0.0,
    prismRotY: 0.0,
    prismRotZ: 0.0,
    prismEmerald: 0.0,
    prismDispersion: 0.022,
    prismTintMix: 0.0
  };

  const smoothTint = new THREE.Color("#D9A441");
  const targetTint = new THREE.Color("#D9A441");

  let lastW = 0;
  let lastH = 0;

  function applyResize(force = false) {
    const w = window.innerWidth;
    const h = window.innerHeight;

    // Ignore mobile browser URL-bar height micro-jiggles when width hasn't changed!
    if (!force && w === lastW && Math.abs(h - lastH) < 120 && isMobile) {
      return;
    }
    lastW = w;
    lastH = h;
    isMobile = isCoarsePointer();

    const aspect = w / Math.max(1, h);
    camera.aspect = aspect;
    camera.updateProjectionMatrix();

    const dpr = getEffectiveDpr();
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);

    // gl_FragCoord uses the actual canvas drawing buffer pixels
    screenResolution.set(Math.max(2, Math.floor(w * dpr)), Math.max(2, Math.floor(h * dpr)));
    prismUniforms.uResolution.value.copy(screenResolution);

    // Render refraction FBO at adaptive half/3-quarter scale for buttery 60fps mobile GPU performance!
    const fboScale = getFboScale();
    fbo.setSize(
      Math.max(2, Math.floor(screenResolution.x * fboScale)),
      Math.max(2, Math.floor(screenResolution.y * fboScale))
    );

    const textFit = aspect < 0.75 ? aspect * 0.76 : aspect < 1.0 ? aspect * 0.84 : Math.min(1.06, aspect / 1.72);
    heroTextPlane.userData.baseScale = Math.max(0.32, textFit);
    worksTextPlane.userData.baseScale = Math.max(0.31, textFit * 0.94);
    servicesTextPlane.userData.baseScale = Math.max(0.36, textFit * 1.10);
    prismGroup.userData.baseScale = aspect < 0.8 ? 0.58 : Math.min(1.02, 0.82 + aspect * 0.1);
  }

  applyResize(true);

  let resizeRaf = 0;
  window.addEventListener(
    "resize",
    () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => applyResize(false));
    },
    { passive: true }
  );

  const clock = new THREE.Clock();

  function renderFrame() {
    // Pause GPU completely when hidden, lost, or covered by opaque Page 4 / Page 7
    if (contextLost || document.hidden || params.canvasCovered) return;

    const t = clock.getElapsedTime();

    // Smooth pointer parallax
    params.pointerX += (params.targetPX - params.pointerX) * 0.08;
    params.pointerY += (params.targetPY - params.pointerY) * 0.08;

    camera.position.x = params.pointerX * (isMobile ? 0.25 : 0.56);
    camera.position.y = -params.pointerY * (isMobile ? 0.16 : 0.34);
    camera.lookAt(0, 0, -0.4);

    // Ensure lazy textures exist before showing WORKS / SERVICES
    if ((params.worksTextOpacity > 0.01 || params.servicesTextOpacity > 0.01) && (!worksTex || !servicesTex)) {
      ensureSecondaryTextures();
    }

    targetTint.set(params.cardTintHex);
    smoothTint.lerp(targetTint, 0.10);

    // Smoothly converge wall uniforms (snappy 0.18 factor so fast scrolls stay tight with zero lag!)
    wallUniforms.uTime.value = t;
    wallUniforms.uStripeIntensity.value += (params.stripeIntensity - wallUniforms.uStripeIntensity.value) * 0.18;
    wallUniforms.uEmeraldMix.value += (params.emeraldMix - wallUniforms.uEmeraldMix.value) * 0.18;
    wallUniforms.uLilacMix.value += (params.lilacMix - wallUniforms.uLilacMix.value) * 0.18;
    wallUniforms.uCardGlow.value += (params.cardGlow - wallUniforms.uCardGlow.value) * 0.18;
    wallUniforms.uCardTint.value.copy(smoothTint);
    wallUniforms.uGridOpacity.value += (params.gridOpacity - wallUniforms.uGridOpacity.value) * 0.22;

    // 3D Typography Planes
    const baseHeroS = heroTextPlane.userData.baseScale || 1.0;
    const finalHeroS = baseHeroS * params.heroTextScale * params.introScale;
    heroTextPlane.scale.set(finalHeroS, finalHeroS, 1);
    heroPlaneMat.opacity = params.heroTextOpacity;
    heroTextPlane.visible = params.heroTextOpacity > 0.005;

    const baseWorksS = worksTextPlane.userData.baseScale || 1.0;
    worksTextPlane.scale.set(baseWorksS, baseWorksS, 1);
    worksPlaneMat.opacity = params.worksTextOpacity;
    worksTextPlane.visible = params.worksTextOpacity > 0.005 && !!worksPlaneMat.map;

    const baseServS = servicesTextPlane.userData.baseScale || 1.0;
    servicesTextPlane.scale.set(baseServS * params.servicesTextScale, baseServS * params.servicesTextScale, 1);
    servicesTextPlane.position.x = params.servicesTextX;
    servicesPlaneMat.opacity = params.servicesTextOpacity;
    servicesTextPlane.visible = params.servicesTextOpacity > 0.005 && !!servicesPlaneMat.map;

    // Sculpted Crystal Prism
    const basePrismS = prismGroup.userData.baseScale || 1.0;
    const s = basePrismS * params.prismScale;
    prismGroup.scale.set(s, s, s);
    prismGroup.position.x += (params.prismPosX - prismGroup.position.x) * 0.18;
    prismGroup.position.y += (params.prismPosY + Math.sin(t * 0.95) * 0.04 - prismGroup.position.y) * 0.18;
    prismGroup.position.z += (params.prismPosZ - prismGroup.position.z) * 0.18;

    const targetRX = params.prismRotX + params.pointerY * 0.22 + Math.sin(t * 0.55) * 0.035;
    const targetRY = params.prismRotY + params.pointerX * 0.32 + Math.cos(t * 0.42) * 0.045;
    prismGroup.rotation.x += (targetRX - prismGroup.rotation.x) * 0.16;
    prismGroup.rotation.y += (targetRY - prismGroup.rotation.y) * 0.16;
    prismGroup.rotation.z += (params.prismRotZ - prismGroup.rotation.z) * 0.16;

    prismUniforms.uTime.value = t;
    prismUniforms.uOpacity.value += (params.prismOpacity - prismUniforms.uOpacity.value) * 0.22;
    prismUniforms.uEmeraldMode.value += (params.prismEmerald - prismUniforms.uEmeraldMode.value) * 0.18;
    prismUniforms.uDispersion.value += (params.prismDispersion - prismUniforms.uDispersion.value) * 0.18;
    prismUniforms.uTintColor.value.copy(smoothTint);
    prismUniforms.uTintMix.value += (params.prismTintMix - prismUniforms.uTintMix.value) * 0.18;

    const showPrism = prismUniforms.uOpacity.value > 0.015;
    prismGroup.visible = showPrism;
    edgesMat.opacity = (0.30 + prismUniforms.uEmeraldMode.value * 0.26) * prismUniforms.uOpacity.value;
    edgesMat.color.set(prismUniforms.uEmeraldMode.value > 0.45 ? 0x6ee7b7 : 0xffffff);

    // PASS 1: Render background into half-res FBO only when prism is actually visible
    if (showPrism) {
      renderer.setRenderTarget(fbo);
      renderer.clear();
      renderer.render(bgScene, camera);
      renderer.setRenderTarget(null);
    }

    // PASS 2: Render background to screen, then crystal prism refracting FBO
    renderer.clear();
    renderer.render(bgScene, camera);
    if (showPrism) {
      renderer.clearDepth();
      renderer.render(fgScene, camera);
    }
  }

  return {
    params,
    renderFrame,
    setPointer(nx, ny) {
      params.targetPX = Math.max(-1, Math.min(1, nx));
      params.targetPY = Math.max(-1, Math.min(1, ny));
    },
    resetPointer() {
      params.targetPX = 0;
      params.targetPY = 0;
    },
    getPointer() {
      return { x: params.pointerX, y: params.pointerY };
    }
  };
}
