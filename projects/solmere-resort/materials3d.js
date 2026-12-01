import * as THREE from 'three';

/* ============================================================================
   SOLMERE 3D // PROCEDURAL ARCHITECTURAL PBR TEXTURE & MATERIAL FACTORY
   Zero external heavy GLBs — fast GPU-ready procedural stone, cedar, walnut,
   veined Calacatta marble, bouclé, rugs & dynamic laptop screen canvas.
============================================================================ */

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function toTex(canvas, repeatX = 1, repeatY = 1, isColor = true) {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeatX, repeatY);
  t.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = 4;
  return t;
}

/** Honed Travertine / Dolomite Limestone Ashlar Blocks (Albedo + Bump) */
export function createLimestoneTextures(rx = 3, ry = 2) {
  const w = 512;
  const h = 512;
  const colC = makeCanvas(w, h);
  const bmpC = makeCanvas(w, h);
  const ctx = colC.getContext('2d');
  const btx = bmpC.getContext('2d');

  ctx.fillStyle = '#dfd6c7';
  ctx.fillRect(0, 0, w, h);
  btx.fillStyle = '#808080';
  btx.fillRect(0, 0, w, h);

  const rows = 8;
  const cols = 4;
  const rowH = h / rows;
  const colW = w / cols;

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (colW * 0.5);
    for (let c = -1; c <= cols; c++) {
      const x = c * colW + offset;
      const y = r * rowH;
      const shade = 216 + ((r * 17 + c * 31) % 18) - 9;
      ctx.fillStyle = `rgb(${shade}, ${shade - 8}, ${shade - 21})`;
      ctx.fillRect(x + 2, y + 2, colW - 4, rowH - 4);

      // Subtle mineral travertine veins
      ctx.fillStyle = 'rgba(165, 150, 130, 0.14)';
      for (let v = 0; v < 5; v++) {
        const vy = y + ((v * 19 + r * 7) % (rowH - 8)) + 4;
        ctx.fillRect(x + 4, vy, colW - 8, 2);
      }

      // Recessed mortar joints
      ctx.fillStyle = 'rgba(140, 128, 112, 0.45)';
      ctx.fillRect(x, y, colW, 2);
      ctx.fillRect(x, y, 2, rowH);

      btx.fillStyle = '#383838';
      btx.fillRect(x, y, colW, 3);
      btx.fillRect(x, y, 3, rowH);
    }
  }

  return {
    map: toTex(colC, rx, ry, true),
    bumpMap: toTex(bmpC, rx, ry, false),
  };
}

/** Slatted Western Red Cedar Ceiling & Warm Oak Planks */
export function createWoodTextures(tone = 'cedar', rx = 2, ry = 2) {
  const w = 512;
  const h = 512;
  const colC = makeCanvas(w, h);
  const bmpC = makeCanvas(w, h);
  const ctx = colC.getContext('2d');
  const btx = bmpC.getContext('2d');

  const palettes = {
    cedar: [168, 114, 70],
    oak: [186, 146, 104],
    walnut: [74, 48, 34],
    darkBeam: [44, 31, 23],
  };
  const base = palettes[tone] || palettes.cedar;

  const slats = tone === 'cedar' ? 24 : 10;
  const slatW = w / slats;

  for (let i = 0; i < slats; i++) {
    const x = i * slatW;
    const jitter = ((i * 29) % 22) - 11;
    const r = Math.max(15, Math.min(245, base[0] + jitter));
    const g = Math.max(12, Math.min(235, base[1] + Math.round(jitter * 0.75)));
    const b = Math.max(10, Math.min(220, base[2] + Math.round(jitter * 0.55)));

    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(x, 0, slatW, h);

    // Fine longitudinal wood grain
    ctx.fillStyle = 'rgba(30, 16, 8, 0.12)';
    for (let k = 0; k < 6; k++) {
      const gx = x + ((k * 13 + i * 5) % Math.max(2, slatW - 3));
      ctx.fillRect(gx, 0, 1.2, h);
    }

    // Shadow gap between slats
    const gap = tone === 'cedar' ? 3 : 1.5;
    ctx.fillStyle = 'rgba(18, 11, 7, 0.65)';
    ctx.fillRect(x, 0, gap, h);

    btx.fillStyle = '#969696';
    btx.fillRect(x + gap, 0, slatW - gap, h);
    btx.fillStyle = '#202020';
    btx.fillRect(x, 0, gap, h);
  }

  return {
    map: toTex(colC, rx, ry, true),
    bumpMap: toTex(bmpC, rx, ry, false),
  };
}

