import { useEffect, useRef } from 'react';

/**
 * Lightweight native Canvas 2D golden particle starfield & outer-edge halos.
 * Replaces WebGL overhead (~500KB) while keeping a transparent center so the
 * preserved original scroll animation canvas remains completely untouched.
 */
export default function CosmicBackdrop() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;

    const palette = ['#D4AF37', '#F5D76E', '#E6C76A', '#9A7B2C'];
    const particles = Array.from({ length: 85 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.7 + Math.random() * 1.4,
      vx: (Math.random() - 0.5) * 0.006,
      vy: -0.004 - Math.random() * 0.008,
      alpha: 0.2 + Math.random() * 0.55,
      color: palette[i % palette.length],
    }));

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    let lastTime = performance.now();

    const draw = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x = (p.x + p.vx * dt + 1) % 1;
          p.y = (p.y + p.vy * dt + 1) % 1;
        }
        const px = p.x * width;
        const py = p.y * height;

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    if (prefersReducedMotion) {
      draw(performance.now());
    } else {
      rafId = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[1] overflow-hidden"
    >
      {/* Subtle outer corner champagne-gold ambient glows */}
      <div
        className="absolute -top-44 -left-44 h-[480px] w-[480px] rounded-full opacity-20 blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.34) 0%, rgba(16,16,16,0.08) 55%, transparent 75%)',
        }}
      />
      <div
        className="absolute -bottom-48 -right-44 h-[500px] w-[500px] rounded-full opacity-20 blur-[145px]"
        style={{
          background:
            'radial-gradient(circle, rgba(245,215,110,0.28) 0%, rgba(16,16,16,0.08) 55%, transparent 75%)',
        }}
      />
      <canvas ref={canvasRef} className="h-full w-full block" />
    </div>
  );
}
