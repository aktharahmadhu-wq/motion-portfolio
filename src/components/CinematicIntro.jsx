import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';

/**
 * Lightweight, curated gold dust particle positions (deterministic for hydration & 60fps mobile perf).
 */
const PARTICLES = [
  { id: 1, left: '8%', top: '18%', size: 2, dur: '6.8s', dx: '12px', dy: '-26px', opacity: 0.45 },
  { id: 2, left: '16%', top: '72%', size: 3, dur: '8.2s', dx: '-10px', dy: '-30px', opacity: 0.55 },
  { id: 3, left: '22%', top: '34%', size: 1.5, dur: '5.9s', dx: '8px', dy: '-20px', opacity: 0.35 },
  { id: 4, left: '29%', top: '82%', size: 2.5, dur: '7.4s', dx: '14px', dy: '-24px', opacity: 0.5 },
  { id: 5, left: '37%', top: '22%', size: 2, dur: '6.4s', dx: '-12px', dy: '-18px', opacity: 0.42 },
  { id: 6, left: '44%', top: '65%', size: 1.5, dur: '7.9s', dx: '6px', dy: '-28px', opacity: 0.36 },
  { id: 7, left: '53%', top: '15%', size: 2.5, dur: '6.2s', dx: '-8px', dy: '-22px', opacity: 0.52 },
  { id: 8, left: '61%', top: '78%', size: 2, dur: '8.6s', dx: '10px', dy: '-26px', opacity: 0.46 },
  { id: 9, left: '68%', top: '28%', size: 3, dur: '7.1s', dx: '-14px', dy: '-20px', opacity: 0.58 },
  { id: 10, left: '75%', top: '60%', size: 1.5, dur: '6.5s', dx: '9px', dy: '-24px', opacity: 0.38 },
  { id: 11, left: '83%', top: '20%', size: 2, dur: '7.7s', dx: '-9px', dy: '-30px', opacity: 0.48 },
  { id: 12, left: '90%', top: '74%', size: 2.5, dur: '6.9s', dx: '11px', dy: '-22px', opacity: 0.5 },
  { id: 13, left: '13%', top: '50%', size: 2, dur: '8.1s', dx: '10px', dy: '-18px', opacity: 0.4 },
  { id: 14, left: '49%', top: '88%', size: 2, dur: '7.3s', dx: '-6px', dy: '-25px', opacity: 0.44 },
  { id: 15, left: '86%', top: '44%', size: 2.5, dur: '6.6s', dx: '-12px', dy: '-21px', opacity: 0.45 },
  { id: 16, left: '5%', top: '38%', size: 1.5, dur: '7.5s', dx: '7px', dy: '-19px', opacity: 0.34 },
  { id: 17, left: '58%', top: '42%', size: 2, dur: '8.4s', dx: '8px', dy: '-27px', opacity: 0.32 },
  { id: 18, left: '94%', top: '58%', size: 2, dur: '6.7s', dx: '-8px', dy: '-23px', opacity: 0.42 },
];