/** Sculptural Veined Calacatta White Marble (Kitchen Waterfall Island) */
export function createMarbleTexture() {
  const w = 512;
  const h = 512;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#f3f1ec';
  ctx.fillRect(0, 0, w, h);

  // Diagonal dramatic grey-gold Calacatta veins
  for (let v = 0; v < 14; v++) {
    ctx.beginPath();
    let x = ((v * 73) % w) - 60;
    let y = 0;
    ctx.moveTo(x, y);
    for (let step = 1; step <= 8; step++) {
      x += 42 + ((v * 19 + step * 23) % 34) - 12;
      y = (step / 8) * h;
      ctx.lineTo(x, y);
    }
    ctx.strokeStyle = v % 3 === 0 ? 'rgba(92, 86, 80, 0.34)' : 'rgba(148, 136, 122, 0.22)';
    ctx.lineWidth = v % 4 === 0 ? 4.5 : 1.8;
    ctx.stroke();
  }

  return toTex(c, 1, 1, true);
}

/** Geometric Woven Study Rug & Foyer Sisal Runner */
export function createRugTexture(kind = 'diamond') {
  const w = 512;
  const h = 512;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');

  if (kind === 'sisal') {
    ctx.fillStyle = '#b99d78';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(110, 84, 54, 0.22)';
    for (let y = 0; y < h; y += 6) ctx.fillRect(0, y, w, 2);
    for (let x = 0; x < w; x += 8) ctx.fillRect(x, 0, 2, h);
    return toTex(c, 2, 6, true);
  }

  // Study geometric diamond wool rug
  ctx.fillStyle = '#dfd8cc';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#3d4247';
  ctx.lineWidth = 4;
  const step = 64;
  for (let y = -step; y <= h + step; y += step) {
    for (let x = -step; x <= w + step; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, y - step * 0.5);
      ctx.lineTo(x + step * 0.5, y);
      ctx.lineTo(x, y + step * 0.5);
      ctx.lineTo(x - step * 0.5, y);
      ctx.closePath();
      ctx.stroke();
    }
  }
  return toTex(c, 2, 2, true);
}

