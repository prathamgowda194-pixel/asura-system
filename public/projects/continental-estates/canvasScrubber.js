/**
 * ============================================================================
 * CONTINENTAL ESTATES — OPUS 5.5 DUAL-TIER 60FPS WEBP CANVAS SCRUB ENGINE
 * ============================================================================
 * Implements the exact Barty-Bart Opus 5.5 architecture:
 *  - Dual-tier WebP streams: instant 640x360 low-res preloader + crisp 1280x720 high-res
 *  - requestAnimationFrame sliding window [-10, +20] with img.decode() GPU warming
 *  - Device-pixel-ratio sharp cover-fit drawing (getBoundingClientRect * dpr)
 *  - Floating-point lerp momentum (currentFrame += (target - current) * 0.14)
 *  - Optional zero-404 drop-in <video> upgrade via window.CE_FLOW_CLIPS
 */

export function initCinemaCanvasScrubbers() {
  const tracks = Array.from(document.querySelectorAll('.ce-cinema-track[data-seq]'));
  if (!tracks.length) return { onFirstReady: Promise.resolve() };

  const enabledClips = window.CE_FLOW_CLIPS || {};
  const isMobile = window.matchMedia('(max-width: 768px)').matches;
  let resolveFirstReady;
  const onFirstReady = new Promise((r) => { resolveFirstReady = r; });
  let firstResolved = false;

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
    const lowUrl = (i) => `assets/frames/${seq}/low/${pad3(i)}.webp`;
    const highUrl = (i) => `assets/frames/${seq}/high/${pad3(i)}.webp`;

    // Optional Google Flow MP4 drop-in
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
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cssW = Math.max(320, Math.round(rect.width));
      cssH = Math.max(320, Math.round(rect.height));
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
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
          if (trackIdx === 0 && idx === 0 && !firstResolved) {
            firstResolved = true;
            resolveFirstReady();
          }
          if (Math.abs(idx - Math.round(currentFrame)) <= 1) {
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
      const start = Math.max(0, centerIdx - 8);
      const end = Math.min(totalFrames - 1, centerIdx + 18);
      for (let i = start; i <= end; i++) {
        loadTierFrame(i, 'low');
        if (!isMobile || i % 2 === 0) {
          loadTierFrame(i, 'high');
        }
      }
    }

    // Immediate bootstrap for frame 0 + first 10 frames of Hero; frame 0 of other chapters
    loadTierFrame(0, 'low');
    loadTierFrame(0, 'high');
    if (trackIdx === 0) {
      for (let i = 1; i < Math.min(14, totalFrames); i++) {
        loadTierFrame(i, 'low');
        loadTierFrame(i, 'high');
      }
    }

    function drawCover(img) {
      const iw = img.naturalWidth || img.width;
      const ih = img.naturalHeight || img.height;
      if (!iw || !ih) return;
      const scale = Math.max(cssW / iw, cssH / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cssW - dw) * 0.5;
      const dy = (cssH - dh) * 0.5;
      ctx.drawImage(img, dx, dy, dw, dh);
    }

    function resolveBestFrame(idx) {
      if (highCache[idx]) return { img: highCache[idx], key: `h${idx}` };
      if (lowCache[idx]) return { img: lowCache[idx], key: `l${idx}` };
      for (let d = 1; d < 12; d++) {
        if (idx - d >= 0 && highCache[idx - d]) return { img: highCache[idx - d], key: `h${idx - d}` };
        if (idx - d >= 0 && lowCache[idx - d]) return { img: lowCache[idx - d], key: `l${idx - d}` };
        if (idx + d < totalFrames && lowCache[idx + d]) return { img: lowCache[idx + d], key: `l${idx + d}` };
      }
      return null;
    }

    function updateProgress(p) {
      const clamped = Math.max(0, Math.min(1, p));
      targetFrame = clamped * (totalFrames - 1);

      if (videoReady && video.duration) {
        video.currentTime = clamped * (video.duration - 0.04);
      }

      // Exact Reference Video 1 caption choreography: clean title at start, fades smoothly away before mid-action
      if (caption) {
        const fadeOut = Math.max(0, 1 - clamped * 3.6);
        caption.style.opacity = fadeOut.toFixed(3);
        caption.style.transform = `translate3d(0, ${(-clamped * 36).toFixed(1)}px, 0)`;
      }
    }

    // Attach ScrollTrigger or native scroll fallback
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
      }, { rootMargin: '650px 0px' });
      io.observe(track);
    }

    function renderLoop() {
      requestAnimationFrame(renderLoop);
      if (!inView || document.hidden || videoReady) return;
      currentFrame += (targetFrame - currentFrame) * 0.14;
      const idx = Math.max(0, Math.min(totalFrames - 1, Math.floor(currentFrame + 0.0001)));
      warmWindow(idx);
      const best = resolveBestFrame(idx);
      if (best && best.key !== lastDrawnKey) {
        drawCover(best.img);
        lastDrawnKey = best.key;
      }
    }
    renderLoop();
  });

  // Safety timeout so preloader never hangs on slow networks
  setTimeout(() => {
    if (!firstResolved) {
      firstResolved = true;
      resolveFirstReady();
    }
  }, 1500);

  return { onFirstReady };
}
