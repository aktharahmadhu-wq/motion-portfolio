import { useEffect, useRef } from 'react';

const FRAME_COUNT = 300;
const frameSrc = (i) =>
  `/frames/ezgif-frame-${String(i + 1).padStart(3, '0')}.jpg`;

/**
 * Preserved original scroll-driven canvas animation.
 * Keeps exact color, rendering, easing (1 - Math.exp(-10 * dt)),
 * frame mapping, and timing intact across the full page scroll.
 */
export default function ScrollCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const frames = new Array(FRAME_COUNT).fill(null);
    let canvasWidth = 0;
    let canvasHeight = 0;

    let targetFrame = 0;
    let currentFrame = 0;
    let lastDrawnIndex = -1;
    let lastTime = performance.now();
    let rafId = 0;
    let disposed = false;

    function getBestFrame(index) {
      if (frames[index]) return frames[index];
      for (let offset = 1; offset < FRAME_COUNT; offset++) {
        if (index - offset >= 0 && frames[index - offset]) {
          return frames[index - offset];
        }
        if (index + offset < FRAME_COUNT && frames[index + offset]) {
          return frames[index + offset];
        }
      }
      return null;
    }

    function drawFrame(index) {
      const clamped = Math.max(0, Math.min(FRAME_COUNT - 1, index));
      const img = getBestFrame(clamped);
      if (!img) return;

      const imgW = img.width || img.naturalWidth;
      const imgH = img.height || img.naturalHeight;
      if (!imgW || !imgH) return;

      const scale = Math.max(canvasWidth / imgW, canvasHeight / imgH);
      const drawW = imgW * scale;
      const drawH = imgH * scale;
      const offsetX = (canvasWidth - drawW) * 0.5;
      const offsetY = (canvasHeight - drawH) * 0.5;

      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvasWidth = Math.round(w * dpr);
      canvasHeight = Math.round(h * dpr);
      canvas.width = canvasWidth;
      canvas.height = canvasHeight;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      lastDrawnIndex = -1;
      drawFrame(Math.round(currentFrame));
    }

    function updateTargetFromScroll() {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        maxScroll > 0
          ? Math.max(0, Math.min(1, window.scrollY / maxScroll))
          : 0;
      targetFrame = progress * (FRAME_COUNT - 1);
    }

    function tick(now) {
      if (disposed) return;

      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      const diff = targetFrame - currentFrame;
      if (Math.abs(diff) > 0.001) {
        const ease = 1 - Math.exp(-10 * dt);
        currentFrame += diff * ease;
      } else {
        currentFrame = targetFrame;
      }

      const frameIndex = Math.round(currentFrame);
      if (frameIndex !== lastDrawnIndex) {
        drawFrame(frameIndex);
        lastDrawnIndex = frames[frameIndex] ? frameIndex : -1;
      }

      rafId = requestAnimationFrame(tick);
    }

    function loadFrame(index) {
      return new Promise((resolve) => {
        if (disposed) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          if (disposed) {
            resolve();
            return;
          }
          if (typeof createImageBitmap === 'function') {
            createImageBitmap(img)
              .then((bitmap) => {
                if (disposed) {
                  bitmap.close?.();
                  resolve();
                  return;
                }
                frames[index] = bitmap;
                if (index === 0 || Math.round(currentFrame) === index) {
                  lastDrawnIndex = -1;
                  drawFrame(Math.round(currentFrame));
                }
                resolve();
              })
              .catch(() => {
                frames[index] = img;
                if (index === 0 || Math.round(currentFrame) === index) {
                  lastDrawnIndex = -1;
                  drawFrame(Math.round(currentFrame));
                }
                resolve();
              });
          } else {
            frames[index] = img;
            if (index === 0 || Math.round(currentFrame) === index) {
              lastDrawnIndex = -1;
              drawFrame(Math.round(currentFrame));
            }
            resolve();
          }
        };
        img.onerror = resolve;
        img.src = frameSrc(index);
      });
    }

    async function preloadAll() {
      await loadFrame(0);
      const concurrency = 12;
      let next = 1;

      async function worker() {
        while (next < FRAME_COUNT && !disposed) {
          const idx = next++;
          await loadFrame(idx);
        }
      }

      await Promise.all(Array.from({ length: concurrency }, () => worker()));
    }

    window.addEventListener('scroll', updateTargetFromScroll, {
      passive: true,
    });
    window.addEventListener('resize', resize, { passive: true });
    const resizeObserver =
      typeof ResizeObserver === 'function'
        ? new ResizeObserver(() => updateTargetFromScroll())
        : null;
    resizeObserver?.observe(document.body);

    resize();
    updateTargetFromScroll();
    currentFrame = targetFrame;
    preloadAll();
    rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateTargetFromScroll);
      window.removeEventListener('resize', resize);
      resizeObserver?.disconnect();
      frames.forEach((f) => {
        if (f && typeof f.close === 'function') {
          f.close();
        }
      });
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="canvas"
      aria-hidden="true"
      className="fixed inset-0 h-screen w-screen block pointer-events-none z-0"
    />
  );
}