/** Framed Minimalist Black-Ink Sumi Abstract Artwork (Great Room Right Pier) */
export function createAbstractArtTexture() {
  const c = makeCanvas(512, 640);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f4f0e8';
  ctx.fillRect(0, 0, 512, 640);

  ctx.strokeStyle = '#151719';
  ctx.lineCap = 'round';

  const strokes = [
    [130, 520, 260, 290, 385, 105, 28],
    [175, 160, 275, 310, 395, 470, 22],
    [110, 340, 260, 300, 410, 330, 15],
    [225, 485, 300, 390, 355, 250, 12],
  ];
  for (const [x0, y0, cx, cy, x1, y1, lw] of strokes) {
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(cx, cy, x1, y1);
    ctx.lineWidth = lw;
    ctx.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Live Dynamic 3D Laptop Screen Canvas (Updates when user picks Villa 1..4!) */
export function createLaptopScreenCanvas() {
  const canvas = makeCanvas(1024, 640);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  function draw(villaMeta, bgImg = null) {
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#091525';
    ctx.fillRect(0, 0, 1024, 640);

    if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
      ctx.drawImage(bgImg, 0, 0, 1024, 640);
    } else {
      const grad = ctx.createLinearGradient(0, 0, 0, 640);
      grad.addColorStop(0, '#0a1c36');
      grad.addColorStop(0.6, '#1b3554');
      grad.addColorStop(1, '#0d2233');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 640);
    }

    // Left dark architectural legibility gradient matching Act 3A Dossier Hero!
    const scrim = ctx.createLinearGradient(0, 0, 720, 0);
    scrim.addColorStop(0, 'rgba(8, 17, 30, 0.82)');
    scrim.addColorStop(1, 'rgba(8, 17, 30, 0.12)');
    ctx.fillStyle = scrim;
    ctx.fillRect(0, 0, 1024, 640);

    // Top tiny header
    ctx.fillStyle = 'rgba(245, 239, 228, 0.85)';
    ctx.font = '500 15px monospace';
    ctx.fillText(`SOLMERE RESIDENCE // 0${villaMeta.index + 1}`, 58, 64);

    // Big Residence Title (e.g. THE LANTERN)
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 74px sans-serif';
    const parts = villaMeta.name.split(' ');
    ctx.fillText(parts[0] || 'THE', 56, 235);
    ctx.fillText(parts.slice(1).join(' ') || 'LANTERN', 56, 314);

    // Specs bullets
    ctx.fillStyle = 'rgba(248, 250, 252, 0.86)';
    ctx.font = '400 18px sans-serif';
    ctx.fillText(`• ${villaMeta.area} Living Footprint · ${villaMeta.suites}`, 60, 368);
    ctx.fillText('• 24m Cantilevered Heated Infinity Pool', 60, 398);
    ctx.fillText('• Direct Glacial Lake & Helipad Access', 60, 428);

    // Bottom Mineral Analysis Strip matching Act 3A!
    ctx.fillStyle = 'rgba(227, 233, 231, 0.94)';
    ctx.fillRect(0, 544, 1024, 96);
    ctx.fillStyle = '#16211f';
    ctx.font = '700 24px sans-serif';
    ctx.fillText('ANALYSIS', 56, 601);

    ctx.font = '700 26px sans-serif';
    ctx.fillText(villaMeta.area, 340, 592);
    ctx.fillText('2,710 m²', 540, 592);
    ctx.fillText('1,840 m', 750, 592);

    ctx.fillStyle = 'rgba(22, 33, 31, 0.62)';
    ctx.font = '500 12px monospace';
    ctx.fillText('INTERIOR AREA', 340, 614);
    ctx.fillText('SHORELINE PLOT', 540, 614);
    ctx.fillText('ELEVATION', 750, 614);

    tex.needsUpdate = true;
  }

  return { tex, draw };
}

/** Crisp Procedural 3D SOLMERE Architectural Monument Wordmark Texture (Zero external font fetch delay!) */
export function createMonumentWordmarkTexture(text = 'SOLMERE') {
  const c = makeCanvas(2048, 360);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, c.width, c.height);
  ctx.fillStyle = '#f6f9fd';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '800 290px "Barlow Condensed", "Arial Narrow", Impact, sans-serif';
  ctx.fillText(text, c.width * 0.5, c.height * 0.54);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return { tex, canvas: c, redraw: () => {
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.fillStyle = '#f6f9fd';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 290px "Barlow Condensed", "Arial Narrow", Impact, sans-serif';
    ctx.fillText(text, c.width * 0.5, c.height * 0.54);
    tex.needsUpdate = true;
  } };
}

/** Procedural Blue-Hour Alpine Sky & Mountain Equirectangular Environment for PBR Reflections */
export function createAlpineEnvironment(renderer) {
  const c = makeCanvas(512, 256);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0.0, '#061124');
  g.addColorStop(0.42, '#16355c');
  g.addColorStop(0.50, '#2d547d');
  g.addColorStop(0.54, '#c9935b'); // Subtle warm chalet bounce near horizon
  g.addColorStop(1.0, '#08121e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 256);

  const envTex = new THREE.CanvasTexture(c);
  envTex.mapping = THREE.EquirectangularReflectionMapping;
  envTex.colorSpace = THREE.SRGBColorSpace;

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const rt = pmrem.fromEquirectangular(envTex);
  envTex.dispose();
  pmrem.dispose();
  return rt.texture;
}