function MetallicPAMonogram({ emblemRef, sweepRef }) {
  return (
    <div
      className="relative h-28 w-28 sm:h-36 sm:w-36 md:h-40 md:w-40 flex items-center justify-center"
      style={{ perspective: '1100px' }}
    >
      {/* Subtle architectural reticle halo behind medallion */}
      <svg
        viewBox="0 0 220 220"
        aria-hidden="true"
        className="absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)] pointer-events-none opacity-60 animate-orbit-slow"
      >
        <circle
          cx="110"
          cy="110"
          r="102"
          fill="none"
          stroke="rgba(212,175,55,0.28)"
          strokeWidth="0.9"
          strokeDasharray="3 8"
        />
        <circle
          cx="110"
          cy="110"
          r="92"
          fill="none"
          stroke="rgba(245,215,110,0.16)"
          strokeWidth="0.7"
        />
        <path
          d="M110 4 V14 M110 206 V216 M4 110 H14 M206 110 H216"
          stroke="#F5D76E"
          strokeWidth="1.2"
          opacity="0.75"
        />
      </svg>

      {/* 3D Extruded Medallion Stack */}
      <div
        ref={emblemRef}
        className="relative h-full w-full preserve-3d will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Depth extrusion plates (brushed bronze/obsidian side thickness) */}
        <div
          aria-hidden="true"
          className="absolute inset-1 rounded-full bg-gradient-to-b from-[#4F3B10] via-[#1E1708] to-[#080705] border border-[#6E5317]/60"
          style={{ transform: 'translateZ(-10px)' }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0.5 rounded-full bg-gradient-to-b from-[#73581B] via-[#261D0A] to-[#0A0805] border border-[#8C6D1F]/70"
          style={{ transform: 'translateZ(-6px)' }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-gradient-to-b from-[#A3812A] via-[#3A2D0E] to-[#120E05] border border-[#C59B27]/75"
          style={{ transform: 'translateZ(-3px)' }}
        />

        {/* Front Metallic Face */}
        <div
          className="relative h-full w-full rounded-full overflow-hidden shadow-[0_24px_65px_rgba(0,0,0,0.92),0_0_38px_rgba(212,175,55,0.22)]"
          style={{ transform: 'translateZ(2px)' }}
        >
          <svg
            viewBox="0 0 200 200"
            className="h-full w-full block"
            role="img"
            aria-label="PA Metallic Monogram"
          >
            <defs>
              {/* Brushed dark obsidian core */}
              <radialGradient id="pa-obsidian-core" cx="35%" cy="28%" r="75%">
                <stop offset="0%" stopColor="#1D1B17" />
                <stop offset="55%" stopColor="#0D0C0A" />
                <stop offset="100%" stopColor="#050505" />
              </radialGradient>

              {/* Outer chamfered gold rim */}
              <linearGradient id="pa-gold-rim" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF2B8" />
                <stop offset="28%" stopColor="#F5D76E" />
                <stop offset="55%" stopColor="#C99E2C" />
                <stop offset="82%" stopColor="#8A691B" />
                <stop offset="100%" stopColor="#E6C76A" />
              </linearGradient>

              {/* Brushed champagne gold for PA typography */}
              <linearGradient id="pa-letter-metal" x1="12%" y1="8%" x2="88%" y2="92%">
                <stop offset="0%" stopColor="#FFF5CC" />
                <stop offset="24%" stopColor="#F5D76E" />
                <stop offset="52%" stopColor="#D4AF37" />
                <stop offset="78%" stopColor="#9A7820" />
                <stop offset="100%" stopColor="#F3D166" />
              </linearGradient>

              {/* Crisp specular highlight bevel */}
              <linearGradient id="pa-letter-bevel" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFF9DF" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#D4AF37" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#5C440F" stopOpacity="0.9" />
              </linearGradient>
            </defs>

            {/* Outer beveled bezel */}
            <circle cx="100" cy="100" r="98" fill="url(#pa-gold-rim)" />
            <circle cx="100" cy="100" r="93.5" fill="#070707" />
            <circle cx="100" cy="100" r="90" fill="url(#pa-obsidian-core)" />

            {/* Precision inner hairline rings & micro notches */}
            <circle
              cx="100"
              cy="100"
              r="81"
              fill="none"
              stroke="url(#pa-gold-rim)"
              strokeWidth="0.9"
              strokeOpacity="0.52"
            />
            <circle
              cx="100"
              cy="100"
              r="76"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="0.5"
              strokeDasharray="1.5 6"
              strokeOpacity="0.4"
            />

            {/* Subtle brushed horizontal micro-texture bands */}
            <g opacity="0.06" stroke="#F5D76E" strokeWidth="0.6">
              <line x1="25" y1="60" x2="175" y2="60" />
              <line x1="18" y1="80" x2="182" y2="80" />
              <line x1="16" y1="100" x2="184" y2="100" />
              <line x1="18" y1="120" x2="182" y2="120" />
              <line x1="25" y1="140" x2="175" y2="140" />
            </g>

            {/* Precision Architectural "P" & "A" Monogram */}
            <g transform="translate(0 1)" opacity="0.55">
              <path
                fillRule="evenodd"
                fill="#000000"
                d="M44 136 V64 H74 C89 64 97 72 97 84 C97 96 89 104 74 104 H58 V136 Z M58 76 V92 H73 C80 92 84 89 84 84 C84 79 80 76 73 76 Z"
              />
              <path
                fillRule="evenodd"
                fill="#000000"
                d="M96 136 L120 64 H132 L156 136 H142 L136 119 H116 L110 136 Z M126 82 L119 108 H133 Z"
              />
            </g>

            <g>
              {/* Letter P */}
              <path
                fillRule="evenodd"
                fill="url(#pa-letter-metal)"
                stroke="url(#pa-letter-bevel)"
                strokeWidth="0.9"
                d="M44 136 V64 H74 C89 64 97 72 97 84 C97 96 89 104 74 104 H58 V136 Z M58 76 V92 H73 C80 92 84 89 84 84 C84 79 80 76 73 76 Z"
              />
              {/* Letter A */}
              <path
                fillRule="evenodd"
                fill="url(#pa-letter-metal)"
                stroke="url(#pa-letter-bevel)"
                strokeWidth="0.9"
                d="M96 136 L120 64 H132 L156 136 H142 L136 119 H116 L110 136 Z M126 82 L119 108 H133 Z"
              />
            </g>

            {/* Fine semiconductor precision baseline beneath monogram */}
            <line
              x1="56"
              y1="149"
              x2="144"
              y2="149"
              stroke="url(#pa-gold-rim)"
              strokeWidth="1.1"
              strokeOpacity="0.65"
            />
            <circle cx="100" cy="149" r="2.2" fill="#FFF2B8" />
          </svg>

          {/* Animated Gold Specular Reflection Overlay */}
          <div
            ref={sweepRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
          >
            <div className="animate-intro-sheen h-full w-1/2 bg-gradient-to-r from-transparent via-[#FFF4C4]/30 to-transparent" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CinematicIntro({ onRevealHomepage, onComplete }) {
  const rootRef = useRef(null);
  const backdropRef = useRef(null);
  const particlesRef = useRef(null);
  const beamRef = useRef(null);
  const diagonalSweepRef = useRef(null);
  const emblemSlotRef = useRef(null);
  const emblem3DRef = useRef(null);
  const sweepRef = useRef(null);
  const haloRef = useRef(null);
  const textGroupRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const line3Ref = useRef(null);
  const line4Ref = useRef(null);
  const skipBtnRef = useRef(null);

  const timelineRef = useRef(null);
  const finishingRef = useRef(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const visibleParticles = useMemo(
    () => (isMobile ? PARTICLES.slice(0, 10) : PARTICLES),
    [isMobile]
  );

  const runFinishTransition = (immediate = false) => {
    if (finishingRef.current) return;
    finishingRef.current = true;

    onRevealHomepage?.();

    if (timelineRef.current) {
      timelineRef.current.kill();
    }

    const slotEl = emblemSlotRef.current;
    const rootEl = rootRef.current;
    if (!rootEl) {
      onComplete?.();
      return;
    }

    const navTarget = document.querySelector('[data-nav-brand-badge]');
    let dx = 0;
    let dy = 0;
    let targetScale = 0.24;

    if (slotEl) {
      const slotRect = slotEl.getBoundingClientRect();
      if (navTarget) {
        const navRect = navTarget.getBoundingClientRect();
        dx =
          navRect.left +
          navRect.width / 2 -
          (slotRect.left + slotRect.width / 2);
        dy =
          navRect.top +
          navRect.height / 2 -
          (slotRect.top + slotRect.height / 2);
        targetScale = Math.max(
          0.18,
          Math.min(0.32, navRect.width / Math.max(slotRect.width, 1))
        );
      } else {
        dx = 36 - (slotRect.left + slotRect.width / 2);
        dy = 32 - (slotRect.top + slotRect.height / 2);
      }
    }

    const exitTl = gsap.timeline({
      onComplete: () => {
        onComplete?.();
      },
    });

    const fadeDur = immediate ? 0.36 : 0.72;
    const moveDur = immediate ? 0.42 : 0.92;

    if (skipBtnRef.current) {
      exitTl.to(
        skipBtnRef.current,
        { opacity: 0, y: 8, duration: 0.22, ease: 'power2.out' },
        0
      );
    }

    if (textGroupRef.current) {
      exitTl.to(
        textGroupRef.current,
        { opacity: 0, y: -14, duration: immediate ? 0.24 : 0.48, ease: 'power2.in' },
        0
      );
    }

    if (haloRef.current) {
      exitTl.to(
        haloRef.current,
        { opacity: 0, scale: 1.15, duration: fadeDur, ease: 'power2.out' },
        0
      );
    }

    if (particlesRef.current) {
      exitTl.to(
        particlesRef.current,
        { opacity: 0, duration: fadeDur, ease: 'power2.out' },
        0.05
      );
    }

    if (slotEl) {
      exitTl.to(
        slotEl,
        {
          x: dx,
          y: dy,
          scale: targetScale,
          opacity: 0,
          duration: moveDur,
          ease: 'power3.inOut',
        },
        0
      );
    }

    if (emblem3DRef.current) {
      exitTl.to(
        emblem3DRef.current,
        {
          rotateX: 0,
          rotateY: 0,
          duration: moveDur * 0.7,
          ease: 'power2.out',
        },
        0
      );
    }

    if (backdropRef.current) {
      exitTl.to(
        backdropRef.current,
        { opacity: 0, duration: moveDur, ease: 'power2.inOut' },
        immediate ? 0.08 : 0.16
      );
    }
  };

  useEffect(() => {
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        runFinishTransition(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const ctx = gsap.context(() => {
      // Initial states
      gsap.set(particlesRef.current, { opacity: 0 });
      gsap.set(beamRef.current, { scaleX: 0, opacity: 0, transformOrigin: 'center center' });
      gsap.set(diagonalSweepRef.current, { xPercent: -130, opacity: 0 });
      gsap.set(haloRef.current, { opacity: 0, scale: 0.82 });
      gsap.set(emblemSlotRef.current, { opacity: 0, scale: 0.76 });
      gsap.set(emblem3DRef.current, {
        transformPerspective: 1100,
        rotateY: -34,
        rotateX: 16,
      });
      gsap.set(
        [line1Ref.current, line2Ref.current, line3Ref.current, line4Ref.current],
        { opacity: 0, y: 18 }
      );
      gsap.set(skipBtnRef.current, { opacity: 0, y: 10 });

      const tl = gsap.timeline({
        onComplete: () => {
          // Ensure clean state even if scene 4 already triggers transition
        },
      });
      timelineRef.current = tl;

      // Subtle skip button entrance
      tl.to(
        skipBtnRef.current,
        { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' },
        0.35
      );

      // SCENE 1: The Awakening (0.0s -> 1.45s)
      tl.to(
        particlesRef.current,
        { opacity: 1, duration: 1.0, ease: 'power2.out' },
        0.1
      )
        .to(
          beamRef.current,
          { scaleX: 1, opacity: 0.9, duration: 0.95, ease: 'power3.inOut' },
          0.18
        )
        .to(
          beamRef.current,
          { opacity: 0.22, duration: 0.7, ease: 'power2.out' },
          1.1
        )
        .to(
          diagonalSweepRef.current,
          { xPercent: 140, opacity: 0.65, duration: 1.35, ease: 'power2.inOut' },
          0.25
        )
        .to(
          diagonalSweepRef.current,
          { opacity: 0, duration: 0.35 },
          1.35
        )
        .to(
          haloRef.current,
          { opacity: 0.7, scale: 1, duration: 1.0, ease: 'power2.out' },
          0.65
        );

      // SCENE 2: 3D Metallic PA Logo Reveal (0.95s -> 2.55s)
      tl.to(
        emblemSlotRef.current,
        { opacity: 1, scale: 1, duration: 1.15, ease: 'power3.out' },
        0.95
      )
        .to(
          emblem3DRef.current,
          {
            rotateY: 8,
            rotateX: -3,
            duration: 1.15,
            ease: 'power3.out',
          },
          0.95
        )
        .to(
          emblem3DRef.current,
          {
            rotateY: 0,
            rotateX: 0,
            duration: 0.8,
            ease: 'sine.inOut',
          },
          2.1
        );

      // SCENE 3: Personal Introduction (2.35s -> 4.65s)
      tl.to(
        line1Ref.current,
        { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' },
        2.35
      )
        .to(
          line2Ref.current,
          { opacity: 1, y: 0, duration: 0.68, ease: 'power3.out' },
          2.65
        )
        .to(
          line3Ref.current,
          { opacity: 1, y: 0, duration: 0.58, ease: 'power3.out' },
          3.05
        )
        .to(
          line4Ref.current,
          { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' },
          3.4
        )
        // Subtle 3D breathing shimmer during reading hold
        .to(
          emblem3DRef.current,
          {
            rotateY: -5,
            rotateX: 3,
            duration: 0.9,
            ease: 'sine.inOut',
          },
          3.55
        );

      // SCENE 4: Transition to Existing Homepage (4.75s -> ~5.85s)
      tl.call(() => runFinishTransition(false), null, 4.75);
    }, rootRef);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', onKeyDown);
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio Cinematic Introduction"
      className="fixed inset-0 z-[120] h-[100dvh] w-full overflow-hidden select-none"
    >
      {/* Pure Black Cinematic Canvas */}
      <div
        ref={backdropRef}
        className="absolute inset-0 bg-[#050505]"
      >
        {/* Subtle edge warm obsidian depth vignette */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 44%, rgba(212,175,55,0.08) 0%, rgba(16,16,16,0.35) 38%, rgba(5,5,5,0.98) 78%)',
          }}
        />
      </div>

      {/* Scene 1: Floating Gold Dust Particles */}
      <div
        ref={particlesRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        {visibleParticles.map((p) => (
          <span
            key={p.id}
            className="animate-intro-dust absolute rounded-full bg-[#F5D76E]"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              boxShadow: '0 0 8px rgba(245, 215, 110, 0.65)',
              '--p-dur': p.dur,
              '--p-dx': p.dx,
              '--p-dy': p.dy,
              '--p-opacity': p.opacity,
            }}
          />
        ))}
      </div>

      {/* Scene 1: Thin Golden Calibration Horizon Light Sweep */}
      <div
        ref={beamRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(212,175,55,0.18) 18%, #F5D76E 50%, rgba(212,175,55,0.18) 82%, transparent 100%)',
          boxShadow: '0 0 18px rgba(245, 215, 110, 0.55)',
        }}
      />

      {/* Scene 1: Diagonal Champagne Ambient Light Sweep */}
      <div
        ref={diagonalSweepRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3"
        style={{
          background:
            'linear-gradient(105deg, transparent 0%, rgba(212,175,55,0.08) 45%, rgba(245,215,110,0.16) 50%, rgba(212,175,55,0.06) 55%, transparent 100%)',
          filter: 'blur(22px)',
        }}
      />

      {/* Center Stage Composition */}
      <div className="relative z-10 h-full w-full flex flex-col items-center justify-center px-5 sm:px-8 pb-16 sm:pb-6">
        {/* Soft Center Ambient Gold Halo */}
        <div
          ref={haloRef}
          aria-hidden="true"
          className="pointer-events-none absolute h-64 w-64 sm:h-88 sm:w-88 rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(212,175,55,0.2) 0%, rgba(212,175,55,0.05) 55%, transparent 75%)',
          }}
        />

        {/* Scene 2: Custom Metallic 3D PA Monogram */}
        <div ref={emblemSlotRef} className="relative z-20 will-change-transform">
          <MetallicPAMonogram emblemRef={emblem3DRef} sweepRef={sweepRef} />
        </div>

        {/* Scene 3: Exact Personal Introduction */}
        <div
          ref={textGroupRef}
          className="relative z-20 mt-7 sm:mt-9 max-w-3xl text-center flex flex-col items-center"
        >
          <div
            ref={line1Ref}
            className="inline-flex items-center gap-3 text-[11px] sm:text-xs font-mono font-medium tracking-[0.28em] uppercase text-[#E6C76A]"
          >
            <span className="h-px w-6 sm:w-10 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <span>HELLO, I&apos;M</span>
            <span className="h-px w-6 sm:w-10 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>

          <h1
            ref={line2Ref}
            className="mt-3 sm:mt-3.5 font-display text-2xl min-[380px]:text-3xl sm:text-5xl md:text-[3.4rem] font-bold tracking-tight leading-[1.08] uppercase animate-gradient-text drop-shadow-[0_6px_28px_rgba(0,0,0,0.9)]"
          >
            P.K. AKTHAR AHMADHU
          </h1>

          <p
            ref={line3Ref}
            className="mt-3 sm:mt-4 text-sm sm:text-lg md:text-xl font-medium tracking-wide text-[#F5F5F5]"
          >
            B.Tech ECE Student <span className="text-[#D4AF37] px-1">|</span> AI &amp; Data Science Enthusiast
          </p>

          <p
            ref={line4Ref}
            className="mt-2 text-xs sm:text-sm font-normal tracking-wider text-[#A0A0A0]"
          >
            Electronics, Embedded Systems &amp; AI Enthusiast
          </p>
        </div>
      </div>

      {/* Persistent Visible Skip Intro Button */}
      <button
        ref={skipBtnRef}
        type="button"
        onClick={() => runFinishTransition(true)}
        aria-label="Skip intro animation"
        className="fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-[130] inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#0A0A0A]/88 backdrop-blur-md px-4 py-2 text-xs font-semibold tracking-wider uppercase text-[#F5D76E] shadow-[0_8px_28px_rgba(0,0,0,0.75)] hover:border-[#F5D76E] hover:bg-[#14120C] transition-all cursor-pointer"
      >
        <span>Skip Intro</span>
        <ArrowRight className="h-3.5 w-3.5 text-[#D4AF37]" />
      </button>
    </div>
  );
}
