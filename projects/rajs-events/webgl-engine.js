// ============================================================================
// RAJ'S EVENTS — VARIATION 2 THREE.JS WEBGL2 FBO REFRACTION & DISPERSION ENGINE
// Implements:
//  - Concave 3D cylindrical studio wireframe grid with crisp "+" crosshairs
//  - 45° diagonal platinum-silver/obsidian architectural beam sweep (Page 1)
//  - Crisp 2048px canvas typography planes ("RAJ'S", "WORKS", "SERVICES") inside bgScene
//  - Real-time FBO (WebGLRenderTarget) refraction + RGB chromatic dispersion shader
//    on a sculpted hollow beveled equilateral crystal glass prism (△)
//  - Page 3 internal matrix emerald glass luminescence + curved grid reflection
//  - Live mouse/pointer 3D parallax camera rig synced to the Pointer Perspective gimbal
// ============================================================================

export function createWebGLEngine(canvas) {
  const THREE = window.THREE;
  if (!THREE || !canvas) return null;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: "high-performance"
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x030305, 1);
  renderer.autoClear = false;

  const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 7.6);

  // Two-pass scenes for real optical glass refraction of background text + stripes + grid
  const bgScene = new THREE.Scene();
  const fgScene = new THREE.Scene();

  const fboResolution = new THREE.Vector2(
    Math.floor(window.innerWidth * renderer.getPixelRatio()),
    Math.floor(window.innerHeight * renderer.getPixelRatio())
  );
  let fbo = new THREE.WebGLRenderTarget(Math.max(2, fboResolution.x), Math.max(2, fboResolution.y), {
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    format: THREE.RGBAFormat
  });

  // --------------------------------------------------------------------------
  // 1. CONCAVE CURVED 3D ARCHITECTURAL STUDIO GRID + 45° DIAGONAL BEAMS SHADER
  // --------------------------------------------------------------------------
  const wallGeo = new THREE.PlaneGeometry(18.5, 11.2, 56, 32);
  const posAttr = wallGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const y = posAttr.getY(i);
    // Concave curved cylindrical architectural studio backdrop (exact Variation 2 silhouette!)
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
      precision highp float;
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
        // Base obsidian studio backdrop (#030305), morphing cleanly per act
        vec3 baseObsidian = vec3(0.012, 0.012, 0.018);
        vec3 baseEmerald  = vec3(0.008, 0.036, 0.020);
        vec3 baseLilac    = vec3(0.085, 0.068, 0.135);

        vec3 col = mix(baseObsidian, baseEmerald, uEmeraldMix);
        col = mix(col, baseLilac, uLilacMix);

        // Centered normalized coordinates
        vec2 cUv = (vUv - 0.5) * 2.0;

        // 45-degree brutalist platinum-silver diagonal architectural stripes (Page 1 Variation 2!)
        if (uStripeIntensity > 0.001) {
          float diagCoord = (vPos.x * 0.62 - vPos.y * 0.62) + sin(uTime * 0.18) * 0.18;
          float wave = fract(diagCoord * 0.48);
          float band = smoothstep(0.46, 0.495, wave) * (1.0 - smoothstep(0.86, 0.895, wave));

          // Contained cleanly inside central architectural window so outer edges & bottom-right UPDATES stay pitch black
          float hMask = 1.0 - smoothstep(0.25, 0.58, abs(cUv.x));
          float vMask = 1.0 - smoothstep(0.46, 0.78, abs(cUv.y));
          float stripeMask = band * hMask * vMask * uStripeIntensity;

          // Subtle vertical platinum sheen gradient inside the silver stripes
          float sheen = 0.72 + 0.28 * smoothstep(-0.6, 0.6, cUv.y);
          vec3 platinum = vec3(0.83, 0.85, 0.89) * sheen;
          col = mix(col, platinum, stripeMask * 0.82);
        }

        // Dynamic live card color bounce on curved grid during Page 2 Works Coverflow
        if (uCardGlow > 0.001) {
          float radial = exp(-dot(cUv * vec2(1.15, 1.35), cUv * vec2(1.15, 1.35)) * 1.45);
          col += uCardTint * radial * 0.24 * uCardGlow;
        }

        // Emerald internal studio illumination on Page 3
        if (uEmeraldMix > 0.001) {
          float emGlow = exp(-dot(cUv * vec2(1.25, 1.15), cUv * vec2(1.25, 1.15)) * 1.6);
          col += vec3(0.03, 0.34, 0.18) * emGlow * 0.52 * uEmeraldMix;
        }

        // Crisp concave architectural wireframe grid (20 x 12 cells)
        vec2 gridCells = vec2(20.0, 12.0);
        vec2 g = fract(vUv * gridCells);
        float lineX = 1.0 - smoothstep(0.0, 0.022, min(g.x, 1.0 - g.x));
        float lineY = 1.0 - smoothstep(0.0, 0.030, min(g.y, 1.0 - g.y));
        float gridLine = max(lineX, lineY);

        // Edge vignette so grid fades seamlessly into obsidian top/bottom/sides
        float edgeFade = (1.0 - smoothstep(0.76, 1.02, abs(cUv.x))) * (1.0 - smoothstep(0.72, 1.0, abs(cUv.y)));

        vec3 gridColor = mix(vec3(0.26, 0.28, 0.34), vec3(0.14, 0.68, 0.42), uEmeraldMix);
        gridColor = mix(gridColor, vec3(0.74, 0.64, 0.96), uLilacMix);
        col += gridColor * gridLine * 0.34 * edgeFade * uGridOpacity;

        // Crisp tiny pure-white "+" calibration crosshairs at every 2nd grid intersection
        vec2 majorCells = gridCells * 0.5;
        vec2 m = fract(vUv * majorCells + 0.5) - 0.5;
        vec2 mAspect = vec2(m.x, m.y * (11.2 / 18.5) * (majorCells.x / majorCells.y));
        float crossH = step(abs(mAspect.x), 0.055) * (1.0 - smoothstep(0.0, 0.011, abs(mAspect.y)));
        float crossV = step(abs(mAspect.y), 0.055) * (1.0 - smoothstep(0.0, 0.011, abs(mAspect.x)));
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
  // 2. MONUMENTAL 3D TYPOGRAPHY PLANES INSIDE bgScene (REFRACTED BY PRISM!)
  // --------------------------------------------------------------------------
  function makeWordTexture(word, { fill = "#FFFFFF", fontScale = 0.72, stretchX = 1.16, strokeOnly = false } = {}) {
    const c = document.createElement("canvas");
    c.width = 2048;
    c.height = 640;
    const ctx = c.getContext("2d");
    ctx.clearRect(0, 0, c.width, c.height);

    ctx.save();
    ctx.translate(c.width / 2, c.height / 2 + 24);
    ctx.scale(stretchX, 1.0);
    const px = Math.round(c.height * fontScale);
    ctx.font = `900 ${px}px "Montserrat", "Plus Jakarta Sans", Arial Black, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    if (strokeOnly) {
      ctx.strokeStyle = fill;
      ctx.lineWidth = 6;
      ctx.strokeText(word, 0, 0);
    } else {
      ctx.fillStyle = fill;
      ctx.fillText(word, 0, 0);
    }
    ctx.restore();

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    return tex;
  }

  let heroTex = makeWordTexture("RAJ'S", { fill: "#FFFFFF", fontScale: 0.74, stretchX: 1.18 });
  let worksTex = makeWordTexture("WORKS", { fill: "#E5E7EB", fontScale: 0.64, stretchX: 1.14 });
  let servicesTex = makeWordTexture("SERVICES", { fill: "#FFFFFF", fontScale: 0.56, stretchX: 1.08 });

  const heroPlaneMat = new THREE.MeshBasicMaterial({ map: heroTex, transparent: true, opacity: 1.0, depthWrite: false });
  const worksPlaneMat = new THREE.MeshBasicMaterial({ map: worksTex, transparent: true, opacity: 0.0, depthWrite: false });
  const servicesPlaneMat = new THREE.MeshBasicMaterial({ map: servicesTex, transparent: true, opacity: 0.0, depthWrite: false });

  const heroTextPlane = new THREE.Mesh(new THREE.PlaneGeometry(10.2, 3.2), heroPlaneMat);
  heroTextPlane.position.set(0, -0.1, -1.25);
  bgScene.add(heroTextPlane);

  const worksTextPlane = new THREE.Mesh(new THREE.PlaneGeometry(10.0, 3.1), worksPlaneMat);
  worksTextPlane.position.set(0, -0.06, -1.3);
  bgScene.add(worksTextPlane);

  const servicesTextPlane = new THREE.Mesh(new THREE.PlaneGeometry(11.4, 3.5), servicesPlaneMat);
  servicesTextPlane.position.set(0, 1.08, -1.7);
  bgScene.add(servicesTextPlane);

  // Re-render razor-sharp textures once Google Font Montserrat 900 finishes loading
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      heroTex.dispose();
      worksTex.dispose();
      servicesTex.dispose();
      heroTex = makeWordTexture("RAJ'S", { fill: "#FFFFFF", fontScale: 0.74, stretchX: 1.18 });
      worksTex = makeWordTexture("WORKS", { fill: "#E5E7EB", fontScale: 0.64, stretchX: 1.14 });
      servicesTex = makeWordTexture("SERVICES", { fill: "#FFFFFF", fontScale: 0.56, stretchX: 1.08 });
      heroPlaneMat.map = heroTex;
      worksPlaneMat.map = worksTex;
      servicesPlaneMat.map = servicesTex;
      heroPlaneMat.needsUpdate = true;
      worksPlaneMat.needsUpdate = true;
      servicesPlaneMat.needsUpdate = true;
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
    bevelSegments: 5,
    curveSegments: 1
  });
  prismGeo.center();
  prismGeo.computeVertexNormals();

  const prismUniforms = {
    uSceneTex: { value: fbo.texture },
    uResolution: { value: fboResolution.clone() },
    uTime: { value: 0 },
    uOpacity: { value: 1.0 },
    uRefractPower: { value: 0.088 },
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
      varying vec3 vWorldPos;
      void main() {
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      precision highp float;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      varying vec3 vWorldPos;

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

        // Physically inspired Snell refraction + 3-channel RGB chromatic dispersion
        float ndotv = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = pow(1.0 - ndotv, 2.75);

        vec2 refrVec = N.xy * uRefractPower * (0.65 + fresnel * 1.15);
        vec2 uvR = clamp(screenUv - refrVec * (1.0 + uDispersion * 16.0), 0.002, 0.998);
        vec2 uvG = clamp(screenUv - refrVec, 0.002, 0.998);
        vec2 uvB = clamp(screenUv - refrVec * (1.0 - uDispersion * 16.0), 0.002, 0.998);

        float r = texture2D(uSceneTex, uvR).r;
        float g = texture2D(uSceneTex, uvG).g;
        float b = texture2D(uSceneTex, uvB).b;
        vec3 glassCol = vec3(r, g, b);

        // Subtle dark crystal interior absorption + crisp high-contrast lens brightness
        glassCol = mix(glassCol * 0.92, glassCol * 1.24, smoothstep(0.15, 0.85, fresnel));

        // Dual studio directional specular lights (razor-sharp crystal bevel glints!)
        vec3 L1 = normalize(vec3(0.55, 0.82, 0.75));
        vec3 L2 = normalize(vec3(-0.72, -0.40, 0.55));
        vec3 H1 = normalize(L1 + V);
        vec3 H2 = normalize(L2 + V);
        float spec1 = pow(max(dot(N, H1), 0.0), 88.0);
        float spec2 = pow(max(dot(N, H2), 0.0), 42.0);

        // Subtle diamond micro-iridescence strictly confined to beveled crystal edges
        float iridPhase = dot(N, vec3(0.7, 0.4, 0.5)) * 7.5 + uTime * 0.45;
        vec3 irid = 0.5 + 0.5 * cos(iridPhase + vec3(0.0, 2.09, 4.18));
        float edgeBevel = smoothstep(0.18, 0.88, fresnel);

        // Variation 2 Chrome-Crystal mode vs Page 3 Luminous Matrix Emerald mode
        vec3 chromeRim = vec3(0.92, 0.95, 1.0) * (fresnel * 0.62 + spec1 * 1.15 + spec2 * 0.36);
        chromeRim += irid * edgeBevel * (0.20 + uDispersion * 8.0);

        vec3 emeraldInterior = mix(vec3(0.03, 0.45, 0.24), vec3(0.18, 0.98, 0.56), fresnel);
        vec3 emeraldCol = glassCol * vec3(0.55, 1.55, 0.95) + emeraldInterior * (0.36 + fresnel * 0.55);
        emeraldCol += vec3(0.72, 1.0, 0.86) * (spec1 * 1.25 + spec2 * 0.48);

        vec3 finalCol = glassCol + chromeRim;
        finalCol = mix(finalCol, finalCol * (0.78 + uTintColor * 0.48) + uTintColor * fresnel * 0.28, uTintMix);
        finalCol = mix(finalCol, emeraldCol, uEmeraldMode);

        gl_FragColor = vec4(finalCol, uOpacity);
      }
    `
  });

  const prismGroup = new THREE.Group();
  const prismMesh = new THREE.Mesh(prismGeo, prismMat);
  prismGroup.add(prismMesh);

  // Subtle crystalline bevel outline shimmer (gives ultra-sharp architectural edge definition)
  const edgesGeo = new THREE.EdgesGeometry(prismGeo, 24);
  const edgesMat = new THREE.LineBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.34,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const prismEdges = new THREE.LineSegments(edgesGeo, edgesMat);
  prismGroup.add(prismEdges);

  fgScene.add(prismGroup);

  // --------------------------------------------------------------------------
  // 4. STATE & REAL-TIME UPDATE LOOP
  // --------------------------------------------------------------------------
  const params = {
    pointerX: 0,
    pointerY: 0,
    targetPX: 0,
    targetPY: 0,

    // Opening intro camera pullback (Page 0 -> Page 1)
    introScale: 1.85,

    // Target motion state set smoothly by GSAP ScrollTrigger & Page sections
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
    prismPosY: -0.06,
    prismPosZ: 0.55,
    prismRotX: 0.0,
    prismRotY: 0.0,
    prismRotZ: 0.0,
    prismEmerald: 0.0,
    prismDispersion: 0.022,
    prismTintMix: 0.0
  };

  const smoothTint = new THREE.Color("#D9A441");
  const targetTint = new THREE.Color("#D9A441");

  function setResponsiveLayout() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const aspect = w / Math.max(1, h);
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);

    const dpr = renderer.getPixelRatio();
    fboResolution.set(Math.max(2, Math.floor(w * dpr)), Math.max(2, Math.floor(h * dpr)));
    fbo.setSize(fboResolution.x, fboResolution.y);
    prismUniforms.uResolution.value.copy(fboResolution);

    // Responsive fit so "RAJ'S" and the crystal prism NEVER clip on mobile or ultra-wide!
    const textFit = aspect < 0.75 ? aspect * 0.76 : aspect < 1.0 ? aspect * 0.84 : Math.min(1.06, aspect / 1.72);
    heroTextPlane.userData.baseScale = Math.max(0.32, textFit);
    worksTextPlane.userData.baseScale = Math.max(0.31, textFit * 0.94);
    servicesTextPlane.userData.baseScale = Math.max(0.36, textFit * 1.10);
    prismGroup.userData.baseScale = aspect < 0.8 ? 0.58 : Math.min(1.02, 0.82 + aspect * 0.1);
  }

  setResponsiveLayout();
  window.addEventListener("resize", setResponsiveLayout);

  const clock = new THREE.Clock();

  function renderFrame() {
    const t = clock.getElapsedTime();

    // Damped mouse/pointer parallax
    params.pointerX += (params.targetPX - params.pointerX) * 0.075;
    params.pointerY += (params.targetPY - params.pointerY) * 0.075;

    // Subtle orbital camera parallax (Pointer Perspective)
    camera.position.x = params.pointerX * 0.58;
    camera.position.y = -params.pointerY * 0.36;
    camera.lookAt(0, 0, -0.4);

    // Smooth color transitions
    targetTint.set(params.cardTintHex);
    smoothTint.lerp(targetTint, 0.08);

    // Update curved studio wall uniforms
    wallUniforms.uTime.value = t;
    wallUniforms.uStripeIntensity.value += (params.stripeIntensity - wallUniforms.uStripeIntensity.value) * 0.1;
    wallUniforms.uEmeraldMix.value += (params.emeraldMix - wallUniforms.uEmeraldMix.value) * 0.09;
    wallUniforms.uLilacMix.value += (params.lilacMix - wallUniforms.uLilacMix.value) * 0.09;
    wallUniforms.uCardGlow.value += (params.cardGlow - wallUniforms.uCardGlow.value) * 0.09;
    wallUniforms.uCardTint.value.copy(smoothTint);
    wallUniforms.uGridOpacity.value += (params.gridOpacity - wallUniforms.uGridOpacity.value) * 0.12;

    // Update 3D typography planes inside bgScene
    const baseHeroS = heroTextPlane.userData.baseScale || 1.0;
    const finalHeroS = baseHeroS * params.heroTextScale * params.introScale;
    heroTextPlane.scale.set(finalHeroS, finalHeroS, 1);
    heroPlaneMat.opacity = params.heroTextOpacity;
    heroTextPlane.visible = params.heroTextOpacity > 0.005;

    const baseWorksS = worksTextPlane.userData.baseScale || 1.0;
    worksTextPlane.scale.set(baseWorksS, baseWorksS, 1);
    worksPlaneMat.opacity = params.worksTextOpacity;
    worksTextPlane.visible = params.worksTextOpacity > 0.005;

    const baseServS = servicesTextPlane.userData.baseScale || 1.0;
    servicesTextPlane.scale.set(baseServS * params.servicesTextScale, baseServS * params.servicesTextScale, 1);
    servicesTextPlane.position.x = params.servicesTextX;
    servicesPlaneMat.opacity = params.servicesTextOpacity;
    servicesTextPlane.visible = params.servicesTextOpacity > 0.005;

    // Update sculpted 3D crystal prism transform & optical uniforms
    const basePrismS = prismGroup.userData.baseScale || 1.0;
    const s = basePrismS * params.prismScale;
    prismGroup.scale.set(s, s, s);
    prismGroup.position.x += (params.prismPosX - prismGroup.position.x) * 0.12;
    prismGroup.position.y += (params.prismPosY + Math.sin(t * 0.95) * 0.045 - prismGroup.position.y) * 0.12;
    prismGroup.position.z += (params.prismPosZ - prismGroup.position.z) * 0.12;

    const targetRX = params.prismRotX + params.pointerY * 0.24 + Math.sin(t * 0.55) * 0.04;
    const targetRY = params.prismRotY + params.pointerX * 0.34 + Math.cos(t * 0.42) * 0.05;
    prismGroup.rotation.x += (targetRX - prismGroup.rotation.x) * 0.1;
    prismGroup.rotation.y += (targetRY - prismGroup.rotation.y) * 0.1;
    prismGroup.rotation.z += (params.prismRotZ - prismGroup.rotation.z) * 0.1;

    prismUniforms.uTime.value = t;
    prismUniforms.uOpacity.value += (params.prismOpacity - prismUniforms.uOpacity.value) * 0.14;
    prismUniforms.uEmeraldMode.value += (params.prismEmerald - prismUniforms.uEmeraldMode.value) * 0.09;
    prismUniforms.uDispersion.value += (params.prismDispersion - prismUniforms.uDispersion.value) * 0.1;
    prismUniforms.uTintColor.value.copy(smoothTint);
    prismUniforms.uTintMix.value += (params.prismTintMix - prismUniforms.uTintMix.value) * 0.1;

    const showPrism = prismUniforms.uOpacity.value > 0.01;
    prismGroup.visible = showPrism;
    edgesMat.opacity = (0.30 + prismUniforms.uEmeraldMode.value * 0.28) * prismUniforms.uOpacity.value;
    edgesMat.color.set(prismUniforms.uEmeraldMode.value > 0.45 ? 0x6ee7b7 : 0xffffff);

    // PASS 1: Render background scene (curved grid + 45° stripes + RAJ'S/WORKS) into FBO texture
    if (showPrism) {
      renderer.setRenderTarget(fbo);
      renderer.clear();
      renderer.render(bgScene, camera);
      renderer.setRenderTarget(null);
    }

    // PASS 2: Render background scene directly to screen, then crystal prism refracting the FBO!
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
