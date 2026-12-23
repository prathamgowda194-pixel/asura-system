// ============================================================================
// IRIS STUDIO — PAGE 4 THREE.JS WEBGL 3D CURVED S-WAVE RIBBON CAROUSEL ENGINE
// Exact match to reference video & Storyboard Page 4:
//  - Flat trio intro ("FEATURED PROJECT") morphing into a sweeping 3D S-Wave
//    cylindrical ribbon ("LANDING PAGES"): left card curves smoothly downward,
//    right card sweeps gracefully upward, center card stays flat & razor-sharp!
//  - GLSL velocity + curve RGB chromatic aberration along curved card edges
//  - Automatic GPU sleep via visibility flag when Page 4 is off-screen
// ============================================================================

export function createSWaveRibbon(canvas, projects) {
  const THREE = window.THREE;
  if (!THREE || !canvas || !projects?.length) return null;

  const isMobile = () => window.innerWidth <= 900;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
    stencil: false
  });
  renderer.setClearColor(0x000000, 0);

  let contextLost = false;
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    contextLost = true;
  });
  canvas.addEventListener("webglcontextrestored", () => {
    contextLost = false;
  });

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 100);
  camera.position.set(0, 0, 8.2);

  const loader = new THREE.TextureLoader();
  const cardW = 5.1;
  const cardH = 2.95;
  const cardGap = 5.65;
  const segX = isMobile() ? 22 : 36;
  const segY = isMobile() ? 12 : 18;
  const sharedGeo = new THREE.PlaneGeometry(cardW, cardH, segX, segY);

  const sharedUniforms = {
    uWaveMix: { value: 1.0 },
    uVelocity: { value: 0.0 }
  };

  const vertexShader = `
    uniform float uWaveMix;
    uniform float uVelocity;
    varying vec2 vUv;
    varying float vCurveAmt;

    void main() {
      vUv = uv;
      vec4 worldPos = modelMatrix * vec4(position, 1.0);
      float wx = worldPos.x;

      // Keep active center card dead flat (|wx| < 2.25); bend flanking cards cleanly into S-wave!
      float distOut = max(0.0, abs(wx) - 2.25);
      float edge = smoothstep(0.0, 4.4, distOut) * uWaveMix;

      // Left card sweeps downward (-Y), right card sweeps upward (+Y) — exact reference S-curve!
      float sSign = wx >= 0.0 ? 1.0 : -1.0;
      worldPos.y += sSign * pow(edge, 1.25) * 1.48;
      worldPos.z -= pow(edge, 1.55) * 1.32;

      // Subtle kinetic wave ripple driven by scroll velocity
      worldPos.z += sin(wx * 0.72) * uVelocity * 0.18;

      vCurveAmt = edge;
      gl_Position = projectionMatrix * viewMatrix * worldPos;
    }
  `;

  const fragmentShader = `
    precision highp float;
    uniform sampler2D uTexture;
    uniform float uVelocity;
    uniform float uOpacity;
    varying vec2 vUv;
    varying float vCurveAmt;

    void main() {
      // Subtle RGB chromatic dispersion on curved outer edges + fast scroll momentum
      float chroma = abs(uVelocity) * 0.0085 + vCurveAmt * 0.0065;
      vec2 uvR = clamp(vec2(vUv.x + chroma, vUv.y), 0.002, 0.998);
      vec2 uvG = vUv;
      vec2 uvB = clamp(vec2(vUv.x - chroma, vUv.y), 0.002, 0.998);

      float r = texture2D(uTexture, uvR).r;
      float g = texture2D(uTexture, uvG).g;
      float b = texture2D(uTexture, uvB).b;
      vec3 col = vec3(r, g, b);

      // Subtle architectural lighting sheen along curved outer panels
      col *= (1.0 - vCurveAmt * 0.08);

      // Clean razor hairline border
      float borderX = step(vUv.x, 0.004) + step(0.996, vUv.x);
      float borderY = step(vUv.y, 0.006) + step(0.994, vUv.y);
      float border = clamp(borderX + borderY, 0.0, 1.0);
      col = mix(col, vec3(0.08, 0.08, 0.09), border * 0.35);

      gl_FragColor = vec4(col, uOpacity);
    }
  `;

  // Create crisp fallback dark placeholder texture until WebP texture finishes decoding
  const fallbackCanvas = document.createElement("canvas");
  fallbackCanvas.width = 4;
  fallbackCanvas.height = 4;
  const fctx = fallbackCanvas.getContext("2d");
  fctx.fillStyle = "#16171B";
  fctx.fillRect(0, 0, 4, 4);
  const fallbackTex = new THREE.CanvasTexture(fallbackCanvas);

  const meshes = projects.map((proj, idx) => {
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTexture: { value: fallbackTex },
        uWaveMix: sharedUniforms.uWaveMix,
        uVelocity: sharedUniforms.uVelocity,
        uOpacity: { value: 1.0 }
      },
      vertexShader,
      fragmentShader,
      transparent: true
    });

    loader.load(proj.image, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;
      mat.uniforms.uTexture.value = tex;
      mat.needsUpdate = true;
    });

    const mesh = new THREE.Mesh(sharedGeo, mat);
    mesh.position.set(idx * cardGap, 0, 0);
    scene.add(mesh);
    return mesh;
  });

  const state = {
    active: false,
    scrollPos: 1.0, // Continuous index [0 .. N-1]
    targetScrollPos: 1.0,
    waveMix: 1.0,
    targetWaveMix: 1.0,
    velocity: 0.0
  };

  function resize() {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || Math.round(window.innerHeight * 0.62);
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile() ? 1.4 : 1.85);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(1, h);
    // Responsive camera pull-back so center card + curved flanks frame cleanly on every screen!
    camera.position.z = camera.aspect < 1.0 ? 11.4 : camera.aspect < 1.45 ? 9.1 : 8.1;
    camera.updateProjectionMatrix();
  }

  resize();
  let resizeRaf = 0;
  window.addEventListener(
    "resize",
    () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(resize);
    },
    { passive: true }
  );

  function renderFrame() {
    if (!state.active || contextLost || document.hidden) return;

    const prevPos = state.scrollPos;
    state.scrollPos += (state.targetScrollPos - state.scrollPos) * 0.14;
    state.waveMix += (state.targetWaveMix - state.waveMix) * 0.14;

    const rawVel = (state.scrollPos - prevPos) * 18.0;
    state.velocity += (rawVel - state.velocity) * 0.18;

    sharedUniforms.uWaveMix.value = state.waveMix;
    sharedUniforms.uVelocity.value = Math.max(-2.2, Math.min(2.2, state.velocity));

    const total = meshes.length;
    for (let i = 0; i < total; i++) {
      // Smooth horizontal offset (wrapped gently so left & right flanks always appear!)
      let delta = i - state.scrollPos;
      if (delta > total / 2) delta -= total;
      if (delta < -total / 2) delta += total;

      const mesh = meshes[i];
      mesh.position.x = delta * cardGap;
      mesh.visible = Math.abs(delta) < 2.35;
      // Flat intro mode (uWaveMix -> 0) scales flank squares neatly like "FEATURED PROJECT"!
      const flatSideScale = Math.abs(delta) > 0.45 ? 0.56 + state.waveMix * 0.44 : 1.0;
      mesh.scale.set(flatSideScale, flatSideScale, 1);
    }

    renderer.render(scene, camera);
  }

  return {
    state,
    resize,
    renderFrame,
    setProgress(p) {
      // First 16% transitions flat "FEATURED PROJECT" trio -> curved 3D S-Wave "LANDING PAGES"!
      const introMix = Math.min(1, p / 0.16);
      state.targetWaveMix = introMix;
      const carouselP = Math.max(0, (p - 0.12) / 0.88);
      state.targetScrollPos = carouselP * (projects.length - 1);
    },
    getActiveIndex() {
      const n = projects.length;
      return ((Math.round(state.targetScrollPos) % n) + n) % n;
    }
  };
}
