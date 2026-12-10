/**
 * ============================================================================
 * SWALPA SNACKS — THREE.JS 3D SCROLL CHOREOGRAPHY & PRELOADER ENGINE
 * ============================================================================
 * Powers:
 *  1) Act 0 Preloader: 3D-projected converging Chakli/Kodubale canvas + Golden Wipe
 *  2) Act 2 Story Stage: Sculpted 3D SUPRA-Tex Foil Stand-Up Pouch (Front + Dynamic
 *     Nutrition/Barcode Back Panel) rotating 360deg across 4 scroll chapters + 3D sprites
 *  3) Act 3 Crunch Burst: Zero-gravity tumbling 3D pouch + 44 radial snack fragments
 */

window.SWALPA_3D = (function () {
  const { ASSET_BASE, PRODUCTS } = window.SWALPA_DATA;

  let currentProduct = PRODUCTS[0];
  let storyState = { targetProgress: 0, progress: 0, visible: true };
  let burstState = { targetProgress: 0.48, progress: 0.48, visible: true };

  const textureLoader = typeof THREE !== 'undefined' ? new THREE.TextureLoader() : null;
  const frontTexCache = {};
  const backTexCache = {};
  const sharedPouchFrontMats = [];
  const sharedPouchBackMats = [];

  /* --------------------------------------------------------------------------
     1. ACT 0 PRELOADER — 3D CONVERGING SNACK SPIRAL + GOLDEN WIPE
     -------------------------------------------------------------------------- */
  let preloaderRaf = null;
  let preloaderActive = false;

  function runPreloader(immediateSkip = false) {
    const root = document.getElementById('preloader');
    const flash = document.getElementById('preloaderFlash');
    const countEl = document.getElementById('preloaderCount');
    const statusEl = document.getElementById('preloaderStatusText');
    const canvas = document.getElementById('preloaderCanvas');
    if (!root || !canvas) return;

    if (immediateSkip) {
      root.classList.add('is-done');
      return;
    }

    cancelAnimationFrame(preloaderRaf);
    preloaderActive = true;
    root.classList.remove('is-done');
    if (flash) flash.classList.remove('is-active');

    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    const imgChakli = new Image();
    imgChakli.src = `${ASSET_BASE}/sprites/chakli-sprite.png`;
    const imgKodubale = new Image();
    imgKodubale.src = `${ASSET_BASE}/sprites/kodubale-sprite.png`;

    const pieces = Array.from({ length: 18 }, (_, i) => {
      const angle = (i / 18) * Math.PI * 2 + (i % 3) * 0.25;
      const radius = 140 + (i % 4) * 95;
      return {
        isHero: i === 0,
        img: i % 3 === 0 ? imgKodubale : imgChakli,
        angle,
        radius,
        zOffset: (i % 5) * 0.18,
        size: i === 0 ? 156 : 56 + (i % 4) * 26,
        spinSpeed: (i % 2 === 0 ? 1 : -1) * (1.2 + (i % 3) * 0.55),
        phase: i * 0.7
      };
    });

    const startTime = performance.now();
    const totalMs = 1750;
    const statusSteps = [
      'MILLING KARNATAKA GRAINS',
      'PRESSING SPIRAL CRUNCH',
      'SEALING THE BAG'
    ];

    function finishPreloader() {
      if (!preloaderActive) return;
      preloaderActive = false;
      cancelAnimationFrame(preloaderRaf);
      if (countEl) countEl.textContent = '100';
      if (flash) flash.classList.add('is-active');
      setTimeout(() => {
        root.classList.add('is-done');
        setTimeout(() => {
          if (flash) flash.classList.remove('is-active');
        }, 620);
      }, 420);
    }

    function frame(now) {
      if (!preloaderActive) return;
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / totalMs);
      const ease = 1 - Math.pow(1 - t, 3);
      const pct = Math.max(1, Math.min(100, Math.round(ease * 100)));

      if (countEl) countEl.textContent = String(pct).padStart(3, '0');
      if (statusEl) {
        const sIdx = t < 0.38 ? 0 : t < 0.72 ? 1 : 2;
        statusEl.textContent = statusSteps[sIdx];
      }

      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.48;
      // Converge outer pieces toward center between t=0.45 and t=0.92
      const converge = Math.max(0, Math.min(1, (t - 0.36) / 0.56));
      const convEase = converge * converge * (3 - 2 * converge);

      pieces.forEach((p) => {
        const curImg = p.img;
        if (!curImg.complete || !curImg.naturalWidth) return;

        ctx.save();
        if (p.isHero) {
          const heroScale = 0.65 + ease * 0.52;
          const rotY = Math.sin(t * Math.PI * 2.4) * 0.45;
          const stretchX = Math.max(0.28, Math.cos(rotY));
          ctx.translate(cx, cy);
          ctx.rotate(t * 1.4);
          ctx.scale(stretchX * heroScale, heroScale);
          ctx.shadowColor = 'rgba(0, 0, 0, 0.42)';
          ctx.shadowBlur = 28;
          ctx.shadowOffsetY = 16;
          ctx.drawImage(curImg, -p.size / 2, -p.size / 2, p.size, p.size);
        } else {
          const orbit = p.angle + t * 2.1;
          const spread = Math.min(w, h) * 0.44;
          const r = (p.radius / 380) * spread * (1 - convEase * 0.94);
          const x = cx + Math.cos(orbit) * r * 1.32;
          const y = cy + Math.sin(orbit) * r * 0.88;
          const alpha = Math.max(0, 1 - Math.max(0, (convEase - 0.58) / 0.42));
          const sc = (0.72 + Math.sin(t * 4 + p.phase) * 0.16) * (1 - convEase * 0.55);

          ctx.globalAlpha = alpha;
          ctx.translate(x, y);
          ctx.rotate(t * p.spinSpeed * 2.2 + p.phase);
          ctx.scale(sc, sc);
          ctx.shadowColor = 'rgba(0, 0, 0, 0.35)';
          ctx.shadowBlur = 16;
          ctx.shadowOffsetY = 10;
          ctx.drawImage(curImg, -p.size / 2, -p.size / 2, p.size, p.size);
        }
        ctx.restore();
      });

      if (t >= 1) {
        finishPreloader();
      } else {
        preloaderRaf = requestAnimationFrame(frame);
      }
    }

    preloaderRaf = requestAnimationFrame(frame);

    const skipBtn = document.getElementById('preloaderSkipBtn');
    if (skipBtn) {
      skipBtn.onclick = () => {
        preloaderActive = false;
        cancelAnimationFrame(preloaderRaf);
        root.classList.add('is-done');
      };
    }
  }

  /* --------------------------------------------------------------------------
     2. SUPRA-TEX 3D SCULPTED STAND-UP POUCH & DYNAMIC BACK NUTRITION PANEL
     -------------------------------------------------------------------------- */
  function buildBackPanelTexture(product) {
    if (backTexCache[product.id]) return backTexCache[product.id];

    const c = document.createElement('canvas');
    c.width = 768;
    c.height = 1024;
    const ctx = c.getContext('2d');

    const baseBg = product.tileBg || '#C91622';
    const isLight = product.id === 'nippattu';
    const fg = isLight ? '#181105' : '#FAF6EE';
    const subFg = isLight ? 'rgba(24,17,5,0.74)' : 'rgba(255,255,255,0.78)';

    // Matte metallic pouch base with subtle foil gradient shading
    const grad = ctx.createLinearGradient(0, 0, c.width, c.height);
    grad.addColorStop(0, baseBg);
    grad.addColorStop(0.5, baseBg);
    grad.addColorStop(1, isLight ? '#D4A100' : '#1A0408');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, c.width, c.height);

    // Subtle vertical foil sheen band
    const sheen = ctx.createLinearGradient(120, 0, 560, 0);
    sheen.addColorStop(0, 'rgba(255,255,255,0)');
    sheen.addColorStop(0.5, 'rgba(255,255,255,0.10)');
    sheen.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, c.width, c.height);

    // Top heat-seal crimp & zip-lock track lines
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    ctx.fillRect(0, 0, c.width, 46);
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(20, 96);
    ctx.lineTo(c.width - 20, 96);
    ctx.moveTo(20, 108);
    ctx.lineTo(c.width - 20, 108);
    ctx.stroke();

    // Brand Stamp Header
    ctx.fillStyle = fg;
    ctx.font = '900 42px sans-serif';
    ctx.fillText('SWALPA SNACKS', 56, 178);
    ctx.font = '700 22px monospace';
    ctx.fillStyle = subFg;
    ctx.fillText(`${product.name.toUpperCase()} · ${product.weight} · BENGALURU`, 56, 214);

    // Clean-label promise ribbon
    ctx.fillStyle = isLight ? '#181105' : '#FAF6EE';
    ctx.fillRect(56, 246, c.width - 112, 54);
    ctx.fillStyle = isLight ? '#FAF6EE' : baseBg;
    ctx.font = '800 21px monospace';
    ctx.fillText('ZERO PALM OIL  ·  ZERO PRESERVATIVES  ·  ZERO COLOURS', 82, 281);

    // Ingredients Block
    ctx.fillStyle = fg;
    ctx.font = '800 24px monospace';
    ctx.fillText('CLEAN INGREDIENTS', 56, 354);
    ctx.font = '500 22px sans-serif';
    ctx.fillStyle = subFg;
    const ingStr = (product.ingredients || []).join(', ') + '.';
    const words = ingStr.split(' ');
    let line = '';
    let y = 392;
    words.forEach((w) => {
      const test = line + w + ' ';
      if (ctx.measureText(test).width > 640) {
        ctx.fillText(line.trim(), 56, y);
        line = w + ' ';
        y += 32;
      } else {
        line = test;
      }
    });
    if (line.trim()) ctx.fillText(line.trim(), 56, y);

    // Crisp White Retail Nutrition Facts Panel (Video 00:12 - 00:13 exact feel)
    const nx = 56;
    const ny = 492;
    const nw = c.width - 112;
    const nh = 310;
    ctx.fillStyle = '#FAF8F4';
    ctx.fillRect(nx, ny, nw, nh);
    ctx.strokeStyle = '#141210';
    ctx.lineWidth = 4;
    ctx.strokeRect(nx, ny, nw, nh);

    ctx.fillStyle = '#141210';
    ctx.font = '900 30px sans-serif';
    ctx.fillText('NUTRITION FACTS', nx + 24, ny + 44);
    ctx.font = '600 18px monospace';
    ctx.fillText('PER 100G · SMALL-BATCH TESTED', nx + 24, ny + 72);
    ctx.fillRect(nx + 24, ny + 86, nw - 48, 5);

    const rows = [
      ['Energy', '492 kcal'],
      ['Protein', '9.4 g'],
      ['Carbohydrates', '58.6 g'],
      ['Total Fat (Cold-Pressed Sunflower)', '24.2 g'],
      ['Palm Oil / Trans Fat', '0.0 g'],
      ['Sodium', '460 mg']
    ];
    let ry = ny + 122;
    rows.forEach(([k, v], idx) => {
      ctx.font = idx === 4 ? '800 20px monospace' : '600 20px monospace';
      ctx.fillStyle = idx === 4 ? '#128137' : '#141210';
      ctx.fillText(k, nx + 24, ry);
      ctx.textAlign = 'right';
      ctx.fillText(v, nx + nw - 24, ry);
      ctx.textAlign = 'left';
      if (idx < rows.length - 1) {
        ctx.fillStyle = 'rgba(20,18,16,0.16)';
        ctx.fillRect(nx + 24, ry + 10, nw - 48, 1.5);
      }
      ry += 32;
    });

    // Bottom Left FSSAI + Batch Info
    ctx.fillStyle = fg;
    ctx.font = '700 20px monospace';
    ctx.fillText('CRAFTED IN BENGALURU, KA', 56, 868);
    ctx.fillStyle = subFg;
    ctx.font = '500 18px monospace';
    ctx.fillText('FSSAI LIC. 21224189001420', 56, 898);
    ctx.fillText('BEST BEFORE 15 DAYS FROM BATCH', 56, 926);

    // Bottom Right High-Contrast Retail Barcode
    const bx = c.width - 284;
    const by = 838;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(bx, by, 228, 118);
    ctx.fillStyle = '#111111';
    let barX = bx + 18;
    const barSeed = product.sku || 'SW-CHK-1';
    for (let i = 0; i < 36; i++) {
      const code = barSeed.charCodeAt(i % barSeed.length);
      const bw = ((code + i * 7) % 3) === 0 ? 4 : 2;
      if ((code + i) % 2 === 0 || i < 3 || i > 32) {
        ctx.fillRect(barX, by + 14, bw, 72);
      }
      barX += bw + 3;
      if (barX > bx + 206) break;
    }
    ctx.font = '700 16px monospace';
    ctx.fillText(`8 906142 ${String(product.price * 13).slice(0, 5)}`, bx + 22, by + 105);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    backTexCache[product.id] = tex;
    return tex;
  }

  function loadFrontTexture(product) {
    const key = product.texture3d || `${ASSET_BASE}/textures/pouch_chakli_albedo.jpg`;
    if (frontTexCache[key]) return frontTexCache[key];
    const tex = textureLoader.load(key);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    frontTexCache[key] = tex;
    return tex;
  }

  /**
   * Sculpted puffed stand-up pouch mesh:
   * - Real pinched top heat-seal border
   * - Slight trapezoidal stand-up bag taper toward bottom gusset
   * - Smooth pillow puff along Z with micro foil crinkle relief
   * - Separate Front + Back geometries so front carries SUPRA-Tex packshot & back carries Nutrition/Barcode!
   */
  function createPouchFaceGeometry(isBack) {
    const W = 2.38;
    const H = 3.16;
    const geo = new THREE.PlaneGeometry(W, H, 28, 36);
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;

    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      const y = pos.getY(i);
      const nx = Math.max(-1, Math.min(1, x / (W * 0.5)));
      const ny = Math.max(-1, Math.min(1, y / (H * 0.5)));

      // Authentic stand-up pouch taper (slightly narrower near bottom gusset)
      const taper = 1 - Math.max(0, -ny) * 0.055;
      x *= taper;

      // Pinched flat top heat-seal lip & pinched gusset bottom so front/back seal seamlessly at z=0
      const topPinch = ny > 0.84 ? Math.max(0, 1 - (ny - 0.84) / 0.16) : 1;
      const botPinch = ny < -0.84 ? Math.max(0, 1 - (-0.84 - ny) / 0.16) : 1;
      const edgePinch = Math.pow(Math.max(0, 1 - nx * nx), 0.72);
      const vertBell = Math.max(0, Math.sin(((ny + 1) * 0.5) * Math.PI));

      // Subtle foil crinkle relief only inside puffed belly (zero at perimeter so seam stays airtight)
      const bellyMask = edgePinch * topPinch * botPinch;
      const crinkle =
        (Math.sin(nx * 5.2 + ny * 3.1) * 0.018 +
        Math.cos(nx * 9.5 - ny * 6.4) * 0.008) * bellyMask;

      const puff = (0.36 * Math.pow(vertBell, 0.65) * bellyMask) + crinkle;

      if (isBack) {
        pos.setXYZ(i, x, y, -puff);
        uv.setX(i, 1 - uv.getX(i));
      } else {
        pos.setXYZ(i, x, y, puff);
      }
    }

    // Flip triangle winding on back face so outward normals face -Z cleanly
    if (isBack) {
      const idx = geo.index;
      for (let i = 0; i < idx.count; i += 3) {
        const b = idx.getX(i + 1);
        const c = idx.getX(i + 2);
        idx.setX(i + 1, c);
        idx.setX(i + 2, b);
      }
    }

    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    return geo;
  }

  function createSculptedPouchGroup(product, roughMap, bumpMap) {
    const group = new THREE.Group();

    const frontMat = new THREE.MeshPhysicalMaterial({
      map: loadFrontTexture(product),
      roughnessMap: roughMap || null,
      bumpMap: bumpMap || null,
      bumpScale: 0.016,
      roughness: 0.42,
      metalness: 0.14,
      clearcoat: 0.36,
      clearcoatRoughness: 0.26
    });

    const backMat = new THREE.MeshPhysicalMaterial({
      map: buildBackPanelTexture(product),
      roughnessMap: roughMap || null,
      bumpMap: bumpMap || null,
      bumpScale: 0.014,
      roughness: 0.48,
      metalness: 0.12,
      clearcoat: 0.28,
      clearcoatRoughness: 0.3
    });

    sharedPouchFrontMats.push(frontMat);
    sharedPouchBackMats.push(backMat);

    const frontMesh = new THREE.Mesh(createPouchFaceGeometry(false), frontMat);
    const backMesh = new THREE.Mesh(createPouchFaceGeometry(true), backMat);
    frontMesh.frustumCulled = false;
    backMesh.frustumCulled = false;
    group.add(frontMesh);
    group.add(backMesh);

    return group;
  }

  /* --------------------------------------------------------------------------
     3. ACT 2: 4-CHAPTER SCROLL-SCRUBBED 3D STORY STAGE (#story3dCanvas)
     -------------------------------------------------------------------------- */
  function initStoryScene(roughMap, bumpMap, spriteTextures) {
    const canvas = document.getElementById('story3dCanvas');
    const section = document.getElementById('story');
    if (!canvas || !section || typeof THREE === 'undefined') return;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0, 7.6);

    // Clean 3-point studio lighting (zero muddy fog/glows)
    scene.add(new THREE.AmbientLight(0xffffff, 0.72));
    const keyLight = new THREE.DirectionalLight(0xfff5e8, 1.35);
    keyLight.position.set(4.5, 5.5, 6.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffd78c, 0.85);
    rimLight.position.set(-5.2, 2.5, -3.6);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 0.45);
    fillLight.position.set(-3.5, -4, 4);
    scene.add(fillLight);

    const pouchGroup = createSculptedPouchGroup(currentProduct, roughMap, bumpMap);
    scene.add(pouchGroup);

    // 16 floating 3D Chakli, Kodubale & Chilli sprites orbiting the pouch
    const floaters = [];
    const planeGeo = new THREE.PlaneGeometry(0.75, 0.75);
    for (let i = 0; i < 16; i++) {
      const tex = spriteTextures[i % spriteTextures.length];
      const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(planeGeo, mat);
      const sc = 0.48 + (i % 4) * 0.24;
      mesh.scale.set(sc, sc, 1);
      const ang = (i / 16) * Math.PI * 2;
      const rad = 1.9 + (i % 3) * 0.95;
      floaters.push({
        mesh,
        baseAng: ang,
        rad,
        baseY: ((i % 5) - 2) * 0.82,
        z: -1.4 + (i % 4) * 0.85,
        speed: 0.35 + (i % 3) * 0.22,
        spin: (i % 2 === 0 ? 1 : -1) * (0.4 + (i % 3) * 0.25)
      });
      scene.add(mesh);
    }

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener('resize', resize);

    const io = new IntersectionObserver((entries) => {
      storyState.visible = entries[0]?.isIntersecting ?? true;
    }, { rootMargin: '200px 0px' });
    io.observe(section);

    let clock = 0;
    function animate() {
      requestAnimationFrame(animate);
      if (!storyState.visible) return;

      clock += 0.016;
      storyState.progress += (storyState.targetProgress - storyState.progress) * 0.1;
      const p = storyState.progress;

      const isMobile = window.innerWidth <= 760;
      const baseX = isMobile ? 0 : 1.48;
      const baseY = isMobile ? 0.72 : 0.04;
      const baseScale = isMobile ? 0.68 : 1.04;

      // Full 360-degree choreographed spin across 4 chapters (Front -> Back -> Edge -> Hero Front)
      pouchGroup.position.x = baseX + Math.sin(p * Math.PI * 2) * (isMobile ? 0.14 : 0.22);
      pouchGroup.position.y = baseY + Math.sin(clock * 1.6) * 0.09;
      pouchGroup.position.z = Math.sin(p * Math.PI) * 0.45;
      pouchGroup.scale.setScalar(baseScale + Math.sin(p * Math.PI) * 0.06);

      pouchGroup.rotation.y = -0.34 + p * (Math.PI * 2.08);
      pouchGroup.rotation.z = -0.14 + Math.sin(p * Math.PI * 2) * 0.14;
      pouchGroup.rotation.x = Math.sin(p * Math.PI * 3) * 0.11;

      floaters.forEach((f, idx) => {
        const a = f.baseAng + p * 3.8 + clock * f.speed * 0.28;
        const orbX = Math.cos(a) * f.rad * (isMobile ? 0.72 : 0.78);
        f.mesh.position.x = isMobile ? orbX : Math.max(0.15, baseX + orbX);
        f.mesh.position.y = baseY + f.baseY + Math.sin(a * 1.3 + idx) * 0.42;
        f.mesh.position.z = f.z + Math.cos(a) * 0.45;
        f.mesh.rotation.z = clock * f.spin + p * 4.2;
      });

      renderer.render(scene, camera);
    }
    animate();
  }

  /* --------------------------------------------------------------------------
     4. ACT 3: 3D CRUNCH BURST & GRAVITY CASCADE (#burst3dCanvas)
     -------------------------------------------------------------------------- */
  function initBurstScene(roughMap, bumpMap, spriteTextures) {
    const canvas = document.getElementById('burst3dCanvas');
    const section = document.getElementById('burst');
    if (!canvas || !section || typeof THREE === 'undefined') return;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0, 8.2);

    scene.add(new THREE.AmbientLight(0xffffff, 0.68));
    const key = new THREE.DirectionalLight(0xfff4e0, 1.45);
    key.position.set(4, 6, 7);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xffc966, 0.95);
    rim.position.set(-5, -2, -3);
    scene.add(rim);

    const pouchGroup = createSculptedPouchGroup(currentProduct, roughMap, bumpMap);
    scene.add(pouchGroup);

    // 44 radial exploding crisp snack fragments (exact video 00:16 - 00:17 cascade)
    const shards = [];
    const shardGeo = new THREE.PlaneGeometry(0.84, 0.84);
    for (let i = 0; i < 44; i++) {
      const tex = spriteTextures[i % spriteTextures.length];
      const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(shardGeo, mat);
      const sc = 0.42 + (i % 5) * 0.22;
      mesh.scale.set(sc, sc, 1);

      const theta = (i / 44) * Math.PI * 2 + (i % 7) * 0.19;
      const phi = ((i * 13) % 10) / 10 * Math.PI - Math.PI * 0.5;
      const maxR = 2.6 + (i % 6) * 1.05;

      shards.push({
        mesh,
        dirX: Math.cos(theta) * Math.cos(phi * 0.45),
        dirY: Math.sin(theta) * 0.85,
        dirZ: -2.2 + (i % 7) * 0.72,
        maxR,
        spinX: (i % 2 ? 1 : -1) * (0.6 + (i % 4) * 0.3),
        spinZ: (i % 3 ? -1 : 1) * (0.9 + (i % 5) * 0.35),
        phase: i * 0.43
      });
      scene.add(mesh);
    }

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener('resize', resize);

    const io = new IntersectionObserver((entries) => {
      burstState.visible = entries[0]?.isIntersecting ?? true;
    }, { rootMargin: '500px 0px' });
    io.observe(section);

    let clock = 0;
    function animate() {
      requestAnimationFrame(animate);
      if (!burstState.visible) return;

      clock += 0.016;
      burstState.progress += (burstState.targetProgress - burstState.progress) * 0.1;
      const p = burstState.progress;

      const isMobile = window.innerWidth <= 760;
      const bagScale = isMobile ? 0.74 : 0.96;

      // Dynamic zero-gravity tumble of centered pouch
      pouchGroup.scale.setScalar(bagScale + Math.sin(p * Math.PI) * 0.12);
      pouchGroup.position.y = 0.18 + Math.sin(clock * 1.8) * 0.12;
      pouchGroup.rotation.y = -0.4 + p * (Math.PI * 2.25);
      pouchGroup.rotation.x = Math.sin(p * Math.PI) * 0.28;
      pouchGroup.rotation.z = -0.18 + Math.cos(p * Math.PI * 1.5) * 0.24;

      // Radial burst expansion + continuous rain drift
      const burstFactor = 0.52 + Math.sin(p * Math.PI) * 0.72;
      const spreadX = isMobile ? 0.75 : 1.38;

      shards.forEach((s) => {
        const radius = s.maxR * burstFactor;
        const driftY = Math.sin(clock * 0.9 + s.phase) * 0.34 - (p - 0.5) * 1.4;
        s.mesh.position.x = s.dirX * radius * spreadX;
        s.mesh.position.y = s.dirY * radius + driftY;
        s.mesh.position.z = s.dirZ + Math.sin(p * Math.PI + s.phase) * 0.9;
        s.mesh.rotation.z = clock * s.spinZ * 0.45 + p * 5.2;
        s.mesh.rotation.y = Math.sin(clock * s.spinX * 0.4 + s.phase) * 0.85;
      });

      renderer.render(scene, camera);
    }
    animate();
  }

  /* --------------------------------------------------------------------------
     PUBLIC CONTROLLER API
     -------------------------------------------------------------------------- */
  function init() {
    const params = new URLSearchParams(window.location.search);
    const skipIntro = params.get('skipIntro') === '1';
    runPreloader(skipIntro);

    if (typeof THREE === 'undefined' || !textureLoader) return;

    const roughMap = textureLoader.load(`${ASSET_BASE}/textures/pouch_foil_roughness.png`);
    const bumpMap = textureLoader.load(`${ASSET_BASE}/textures/pouch_foil_bump.png`);
    const spriteTextures = [
      textureLoader.load(`${ASSET_BASE}/sprites/chakli-sprite.png`),
      textureLoader.load(`${ASSET_BASE}/sprites/kodubale-sprite.png`),
      textureLoader.load(`${ASSET_BASE}/sprites/chilli-sprite.png`)
    ];
    spriteTextures.forEach((t) => { t.encoding = THREE.sRGBEncoding; });

    initStoryScene(roughMap, bumpMap, spriteTextures);
    initBurstScene(roughMap, bumpMap, spriteTextures);
  }

  function setFlavor(product) {
    if (!product) return;
    currentProduct = product;
    if (typeof THREE === 'undefined' || !textureLoader) return;
    const frontTex = loadFrontTexture(product);
    const backTex = buildBackPanelTexture(product);
    sharedPouchFrontMats.forEach((m) => { m.map = frontTex; m.needsUpdate = true; });
    sharedPouchBackMats.forEach((m) => { m.map = backTex; m.needsUpdate = true; });
  }

  function setStoryProgress(val) {
    storyState.targetProgress = Math.max(0, Math.min(1, val));
  }

  function setBurstProgress(val) {
    burstState.targetProgress = Math.max(0, Math.min(1, val));
  }

  function replayIntro() {
    runPreloader(false);
  }

  return {
    init,
    setFlavor,
    setStoryProgress,
    setBurstProgress,
    replayIntro
  };
})();
