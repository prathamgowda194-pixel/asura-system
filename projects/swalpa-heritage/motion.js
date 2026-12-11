/**
 * ============================================================================
 * SWALPA SNACKS — 3D SILK CURTAIN, SCROLL-SCRUBBED 1080P FLOW VIDEO,
 * PENDULUM BOUTIQUE RAIL PHYSICS & BRAIDED BROCADE WEAVE ENGINE (v2)
 * ============================================================================
 */

window.SWALPA_MOTION = (function () {
  const { ASSET_BASE, HERO_CHAPTERS } = window.SWALPA_DATA;

  let heroTarget = 0;
  let heroProgress = 0;
  let flowVideoReady = false;
  let autoGliding = false;
  let activeCaptionIdx = -1;

  // Act 10 Braided Over-Under Brocade Ribbons (with 0 -> 1 left-to-right weave sweep!)
  const weaveStrands = [
    { filled: false, reveal: 0, targetReveal: 0, color: '#C89B3C', gold: '#E5BE62' },
    { filled: false, reveal: 0, targetReveal: 0, color: '#C89B3C', gold: '#E5BE62' },
    { filled: false, reveal: 0, targetReveal: 0, color: '#C89B3C', gold: '#E5BE62' }
  ];

  // Act 5 Real Damped-Harmonic Pendulum Physics State for Hanging Rail Products
  let railSprings = [];

  /* --------------------------------------------------------------------------
     1. ACT 0: 3D BILLOWING CRIMSON & ZARI GOLD SILK CURTAIN CANVAS (00:00-00:01)
     Mirrors exact scalloped parabolic arch parting of the NOOLAM reference video!
     -------------------------------------------------------------------------- */
  let curtainProgress = 0;
  let curtainOpening = false;
  let curtainDone = false;
  let curtainRaf = null;

  function drawSilkCurtainHalf(ctx, w, h, side, openT, time) {
    // side = -1 (left), +1 (right)
    const ease = openT < 0.5 ? 2 * openT * openT : 1 - Math.pow(-2 * openT + 2, 2) / 2;
    const halfW = w * 0.52;
    const shiftX = side * ease * (halfW * 1.18);

    ctx.save();
    // Build curved billowing draped silhouette (bottom lifts in a theatrical U-arch first!)
    ctx.beginPath();
    if (side < 0) {
      ctx.moveTo(0, 0);
      ctx.lineTo(halfW + shiftX, 0);
      const steps = 18;
      for (let i = 0; i <= steps; i++) {
        const ny = i / steps;
        const archPull = Math.pow(ny, 1.35) * ease * (w * 0.34);
        const billow = Math.sin(ny * Math.PI * 2 + time * 3.2) * (10 + ease * 18);
        const x = Math.max(-40, halfW + shiftX - archPull + billow);
        const y = ny * h * (1 - ease * 0.22 * (1 - Math.abs(ny - 0.5)));
        ctx.lineTo(x, y);
      }
      ctx.lineTo(0, h * (1 - ease * 0.42));
      ctx.closePath();
    } else {
      ctx.moveTo(w, 0);
      ctx.lineTo(w - halfW + shiftX, 0);
      const steps = 18;
      for (let i = 0; i <= steps; i++) {
        const ny = i / steps;
        const archPull = Math.pow(ny, 1.35) * ease * (w * 0.34);
        const billow = Math.sin(ny * Math.PI * 2 + time * 3.2 + 1.4) * (10 + ease * 18);
        const x = Math.min(w + 40, w - halfW + shiftX + archPull + billow);
        const y = ny * h * (1 - ease * 0.22 * (1 - Math.abs(ny - 0.5)));
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h * (1 - ease * 0.42));
      ctx.closePath();
    }

    ctx.clip();

    // Rich Crimson Silk Base Gradient
    const baseGrad = ctx.createRadialGradient(w * 0.5, h * 0.42, 40, w * 0.5, h * 0.48, Math.max(w, h) * 0.75);
    baseGrad.addColorStop(0, '#B8182A');
    baseGrad.addColorStop(0.52, '#780B18');
    baseGrad.addColorStop(1, '#320309');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, w, h);

    // Specular 3D Vertical Silk Pleat Folds
    const foldCount = 9;
    const xStart = side < 0 ? 0 : w - halfW;
    const foldW = halfW / foldCount;
    for (let f = 0; f < foldCount; f++) {
      const fx = xStart + f * foldW + shiftX * 0.85 + Math.sin(time * 2.2 + f) * 4;
      const fGrad = ctx.createLinearGradient(fx, 0, fx + foldW, 0);
      fGrad.addColorStop(0, 'rgba(20, 0, 3, 0.42)');
      fGrad.addColorStop(0.32, 'rgba(225, 58, 72, 0.18)');
      fGrad.addColorStop(0.52, 'rgba(255, 224, 152, 0.14)');
      fGrad.addColorStop(0.78, 'rgba(32, 2, 6, 0.36)');
      fGrad.addColorStop(1, 'rgba(18, 0, 3, 0.48)');
      ctx.fillStyle = fGrad;
      ctx.fillRect(fx, 0, foldW + 2, h);
    }

    // Ornate Antique Temple-Gold Zari Top Valance Border
    const topBand = ctx.createLinearGradient(0, 0, 0, 42);
    topBand.addColorStop(0, '#E8C46A');
    topBand.addColorStop(0.55, '#B58328');
    topBand.addColorStop(1, '#6E4A10');
    ctx.fillStyle = topBand;
    ctx.fillRect(0, 0, w, 34);

    // Temple diamond zari stitch along valance
    ctx.fillStyle = '#5E0913';
    for (let dx = 10; dx < w; dx += 22) {
      ctx.beginPath();
      ctx.moveTo(dx, 10);
      ctx.lineTo(dx + 7, 17);
      ctx.lineTo(dx, 24);
      ctx.lineTo(dx - 7, 17);
      ctx.closePath();
      ctx.fill();
    }

    // Glowing Gold Zari Bottom Trim Following Curved Arch Hem
    ctx.strokeStyle = '#F2CF78';
    ctx.lineWidth = 10;
    ctx.stroke();

    ctx.restore();
  }

  function startCurtain(instant = false) {
    const stage = document.getElementById('curtainStage');
    const canvas = document.getElementById('curtainCanvas');
    if (!stage || !canvas) return;

    cancelAnimationFrame(curtainRaf);

    if (instant) {
      curtainDone = true;
      stage.classList.add('is-opening', 'is-opened');
      return;
    }

    curtainDone = false;
    curtainOpening = false;
    curtainProgress = 0;
    stage.classList.remove('is-opened', 'is-opening');

    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    let time = 0;
    const openDelay = setTimeout(() => {
      curtainOpening = true;
      stage.classList.add('is-opening');
    }, 620);

    const skipBtn = document.getElementById('curtainSkipBtn');
    if (skipBtn) {
      skipBtn.onclick = () => {
        clearTimeout(openDelay);
        curtainOpening = true;
        stage.classList.add('is-opening');
      };
    }

    function loop() {
      if (curtainDone) return;
      time += 0.016;
      if (curtainOpening) {
        curtainProgress = Math.min(1, curtainProgress + 0.0185);
      }

      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      drawSilkCurtainHalf(ctx, w, h, -1, curtainProgress, time);
      drawSilkCurtainHalf(ctx, w, h, 1, curtainProgress, time);

      if (curtainProgress >= 1) {
        curtainDone = true;
        stage.classList.add('is-opened');
        ctx.clearRect(0, 0, w, h);
        return;
      }
      curtainRaf = requestAnimationFrame(loop);
    }
    curtainRaf = requestAnimationFrame(loop);
  }

  /* --------------------------------------------------------------------------
     2. ACT 1: ZERO-LATENCY BLOB-PRELOADED 1080P GOOGLE FLOW VIDEO SCRUBBER
     -------------------------------------------------------------------------- */
  function initHeroCinema() {
    const section = document.getElementById('hero');
    const video = document.getElementById('heroFlowVideo');
    const startImg = document.getElementById('heroStartFrame');
    const motesCanvas = document.getElementById('heroMotesCanvas');
    const overlay = document.getElementById('heroCaptionOverlay');
    const capBox = document.getElementById('heroCaptionBox');
    const titleEl = document.getElementById('heroCaptionTitle');
    const copyEl = document.getElementById('heroCaptionCopy');
    const ctasEl = document.getElementById('heroCaptionCtas');
    const scrubFill = document.getElementById('heroScrubFill');
    const scrubLabel = document.getElementById('heroScrubLabel');
    const glideBtn = document.getElementById('heroGlideBtn');
    if (!section) return;

    const videoUrl = `${ASSET_BASE}/flow/hero-flow.mp4`;

    if (video) {
      video.muted = true;
      video.playsInline = true;
      video.preload = 'auto';

      const onMeta = () => {
        if (video.duration && isFinite(video.duration)) {
          flowVideoReady = true;
          video.classList.add('is-active');
          video.pause();
          try { video.currentTime = heroProgress * (video.duration - 0.05); } catch (_) {}
        }
      };

      video.addEventListener('loadedmetadata', onMeta);
      video.addEventListener('canplay', onMeta, { once: true });

      // Start streaming immediately AND upgrade to in-memory Blob URL for instant 60fps scroll scrubbing!
      video.src = videoUrl;
      video.load();

      fetch(videoUrl)
        .then((res) => (res.ok ? res.blob() : null))
        .then((blob) => {
          if (!blob) return;
          const blobUrl = URL.createObjectURL(blob);
          const curTime = video.currentTime || 0;
          video.src = blobUrl;
          video.addEventListener('loadedmetadata', () => {
            flowVideoReady = true;
            video.classList.add('is-active');
            video.pause();
            try { video.currentTime = Math.min(video.duration - 0.05, curTime); } catch (_) {}
          }, { once: true });
        })
        .catch(() => {});
    }

    // Optional Auto-Glide cinematic walkthrough toggle
    if (glideBtn) {
      glideBtn.addEventListener('click', () => {
        autoGliding = !autoGliding;
        glideBtn.setAttribute('aria-label', autoGliding ? 'Pause Auto-Glide' : 'Play Auto-Glide');
        glideBtn.innerHTML = autoGliding
          ? '<svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>'
          : '<svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>';
        if (scrubLabel) scrubLabel.textContent = autoGliding ? 'GLIDING' : 'SCROLL 1080P';
      });
    }

    // Warm sunlit golden chandelier light motes
    let ctx = null;
    let motes = [];
    if (motesCanvas) {
      ctx = motesCanvas.getContext('2d');
      function resizeMotes() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        motesCanvas.width = Math.floor(window.innerWidth * dpr);
        motesCanvas.height = Math.floor(window.innerHeight * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      resizeMotes();
      window.addEventListener('resize', resizeMotes);

      motes = Array.from({ length: 24 }, (_, i) => ({
        x: Math.random(),
        y: Math.random(),
        r: 1.0 + (i % 4) * 0.65,
        vx: (Math.random() - 0.5) * 0.00016,
        vy: -0.00012 - Math.random() * 0.0002,
        a: 0.14 + (i % 5) * 0.07,
        phase: i * 0.72
      }));
    }

    function applyHeroCaption(idx) {
      if (idx === activeCaptionIdx) return;
      activeCaptionIdx = idx;
      const ch = HERO_CHAPTERS[idx] || HERO_CHAPTERS[0];
      if (capBox) {
        capBox.classList.add('is-switching');
        setTimeout(() => {
          if (overlay) overlay.classList.toggle('is-right', ch.align === 'right');
          if (titleEl) titleEl.textContent = ch.title;
          if (copyEl) copyEl.textContent = ch.copy;
          if (ctasEl) ctasEl.style.display = ch.showCtas ? 'flex' : 'none';
          capBox.classList.remove('is-switching');
        }, 160);
      }
    }

    applyHeroCaption(0);

    let clock = 0;
    let heroVisible = true;
    const io = new IntersectionObserver((entries) => {
      heroVisible = entries[0]?.isIntersecting ?? true;
    }, { rootMargin: '250px 0px' });
    io.observe(section);

    function renderLoop() {
      requestAnimationFrame(renderLoop);
      if (!heroVisible) return;

      clock += 0.016;

      if (autoGliding) {
        heroTarget = (heroTarget + 0.0018) % 1;
      }

      heroProgress += (heroTarget - heroProgress) * 0.12;
      const p = Math.max(0, Math.min(1, heroProgress));

      if (scrubFill) scrubFill.style.width = `${Math.round(p * 100)}%`;

      const chIdx = Math.min(HERO_CHAPTERS.length - 1, Math.floor(p * HERO_CHAPTERS.length));
      applyHeroCaption(chIdx);

      if (flowVideoReady && video && video.duration && !video.seeking) {
        const targetTime = p * Math.max(0.1, video.duration - 0.06);
        if (Math.abs(video.currentTime - targetTime) > 0.016) {
          video.currentTime = targetTime;
        }
      } else if (startImg) {
        startImg.style.transform = `scale(${(1 + p * 0.25).toFixed(4)})`;
      }

      if (ctx) {
        const w = window.innerWidth;
        const h = window.innerHeight;
        ctx.clearRect(0, 0, w, h);
        motes.forEach((m) => {
          m.x = (m.x + m.vx + 1) % 1;
          m.y = (m.y + m.vy + 1) % 1;
          const flicker = 0.55 + 0.45 * Math.sin(clock * 1.7 + m.phase);
          ctx.fillStyle = `rgba(245, 212, 132, ${(m.a * flicker).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(m.x * w, m.y * h, m.r, 0, Math.PI * 2);
          ctx.fill();
        });
      }
    }
    renderLoop();
  }

  /* --------------------------------------------------------------------------
     3. ACT 5: REAL 3D PENDULUM HANGER SPRING PHYSICS FOR THE BOUTIQUE RAIL
     Every hanging product swings naturally on its brass hook from scroll,
     drag, category change, and hover impulse!
     -------------------------------------------------------------------------- */
  function registerRailHangers(elements) {
    railSprings = Array.from(elements).map((el, i) => ({
      el,
      angle: (i % 2 === 0 ? 1 : -1) * 5.5, // Initial gentle entrance sway when switching rack category!
      vel: 0,
      tiltY: 0,
      targetTiltY: 0,
      focused: false
    }));
  }

  function impulseRail(force) {
    const clamped = Math.max(-14, Math.min(14, force));
    railSprings.forEach((s, i) => {
      if (!s.focused) {
        s.vel += clamped * (0.14 + (i % 3) * 0.035);
      }
    });
  }

  function nudgeHanger(index, force) {
    const s = railSprings[index];
    if (!s) return;
    s.vel += force;
  }

  function setHangerFocus(focusedIndex) {
    railSprings.forEach((s, i) => {
      s.focused = i === focusedIndex;
      if (s.focused) {
        s.vel = 0;
        s.angle = 0;
      } else {
        s.vel += (i < focusedIndex ? -1.4 : 1.4);
      }
    });
  }

  function initRailPhysicsLoop() {
    const k = 0.095;      // Pendulum gravity restoring stiffness
    const damp = 0.885;   // Natural weighted air damping
    let t = 0;

    function tick() {
      requestAnimationFrame(tick);
      t += 0.025;
      if (!railSprings.length) return;

      for (let i = 0; i < railSprings.length; i++) {
        const s = railSprings[i];
        if (!s.el || !s.el.isConnected) continue;

        if (s.focused) {
          s.angle += (0 - s.angle) * 0.16;
          s.tiltY += (0 - s.tiltY) * 0.16;
        } else {
          const idleBreeze = Math.sin(t + i * 0.9) * 0.035;
          const acc = -k * s.angle + idleBreeze;
          s.vel = (s.vel + acc) * damp;
          s.angle = Math.max(-24, Math.min(24, s.angle + s.vel));
          s.tiltY += (s.targetTiltY - s.tiltY) * 0.12;
        }

        s.el.style.transform = `rotateZ(${s.angle.toFixed(2)}deg) rotateY(${s.tiltY.toFixed(2)}deg)`;
      }
    }
    tick();
  }

  /* --------------------------------------------------------------------------
     4. ACT 10: BRAIDED OVER-UNDER SILK-GOLD BROCADE RIBBON WEAVE (01:06-01:10)
     -------------------------------------------------------------------------- */
  function initWeaveCanvas() {
    const canvas = document.getElementById('weaveCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let visible = true;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    }, { rootMargin: '250px 0px' });
    io.observe(canvas);

    let t = 0;

    function yAt(x, w, h, idx) {
      const baseY = h * 0.50;
      const amp = 24 + idx * 7;
      const freq = 0.0044 + idx * 0.00055;
      const phase = t * (1.05 + idx * 0.22) + idx * ((Math.PI * 2) / 3);
      return baseY + Math.sin(x * freq + phase) * amp + Math.cos(x * freq * 0.45 - phase * 0.6) * 10;
    }

    function drawRibbonSegment(w, h, strand, idx, x0, x1) {
      const maxX = w * strand.reveal;

      // Always draw delicate antique-gold warp guide line full width
      ctx.beginPath();
      for (let x = x0; x <= x1; x += 12) {
        const y = yAt(x, w, h, idx);
        if (x === x0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = 'rgba(200, 155, 60, 0.36)';
      ctx.lineWidth = 1.35;
      ctx.stroke();

      if (strand.reveal <= 0.01 || x0 > maxX) return;
      const endX = Math.min(x1, maxX);
      const ribbonW = 28;

      const buildSubPath = (yOff) => {
        ctx.beginPath();
        for (let x = x0; x <= endX; x += 10) {
          const y = yAt(x, w, h, idx) + yOff;
          if (x === x0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.lineTo(endX, yAt(endX, w, h, idx) + yOff);
      };

      // Soft depth drop shadow for authentic over-under braid separation
      ctx.save();
      ctx.shadowColor = 'rgba(28, 12, 14, 0.24)';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 5;
      buildSubPath(0);
      ctx.strokeStyle = strand.color;
      ctx.lineWidth = ribbonW;
      ctx.lineCap = 'butt';
      ctx.lineJoin = 'round';
      ctx.stroke();
      ctx.restore();

      // Travelling metallic silk sheen highlight
      const sheenX = ((t * 180 + idx * 240) % (w + 260)) - 130;
      const sheenGrad = ctx.createLinearGradient(sheenX - 90, 0, sheenX + 90, 0);
      sheenGrad.addColorStop(0, 'rgba(255, 245, 220, 0)');
      sheenGrad.addColorStop(0.5, 'rgba(255, 245, 220, 0.28)');
      sheenGrad.addColorStop(1, 'rgba(255, 245, 220, 0)');
      buildSubPath(0);
      ctx.strokeStyle = sheenGrad;
      ctx.lineWidth = ribbonW - 6;
      ctx.stroke();

      // Twin antique zari gold borders
      buildSubPath(-ribbonW * 0.43);
      ctx.strokeStyle = strand.gold;
      ctx.lineWidth = 2.6;
      ctx.stroke();

      buildSubPath(ribbonW * 0.43);
      ctx.strokeStyle = strand.gold;
      ctx.lineWidth = 2.6;
      ctx.stroke();

      // Woven diamond brocade center thread
      ctx.save();
      ctx.setLineDash([7, 11]);
      ctx.lineDashOffset = -t * 16;
      buildSubPath(0);
      ctx.strokeStyle = 'rgba(255, 238, 190, 0.58)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
    }

    function frame() {
      requestAnimationFrame(frame);
      if (!visible) return;
      t += 0.015;

      const rect = canvas.parentElement.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      weaveStrands.forEach((s) => {
        s.reveal += (s.targetReveal - s.reveal) * 0.075;
      });

      // Draw in 6 interleaved horizontal chunks so strands truly braid OVER and UNDER each other!
      const chunks = 6;
      const step = w / chunks;
      for (let c = 0; c < chunks; c++) {
        const x0 = c * step;
        const x1 = (c + 1) * step + 12;
        const order = c % 3 === 0 ? [0, 1, 2] : c % 3 === 1 ? [1, 2, 0] : [2, 0, 1];
        order.forEach((idx) => drawRibbonSegment(w, h, weaveStrands[idx], idx, x0, x1));
      }
    }
    frame();
  }

  return {
    init() {
      const params = new URLSearchParams(window.location.search);
      startCurtain(params.get('skipIntro') === '1');
      initHeroCinema();
      initRailPhysicsLoop();
      initWeaveCanvas();
    },
    replayCurtain() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      startCurtain(false);
    },
    setHeroProgress(val) {
      if (!autoGliding) heroTarget = Math.max(0, Math.min(1, val));
    },
    registerRailHangers,
    impulseRail,
    nudgeHanger,
    setHangerFocus,
    setWeaveSlots(slotProducts) {
      for (let i = 0; i < 3; i++) {
        const p = slotProducts[i];
        if (p) {
          weaveStrands[i].filled = true;
          weaveStrands[i].targetReveal = 1;
          weaveStrands[i].color = p.ribbonColor || '#6E101C';
          weaveStrands[i].gold = p.ribbonGold || '#E5BE62';
        } else {
          weaveStrands[i].filled = false;
          weaveStrands[i].targetReveal = 0;
        }
      }
    }
  };
})();
