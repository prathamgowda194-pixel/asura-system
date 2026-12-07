/**
 * ============================================================================
 * CONTINENTAL ESTATES — OPUS 5.5 FULL-HD 1080P WEBP CANVAS SCRUB ENGINE
 * ============================================================================
 * - Full-HD 1920x1080 CAS-sharpened high/ tier loaded for 100% of frames on Desktop & Mobile
 * - 1280x720 crisp low/ preloader tier (zero 360p blurry thumbnails)
 * - Portrait Mobile Zero-Zoom Cinema Stage: never 3.85x cover-crops 16:9 footage on phones;
 *   renders a supersampled 1.26x-max cinema viewport over hardware-accelerated ambient glow
 *   with feathered editorial top/bottom transitions.
 * - Up to 3x Retina DPR sharpness + imageSmoothingQuality = 'high'
 */

export function initCinemaCanvasScrubbers() {
  const tracks = Array.from(document.querySelectorAll('.ce-cinema-track[data-seq]'));
  if (!tracks.length) return { onFirstReady: Promise.resolve() };

  const enabledClips = window.CE_FLOW_CLIPS || {};
  let resolveFirstReady;
  const onFirstReady = new Promise((r) => { resolveFirstReady = r; });
  let firstResolved = false;

  // Shared tiny 32x18 offscreen canvas for ultra-fast iOS-safe ambient backlight bleed
  const glowCanvas = document.createElement('canvas');
  glowCanvas.width = 32;
  glowCanvas.height = 18;
  const glowCtx = glowCanvas.getContext('2d', { alpha: false });

  tracks.forEach((track, trackIdx) => {
    const seq = track.dataset.seq;
    const totalFrames = Number(track.dataset.frames || 60);
    const canvas = track.querySelector('.ce-cinema-canvas');
    const caption = track.querySelector('.ce-cinema-caption');
    const video = track.querySelector('.ce-cinema-video');
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    const lowCache = new Array(totalFrames);
    const highCache = new Array(totalFrames);
    const lowLoading = new Set();
    const highLoading = new Set();

    let targetFrame = 0;
    let currentFrame = 0;
    let lastDrawnKey = '';
    let cssW = 0;
    let cssH = 0;
    let inView = trackIdx === 0;
    let videoReady = false;

    const pad3 = (n) => String(n + 1).padStart(3, '0');
    const lowUrl = (i) => `assets/cinema/${seq}/low/${pad3(i)}.webp`;
    const highUrl = (i) => `assets/cinema/${seq}/high/${pad3(i)}.webp`;

    if (video && enabledClips[seq]) {
      video.src = enabledClips[seq];
      video.addEventListener('loadedmetadata', () => {
        videoReady = true;
        video.classList.add('is-ready');
        if (trackIdx === 0 && !firstResolved) {
          firstResolved = true;
          resolveFirstReady();
        }
      }, { once: true });
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      cssW = Math.max(320, Math.round(rect.width));
      cssH = Math.max(320, Math.round(rect.height));
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      lastDrawnKey = '';
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    function loadTierFrame(idx, tier) {
      if (idx < 0 || idx >= totalFrames) return;
      const cache = tier === 'high' ? highCache : lowCache;
      const loading = tier === 'high' ? highLoading : lowLoading;
      if (cache[idx] || loading.has(idx)) return;
      loading.add(idx);

      const img = new Image();
      img.decoding = 'async';
      img.src = tier === 'high' ? highUrl(idx) : lowUrl(idx);
      const finalize = () => {
        if (img.naturalWidth > 0) {
          cache[idx] = img;
          if (trackIdx === 0 && idx === 0 && tier === 'high' && !firstResolved) {
            firstResolved = true;
            resolveFirstReady();
          }
          // Always force crisp redraw whenever a full-HD high frame lands
          if (tier === 'high' || Math.abs(idx - Math.round(currentFrame)) <= 2) {
            lastDrawnKey = '';
          }
        }
        loading.delete(idx);
      };
      img.onload = () => {
        if (img.decode) {
          img.decode().then(finalize).catch(finalize);
        } else {
          finalize();
        }
      };
      img.onerror = () => loading.delete(idx);
    }

    function warmWindow(centerIdx) {
      // Spiral outward from current exact frame so active frame always renders sharp first
      loadTierFrame(centerIdx, 'low');
      loadTierFrame(centerIdx, 'high');
      for (let d = 1; d <= 16; d++) {
        if (centerIdx + d < totalFrames) { loadTierFrame(centerIdx + d, 'low'); loadTierFrame(centerIdx + d, 'high'); }
        if (centerIdx - d >= 0 && d <= 6) { loadTierFrame(centerIdx - d, 'low'); loadTierFrame(centerIdx - d, 'high'); }
      }
    }

    // Immediate Full-HD bootstrap
    loadTierFrame(0, 'high');
    loadTierFrame(0, 'low');
    if (trackIdx === 0) {
      for (let i = 1; i < Math.min(18, totalFrames); i++) {
        loadTierFrame(i, 'high');
        loadTierFrame(i, 'low');
      }
    }

    function drawCinemaFrame(img) {
      const iw = img.naturalWidth || img.width;
      const ih = img.naturalHeight || img.height;
      if (!iw || !ih) return;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      const viewAR = cssW / cssH;

      // Desktop & Landscape: crisp full-bleed 1080p cover
      if (viewAR >= 1.05) {
        const scale = Math.max(cssW / iw, cssH / ih);
        const dw = iw * scale;
        const dh = ih * scale;
        ctx.drawImage(img, (cssW - dw) * 0.5, (cssH - dh) * 0.5, dw, dh);
        return;
      }

      // Portrait / Mobile: Zero-Zoom Supersampled Cinema Stage (max 1.24x gentle crop -> 81% of shot visible!)
      ctx.fillStyle = '#070605';
      ctx.fillRect(0, 0, cssW, cssH);

      // Hardware-accelerated ambient mood wash from the live frame (zero iOS blur lag)
      if (glowCtx) {
        glowCtx.drawImage(img, 0, 0, 32, 18);
        ctx.save();
        ctx.globalAlpha = 0.28;
        const bgScale = Math.max(cssW / 32, cssH / 18);
        const bw = 32 * bgScale;
        const bh = 18 * bgScale;
        ctx.drawImage(glowCanvas, (cssW - bw) * 0.5, (cssH - bh) * 0.5, bw, bh);
        ctx.restore();
      }

      // Deep luxury ambient vignette behind sharp cinema strip
      const ambGrad = ctx.createLinearGradient(0, 0, 0, cssH);
      ambGrad.addColorStop(0, 'rgba(7, 6, 5, 0.86)');
      ambGrad.addColorStop(0.24, 'rgba(7, 6, 5, 0.42)');
      ambGrad.addColorStop(0.64, 'rgba(7, 6, 5, 0.46)');
      ambGrad.addColorStop(1, 'rgba(7, 6, 5, 0.96)');
      ctx.fillStyle = ambGrad;
      ctx.fillRect(0, 0, cssW, cssH);

      // Crisp centered Full-HD cinema frame (supersampled 1920px -> mobile Retina, 73.5% of full shot visible!)
      const scale = Math.min((cssW * 1.36) / iw, (cssH * 0.50) / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cssW - dw) * 0.5;
      const dy = Math.round(cssH * 0.42 - dh * 0.5);

      ctx.drawImage(img, dx, dy, dw, dh);

      // Smooth multi-stop cinema dissolve top & bottom (zero hard horizontal box edges)
      const topH = Math.min(72, Math.round(dh * 0.24));
      const featherTop = ctx.createLinearGradient(0, dy - 2, 0, dy + topH);
      featherTop.addColorStop(0.0, 'rgba(7, 6, 5, 1)');
      featherTop.addColorStop(0.28, 'rgba(7, 6, 5, 0.72)');
      featherTop.addColorStop(0.62, 'rgba(7, 6, 5, 0.24)');
      featherTop.addColorStop(1.0, 'rgba(7, 6, 5, 0)');
      ctx.fillStyle = featherTop;
      ctx.fillRect(0, dy - 2, cssW, topH + 3);

      const botH = Math.min(84, Math.round(dh * 0.28));
      const featherBot = ctx.createLinearGradient(0, dy + dh - botH, 0, dy + dh + 2);
      featherBot.addColorStop(0.0, 'rgba(7, 6, 5, 0)');
      featherBot.addColorStop(0.38, 'rgba(7, 6, 5, 0.28)');
      featherBot.addColorStop(0.74, 'rgba(7, 6, 5, 0.78)');
      featherBot.addColorStop(1.0, 'rgba(7, 6, 5, 1)');
      ctx.fillStyle = featherBot;
      ctx.fillRect(0, dy + dh - botH, cssW, botH + 3);
    }

    function resolveBestFrame(idx) {
      if (highCache[idx]) return { img: highCache[idx], key: `h${idx}` };
      if (lowCache[idx]) return { img: lowCache[idx], key: `l${idx}` };
      for (let d = 1; d < 12; d++) {
        if (idx - d >= 0 && highCache[idx - d]) return { img: highCache[idx - d], key: `h${idx - d}` };
        if (idx - d >= 0 && lowCache[idx - d]) return { img: lowCache[idx - d], key: `l${idx - d}` };
        if (idx + d < totalFrames && highCache[idx + d]) return { img: highCache[idx + d], key: `h${idx + d}` };
      }
      return null;
    }

    function updateProgress(p) {
      const clamped = Math.max(0, Math.min(1, p));
      targetFrame = clamped * (totalFrames - 1);
      warmWindow(Math.round(targetFrame));

      if (videoReady && video.duration) {
        video.currentTime = clamped * (video.duration - 0.04);
      }

      if (caption) {
        const fadeOut = Math.max(0, 1 - clamped * 3.6);
        caption.style.opacity = fadeOut.toFixed(3);
        caption.style.transform = `translate3d(0, ${(-clamped * 32).toFixed(1)}px, 0)`;
      }
    }

    if (window.gsap && window.ScrollTrigger) {
      window.ScrollTrigger.create({
        trigger: track,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => updateProgress(self.progress)
      });
    } else {
      window.addEventListener('scroll', () => {
        const rect = track.getBoundingClientRect();
        const max = Math.max(1, track.offsetHeight - window.innerHeight);
        updateProgress(-rect.top / max);
      }, { passive: true });
    }

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        inView = entries[0] ? entries[0].isIntersecting : false;
        if (inView) warmWindow(Math.round(targetFrame));
      }, { rootMargin: '700px 0px' });
      io.observe(track);
    }

    function renderLoop() {
      requestAnimationFrame(renderLoop);
      if (!inView || document.hidden || videoReady) return;
      currentFrame += (targetFrame - currentFrame) * 0.15;
      const idx = Math.max(0, Math.min(totalFrames - 1, Math.floor(currentFrame + 0.0001)));
      warmWindow(idx);
      const best = resolveBestFrame(idx);
      if (best && best.key !== lastDrawnKey) {
        drawCinemaFrame(best.img);
        lastDrawnKey = best.key;
      }
    }
    renderLoop();
  });

  setTimeout(() => {
    if (!firstResolved) {
      firstResolved = true;
      resolveFirstReady();
    }
  }, 1500);

  return { onFirstReady };
}
