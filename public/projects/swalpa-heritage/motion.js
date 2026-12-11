/**
 * ============================================================================
 * SWALPA SNACKS — 3D SILK CURTAIN, HARDWARE-UNLOCKED SCROLL-SYNCED 1080P VIDEO,
 * PENDULUM BOUTIQUE RAIL PHYSICS & BRAIDED BROCADE WEAVE ENGINE (v3)
 * ============================================================================
 * Core reliability guarantees:
 *  - ZERO popup buttons on curtain opening (clean silk + gold SWALPA crest only)
 *  - ZERO mid-stream video.src swapping (prevents frame-0 resets on mobile!)
 *  - Hybrid playbackRate + seeked-gated scroll sync (plays native H.264 frames
 *    smoothly forward with scroll AND cleanly seeks backward on Android, iOS, Desktop!)
 */

window.SWALPA_MOTION = (function () {
  // Act 10 Braided Over-Under Brocade Ribbons
  const weaveStrands = [
    { filled: false, reveal: 0, targetReveal: 0, color: '#C89B3C', gold: '#E5BE62' },
    { filled: false, reveal: 0, targetReveal: 0, color: '#C89B3C', gold: '#E5BE62' },
    { filled: false, reveal: 0, targetReveal: 0, color: '#C89B3C', gold: '#E5BE62' }
  ];

  // Act 5 Damped-Harmonic Pendulum Physics State for Hanging Rail Products
  let railSprings = [];

  /* --------------------------------------------------------------------------
     1. ACT 0: SWALPA SNACKS BRAND LOADER + EXACT KODUBALE & CHAKLI RAIN
     -------------------------------------------------------------------------- */
  const RAIN_ASSETS = [
    '/projects/swalpa-heritage/assets/swalpa-hero/rain-kodubale.webp',
    '/projects/swalpa-heritage/assets/swalpa-hero/rain-chakli.webp'
  ];

  let loaderTimer1 = null;
  let loaderTimer2 = null;
  let rainClearTimer = null;

  function triggerSnackRain(pieceCount = 26) {
    const host = document.getElementById('snackRain');
    if (!host) return;

    clearTimeout(rainClearTimer);
    host.innerHTML = '';

    const frag = document.createDocumentFragment();
    let maxEndMs = 0;

    for (let i = 0; i < pieceCount; i++) {
      const img = document.createElement('img');
      img.className = 'snack-rain-piece';
      img.src = RAIN_ASSETS[i % RAIN_ASSETS.length];
      img.alt = '';
      img.decoding = 'async';

      // Stratified horizontal columns so Kodubale & Chakli spread richly edge-to-edge
      const laneW = 94 / pieceCount;
      const leftPct = Math.max(1.5, Math.min(94.5, 2 + i * laneW + (Math.random() - 0.5) * laneW * 0.9));
      const delay = Number(((i % 6) * 0.24 + Math.random() * 0.95).toFixed(2));
      const dur = Number((3.8 + Math.random() * 2.2).toFixed(2));
      const drift = Math.round((Math.random() - 0.5) * 92);
      const rotDir = i % 2 === 0 ? 1 : -1;
      const rot = rotDir * Math.round(280 + Math.random() * 220);
      const szDesk = Math.round(52 + Math.random() * 18);
      const szMob = Math.round(38 + Math.random() * 13);

      img.style.left = `${leftPct.toFixed(2)}%`;
      img.style.setProperty('--delay', `${delay}s`);
      img.style.setProperty('--dur', `${dur}s`);
      img.style.setProperty('--drift', `${drift}px`);
      img.style.setProperty('--rot', `${rot}deg`);
      img.style.setProperty('--sz', `${szDesk}px`);
      img.style.setProperty('--sz-m', `${szMob}px`);

      const endMs = Math.ceil((delay + dur) * 1000);
      if (endMs > maxEndMs) maxEndMs = endMs;
      frag.appendChild(img);
    }

    host.appendChild(frag);
    rainClearTimer = setTimeout(() => {
      host.innerHTML = '';
    }, maxEndMs + 450);
  }

  function startSwalpaOpening(instant = false) {
    const loader = document.getElementById('swalpaLoader');
    clearTimeout(loaderTimer1);
    clearTimeout(loaderTimer2);

    if (!loader || instant) {
      if (loader) loader.classList.add('is-lifting', 'is-opened');
      triggerSnackRain(26);
      return;
    }

    loader.classList.remove('is-lifting', 'is-opened');
    // Restart the progress fill sweep cleanly on replay
    const fill = loader.querySelector('.swalpa-loader-fill');
    if (fill) {
      fill.style.animation = 'none';
      void fill.offsetWidth;
      fill.style.animation = '';
    }

    // Trigger Kodubale & Chakli rain right as the loader begins lifting
    loaderTimer1 = setTimeout(() => {
      loader.classList.add('is-lifting');
      triggerSnackRain(28);
    }, 680);

    loaderTimer2 = setTimeout(() => {
      loader.classList.add('is-opened');
    }, 1340);
  }

  /* --------------------------------------------------------------------------
     3. ACT 5: REAL 3D PENDULUM HANGER SPRING PHYSICS FOR THE BOUTIQUE RAIL
     -------------------------------------------------------------------------- */
  function registerRailHangers(elements) {
    railSprings = Array.from(elements).map((el, i) => ({
      el,
      angle: (i % 2 === 0 ? 1 : -1) * 5.5,
      vel: 0,
      tiltY: 0,
      targetTiltY: 0,
      focused: false
    }));
  }

  function impulseRail(force) {
    const clamped = Math.max(-14, Math.min(14, force));
    railSprings.forEach((s, i) => {
      if (!s.focused) s.vel += clamped * (0.14 + (i % 3) * 0.035);
    });
  }

  function nudgeHanger(index, force) {
    const s = railSprings[index];
    if (s) s.vel += force;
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
    const k = 0.095;
    const damp = 0.885;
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
     4. ACT 10: SEAMLESS BRAIDED OVER-UNDER SILK-GOLD BROCADE RIBBON WEAVE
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

      ctx.save();
      ctx.shadowColor = 'rgba(28, 12, 14, 0.22)';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 5;
      buildSubPath(0);
      ctx.strokeStyle = strand.color;
      ctx.lineWidth = ribbonW;
      ctx.lineCap = 'butt';
      ctx.lineJoin = 'round';
      ctx.stroke();
      ctx.restore();

      const sheenX = ((t * 180 + idx * 240) % (w + 260)) - 130;
      const sheenGrad = ctx.createLinearGradient(sheenX - 90, 0, sheenX + 90, 0);
      sheenGrad.addColorStop(0, 'rgba(255, 245, 220, 0)');
      sheenGrad.addColorStop(0.5, 'rgba(255, 245, 220, 0.28)');
      sheenGrad.addColorStop(1, 'rgba(255, 245, 220, 0)');
      buildSubPath(0);
      ctx.strokeStyle = sheenGrad;
      ctx.lineWidth = ribbonW - 6;
      ctx.lineCap = 'butt';
      ctx.stroke();

      buildSubPath(-ribbonW * 0.43);
      ctx.strokeStyle = strand.gold;
      ctx.lineWidth = 2.6;
      ctx.stroke();

      buildSubPath(ribbonW * 0.43);
      ctx.strokeStyle = strand.gold;
      ctx.lineWidth = 2.6;
      ctx.stroke();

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
      startSwalpaOpening(params.get('skipIntro') === '1');
      initRailPhysicsLoop();
      initWeaveCanvas();
    },
    replayCurtain() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      startSwalpaOpening(false);
    },
    triggerSnackRain,
    setHeroProgress() {},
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
