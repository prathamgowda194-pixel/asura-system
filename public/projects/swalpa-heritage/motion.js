/**
 * ============================================================================
 * SWALPA SNACKS — HERITAGE CINEMA HERO (FLOW 1080P READY) & KINETIC WEAVE ENGINE
 * ============================================================================
 * 1) Act 0 Crimson Silk Curtain Opening
 * 2) Act 1 Scroll-Scrubbed Google Flow 1080p MP4 / Dual-Keyframe 3D Camera Dolly
 *    + Warm Chandelier Light Motes Canvas
 * 3) Act 10 Kinetic Silk-Gold Brocade Ribbon Weave Canvas (Video 01:06 - 01:10)
 */

window.SWALPA_MOTION = (function () {
  const { ASSET_BASE, HERO_CHAPTERS } = window.SWALPA_DATA;

  let heroTarget = 0;
  let heroProgress = 0;
  let flowVideoReady = false;
  let activeCaptionIdx = -1;

  // 3 ribbon strands for Act 10 Weave Builder (null or { color, gold })
  const weaveStrands = [
    { filled: false, width: 1.4, targetWidth: 1.4, color: '#C89B3C', gold: '#E5BE62' },
    { filled: false, width: 1.4, targetWidth: 1.4, color: '#C89B3C', gold: '#E5BE62' },
    { filled: false, width: 1.4, targetWidth: 1.4, color: '#C89B3C', gold: '#E5BE62' }
  ];

  /* --------------------------------------------------------------------------
     1. ACT 0: CRIMSON SILK CURTAIN REVEAL
     -------------------------------------------------------------------------- */
  function openCurtain(instant = false) {
    const stage = document.getElementById('curtainStage');
    if (!stage) return;
    if (instant) {
      stage.classList.add('is-opening', 'is-opened');
      return;
    }
    stage.classList.remove('is-opened', 'is-opening');
    setTimeout(() => {
      stage.classList.add('is-opening');
      setTimeout(() => stage.classList.add('is-opened'), 1250);
    }, 680);
  }

  function initCurtain() {
    const params = new URLSearchParams(window.location.search);
    const skip = params.get('skipIntro') === '1';
    openCurtain(skip);

    document.getElementById('curtainSkipBtn')?.addEventListener('click', () => {
      const stage = document.getElementById('curtainStage');
      if (!stage) return;
      stage.classList.add('is-opening');
      setTimeout(() => stage.classList.add('is-opened'), 950);
    });
  }

  /* --------------------------------------------------------------------------
     2. ACT 1: SCROLL-SCRUBBED GOOGLE FLOW VIDEO + DUAL-KEYFRAME CAMERA PUSH
     -------------------------------------------------------------------------- */
  function initHeroCinema() {
    const section = document.getElementById('hero');
    const startImg = document.getElementById('heroStartFrame');
    const endImg = document.getElementById('heroEndFrame');
    const flowVideo = document.getElementById('heroFlowVideo');
    const motesCanvas = document.getElementById('heroMotesCanvas');
    const overlay = document.getElementById('heroCaptionOverlay');
    const titleEl = document.getElementById('heroCaptionTitle');
    const copyEl = document.getElementById('heroCaptionCopy');
    const ctasEl = document.getElementById('heroCaptionCtas');
    if (!section) return;

    // Plug-and-play hook for 10s 1080p Google Flow MP4:
    // Set window.SWALPA_FLOW_VIDEO = '/projects/swalpa-heritage/assets/flow/hero-flow.mp4' (or pass ?flowVideo=1)
    const flowUrl = window.SWALPA_FLOW_VIDEO || (new URLSearchParams(window.location.search).get('flowVideo') === '1' ? `${ASSET_BASE}/flow/hero-flow.mp4` : null);
    if (flowVideo && flowUrl) {
      flowVideo.src = flowUrl;
      flowVideo.addEventListener('loadedmetadata', () => {
        if (flowVideo.duration && isFinite(flowVideo.duration)) {
          flowVideoReady = true;
          flowVideo.classList.add('is-active');
        }
      });
      flowVideo.addEventListener('error', () => {
        flowVideoReady = false;
        flowVideo.classList.remove('is-active');
      });
    }

    // Subtle sunlit golden chandelier dust motes canvas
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

      motes = Array.from({ length: 28 }, (_, i) => ({
        x: Math.random(),
        y: Math.random(),
        r: 1.1 + (i % 4) * 0.7,
        vx: (Math.random() - 0.5) * 0.00018,
        vy: -0.00014 - Math.random() * 0.00022,
        a: 0.14 + (i % 5) * 0.08,
        phase: i * 0.65
      }));
    }

    function applyHeroCaption(idx) {
      if (idx === activeCaptionIdx) return;
      activeCaptionIdx = idx;
      const ch = HERO_CHAPTERS[idx] || HERO_CHAPTERS[0];
      if (overlay) overlay.classList.toggle('is-right', ch.align === 'right');
      if (titleEl) titleEl.textContent = ch.title;
      if (copyEl) copyEl.textContent = ch.copy;
      if (ctasEl) ctasEl.style.display = ch.showCtas ? 'flex' : 'none';
    }

    applyHeroCaption(0);

    let clock = 0;
    let heroVisible = true;
    const io = new IntersectionObserver((entries) => {
      heroVisible = entries[0]?.isIntersecting ?? true;
    }, { rootMargin: '200px 0px' });
    io.observe(section);

    function renderLoop() {
      requestAnimationFrame(renderLoop);
      if (!heroVisible) return;

      clock += 0.016;
      heroProgress += (heroTarget - heroProgress) * 0.1;
      const p = heroProgress;

      // Update caption chapter (5 steps across 0..1)
      const chIdx = Math.min(HERO_CHAPTERS.length - 1, Math.floor(p * HERO_CHAPTERS.length));
      applyHeroCaption(chIdx);

      if (flowVideoReady && flowVideo && flowVideo.duration) {
        const targetTime = Math.max(0, Math.min(flowVideo.duration - 0.04, p * flowVideo.duration));
        if (Math.abs(flowVideo.currentTime - targetTime) > 0.03) {
          flowVideo.currentTime = targetTime;
        }
      } else {
        // Seamless architectural Steadicam dolly-in across Start Frame -> End Frame
        const blend = Math.max(0, Math.min(1, (p - 0.34) / 0.38));
        const smoothBlend = blend * blend * (3 - 2 * blend);

        if (startImg) {
          const startScale = 1.0 + p * 0.42;
          const startY = -p * 2.5;
          startImg.style.transform = `scale(${startScale.toFixed(4)}) translate3d(0, ${startY.toFixed(2)}%, 0)`;
          startImg.style.opacity = String(1 - smoothBlend);
        }
        if (endImg) {
          const endScale = 1.12 - smoothBlend * 0.09 + Math.max(0, p - 0.72) * 0.08;
          endImg.style.transform = `scale(${endScale.toFixed(4)})`;
          endImg.style.opacity = String(smoothBlend);
        }
      }

      // Draw gentle sunlit chandelier dust motes
      if (ctx) {
        const w = window.innerWidth;
        const h = window.innerHeight;
        ctx.clearRect(0, 0, w, h);
        motes.forEach((m) => {
          m.x = (m.x + m.vx + 1) % 1;
          m.y = (m.y + m.vy + 1) % 1;
          const px = m.x * w;
          const py = m.y * h;
          const flicker = 0.55 + 0.45 * Math.sin(clock * 1.8 + m.phase);
          ctx.fillStyle = `rgba(245, 212, 132, ${(m.a * flicker).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, m.r, 0, Math.PI * 2);
          ctx.fill();
        });
      }
    }
    renderLoop();
  }

  /* --------------------------------------------------------------------------
     3. ACT 10: KINETIC SILK-GOLD BROCADE RIBBON WEAVE CANVAS (VIDEO 01:06-01:10)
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
    function drawRibbon(w, h, strand, idx) {
      strand.width += (strand.targetWidth - strand.width) * 0.1;
      const baseY = h * (0.32 + idx * 0.18);
      const amp = 16 + idx * 5;
      const freq = 0.0042 + idx * 0.0007;
      const phase = t * (1.1 + idx * 0.25) + idx * 1.9;

      const drawPath = (yOff) => {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 14) {
          const y = baseY + Math.sin(x * freq + phase) * amp + Math.cos(x * freq * 0.55 - phase * 0.7) * 8 + yOff;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
      };

      if (!strand.filled) {
        drawPath(0);
        ctx.strokeStyle = 'rgba(200, 155, 60, 0.42)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        return;
      }

      // Main plush brocade ribbon band
      drawPath(0);
      ctx.strokeStyle = strand.color;
      ctx.lineWidth = strand.width;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Top & bottom zari antique-gold woven borders
      drawPath(-strand.width * 0.44);
      ctx.strokeStyle = strand.gold;
      ctx.lineWidth = 2.4;
      ctx.stroke();

      drawPath(strand.width * 0.44);
      ctx.strokeStyle = strand.gold;
      ctx.lineWidth = 2.4;
      ctx.stroke();

      // Subtle dashed gold brocade weave center stitch
      ctx.save();
      ctx.setLineDash([8, 12]);
      drawPath(0);
      ctx.strokeStyle = 'rgba(255, 240, 196, 0.48)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();
    }

    function frame() {
      requestAnimationFrame(frame);
      if (!visible) return;
      t += 0.014;
      const rect = canvas.parentElement.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);
      weaveStrands.forEach((s, i) => drawRibbon(rect.width, rect.height, s, i));
    }
    frame();
  }

  return {
    init() {
      initCurtain();
      initHeroCinema();
      initWeaveCanvas();
    },
    replayCurtain() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      openCurtain(false);
    },
    setHeroProgress(val) {
      heroTarget = Math.max(0, Math.min(1, val));
    },
    setWeaveSlots(slotProducts) {
      for (let i = 0; i < 3; i++) {
        const p = slotProducts[i];
        if (p) {
          weaveStrands[i].filled = true;
          weaveStrands[i].targetWidth = 28;
          weaveStrands[i].color = p.ribbonColor || '#6E101C';
          weaveStrands[i].gold = p.ribbonGold || '#E5BE62';
        } else {
          weaveStrands[i].filled = false;
          weaveStrands[i].targetWidth = 1.4;
        }
      }
    }
  };
})();
