import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Download,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { RESUME_FILE } from '../data/portfolioData';
import RotatingPillarOrbit from './RotatingPillarOrbit';

const HERO_PILLARS = [
  {
    code: '01',
    title: 'ECE × Data Science',
    subtitle: 'SRMIST Tiruchirappalli • CGPA 9.38',
    targetId: 'education',
  },
  {
    code: '02',
    title: 'IEEE EDS Student Chair',
    subtitle: 'Electron Devices Society Leadership',
    targetId: 'leadership',
  },
  {
    code: '03',
    title: 'AI & Data Analytics',
    subtitle: 'Python, SQL, GenAI & ML',
    targetId: 'universe',
  },
  {
    code: '04',
    title: 'Embedded & VLSI Track',
    subtitle: 'Sensors, Verilog & Silicon Design',
    targetId: 'skills',
  },
];

function MagneticButton({ children, className, onClick, href, download }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.16;
    setOffset({ x, y });
  };

  const onLeave = () => setOffset({ x: 0, y: 0 });

  if (href) {
    return (
      <a
        href={href}
        download={download}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
          transition: 'transform 160ms ease-out',
        }}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: 'transform 160ms ease-out',
      }}
      className={className}
    >
      {children}
    </button>
  );
}

export default function HeroSection({ profile, introRevealed = true }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleVisualMove = (e) => {
    if (
      typeof window !== 'undefined' &&
      !window.matchMedia('(pointer: fine)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 12, ry: nx * 12 });
  };

  const resetVisualTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section
      id="home"
      className="relative z-10 min-h-screen flex flex-col justify-center pt-28 pb-14 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Editorial Composition */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={introRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
            transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 relative rounded-3xl bg-[#050505]/78 backdrop-blur-md border border-[#D4AF37]/20 p-7 sm:p-10"
          >
            {/* Unified Top Editorial Eyebrow */}
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="font-semibold tracking-wider uppercase text-[#F5D76E]">
                {profile.name}
              </span>
              <span className="text-[#D4AF37]/40">—</span>
              <span className="inline-flex items-center gap-1.5 text-[#E6C76A]">
                <Award className="h-3.5 w-3.5 text-[#D4AF37]" />
                {profile.leadershipDesignation}
              </span>
            </div>

            {/* Bold Editorial Display Headline */}
            <h1 className="mt-6 font-display text-3xl min-[380px]:text-4xl sm:text-6xl xl:text-[4.25rem] font-bold tracking-tight leading-[0.98] text-[#F5F5F5] uppercase">
              {profile.heroHeadingTop}
              <span className="block mt-1.5 animate-gradient-text">
                {profile.heroHeadingAccent}
              </span>
            </h1>

            {/* Supporting Line */}
            <p className="mt-5 text-base sm:text-xl font-medium tracking-wide text-[#E6C76A]">
              {profile.heroSubheading}
            </p>

            {/* Professional Introduction */}
            <p className="mt-4 text-sm sm:text-base text-[#A0A0A0] leading-relaxed max-w-xl">
              {profile.heroIntro}
            </p>

            {/* Magnetic Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <MagneticButton
                onClick={() => scrollTo('projects')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#C59B27] via-[#F5D76E] to-[#D4AF37] px-6 py-3 text-sm font-bold text-[#050505] shadow-[0_0_24px_rgba(212,175,55,0.32)] hover:shadow-[0_0_34px_rgba(245,215,110,0.55)] cursor-pointer"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </MagneticButton>

              <MagneticButton
                href={RESUME_FILE.url}
                download={RESUME_FILE.filename}
                className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#101010]/90 px-6 py-3 text-sm font-semibold text-[#F5D76E] hover:border-[#F5D76E] hover:bg-[#D4AF37]/12"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </MagneticButton>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-[#A0A0A0] hover:text-[#F5F5F5] transition-colors cursor-pointer"
              >
                <span>Let&apos;s Connect →</span>
              </button>
            </div>

            {/* Clean Contact & Social Bar */}
            <div className="mt-9 pt-6 border-t border-[#D4AF37]/20 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#101010] text-[#E6C76A] hover:border-[#F5D76E] hover:text-white transition-all"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#101010] text-[#E6C76A] hover:border-[#F5D76E] hover:text-white transition-all"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Email"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#101010] text-[#E6C76A] hover:border-[#F5D76E] hover:text-white transition-all"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>

              <span className="text-xs font-mono text-[#A0A0A0]">
                {profile.email}
              </span>
            </div>
          </motion.div>

          {/* Right: 3D Mouse-Reactive Silicon/Engineering Visual + Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={
              introRevealed
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.94 }
            }
            transition={{
              duration: 0.9,
              delay: introRevealed ? 0.14 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5 flex items-center justify-center"
          >
            <div
              onMouseMove={handleVisualMove}
              onMouseLeave={resetVisualTilt}
              style={{
                transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition: 'transform 220ms ease-out',
              }}
              className="relative h-[268px] w-[268px] min-[380px]:h-[320px] min-[380px]:w-[320px] sm:h-[400px] sm:w-[400px] max-w-full flex items-center justify-center preserve-3d"
            >
              {/* Precision Engineering Wafer / Reticle SVG (Depth Layer) */}
              <svg
                viewBox="0 0 400 400"
                aria-hidden="true"
                style={{ transform: 'translateZ(-24px)' }}
                className="absolute inset-0 h-full w-full pointer-events-none animate-orbit-slow opacity-70"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="192"
                  fill="none"
                  stroke="rgba(212,175,55,0.28)"
                  strokeWidth="1"
                  strokeDasharray="4 10"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="172"
                  fill="none"
                  stroke="rgba(245,215,110,0.22)"
                  strokeWidth="1"
                />
                <path
                  d="M200 4 V24 M200 376 V396 M4 200 H24 M376 200 H396"
                  stroke="#F5D76E"
                  strokeWidth="1.5"
                />
                <circle cx="200" cy="8" r="3.5" fill="#F5D76E" />
                <circle cx="200" cy="392" r="2.5" fill="#D4AF37" />
              </svg>

              {/* Inner Counter-Rotating Calibration Ring */}
              <div
                aria-hidden="true"
                style={{ transform: 'translateZ(10px)' }}
                className="absolute inset-8 rounded-full border border-dashed border-[#D4AF37]/30 animate-orbit-reverse pointer-events-none"
              />

              {/* Subtle Warm Gold Glow */}
              <div
                aria-hidden="true"
                className="absolute inset-12 rounded-full bg-[#D4AF37]/15 blur-3xl pointer-events-none"
              />

              {/* Portrait Frame (Harmonized Warm Matte Vignette) */}
              <div
                style={{ transform: 'translateZ(26px)' }}
                className="relative h-[200px] w-[200px] min-[380px]:h-[238px] min-[380px]:w-[238px] sm:h-[296px] sm:w-[296px] rounded-full p-[2px] bg-gradient-to-b from-[#F5D76E] via-[#D4AF37] to-[#5C4510] shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
              >
                <div className="relative h-full w-full rounded-full overflow-hidden bg-[#050505]">
                  <img
                    src="/images/crimson-portrait.png"
                    alt={profile.name}
                    className="h-full w-full object-cover object-top scale-105 saturate-[0.75] contrast-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 42%, transparent 45%, rgba(16,12,4,0.45) 82%, rgba(5,5,5,0.92) 100%)',
                    }}
                  />
                </div>
              </div>

              {/* Floating Telemetry Tag */}
              <div
                style={{ transform: 'translateZ(42px)' }}
                className="absolute -bottom-2 right-2 sm:right-6 rounded-full border border-[#D4AF37]/40 bg-[#0A0A0A]/95 px-3.5 py-1.5 text-[11px] font-mono text-[#F5D76E] shadow-lg"
              >
                ECE × DATA SCIENCE
              </div>
            </div>
          </motion.div>
        </div>

        {/* 3D Rotating Focus Pillar Orbit */}
        <RotatingPillarOrbit pillars={HERO_PILLARS} onSelectPillar={scrollTo} />
      </div>
    </section>
  );
}
