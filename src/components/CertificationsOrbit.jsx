import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  Award,
  Briefcase,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  Maximize2,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Trophy,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { CERTIFICATE_SMART_FILTERS } from '../data/portfolioData';

/**
 * Animated numeric counter triggered on scroll into view.
 * Respects prefers-reduced-motion accessibility preference.
 */
function AnimatedCounter({ value, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reduced) {
      setDisplay(value);
      return;
    }

    let rafId = 0;
    const duration = 900;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

function normalizeOrgName(org) {
  if (!org) return 'Other';
  return org.split('|')[0].split('(')[0].trim();
}

/**
 * Computes strictly evidence-backed verification status from credential URL / ID.
 */
function getCredentialEvidence(cert) {
  const url =
    typeof cert?.credentialUrl === 'string' ? cert.credentialUrl.trim() : '';
  const id =
    typeof cert?.credentialId === 'string' ? cert.credentialId.trim() : '';

  if (url && (url.includes('coursera.org/verify/') || id.length > 0)) {
    return { kind: 'verified', label: 'Verified Credential', url };
  }
  if (url) {
    return { kind: 'portal', label: 'Issuer Portal', url };
  }
  if (id) {
    return { kind: 'id', label: `ID: ${id}`, url: null };
  }
  return { kind: 'documented', label: 'Certificate On File', url: null };
}

/**
 * Isolated 3D Orbit Stage:
 * Updates DOM transforms directly via refs inside requestAnimationFrame so the
 * Bento gallery below never re-renders at 60fps.
 */
function OrbitStage({
  orbitCerts,
  baseRadius,
  isPaused,
  isHovering,
  setIsHovering,
  onSelectCert,
  orbitCommandRef,
  onFrontIndexChange,
}) {
  const stageRef = useRef(null);
  const slotRefs = useRef([]);
  const faceRefs = useRef([]);
  const angleRef = useRef(0);
  const snapTargetRef = useRef(null);
  const isPausedRef = useRef(isPaused);
  const isHoveringRef = useRef(isHovering);
  const lastFrontRef = useRef(0);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    isHoveringRef.current = isHovering;
  }, [isHovering]);

  const count = orbitCerts.length;
  const stepAngle = count > 0 ? 360 / count : 360;

  useEffect(() => {
    angleRef.current = 0;
    snapTargetRef.current = null;
    lastFrontRef.current = 0;
    onFrontIndexChange(0);
  }, [orbitCerts, onFrontIndexChange]);

  useEffect(() => {
    if (!orbitCommandRef) return;
    orbitCommandRef.current = {
      step: (direction) => {
        if (count === 0) return;
        const base =
          snapTargetRef.current !== null ? snapTargetRef.current : angleRef.current;
        const currentSlot = Math.round(-base / stepAngle);
        snapTargetRef.current = -(currentSlot + direction) * stepAngle;
      },
      focus: (index) => {
        if (count === 0) return;
        const base =
          snapTargetRef.current !== null ? snapTargetRef.current : angleRef.current;
        const currentCycles = Math.round(-base / 360);
        const candidates = [
          -(currentCycles * 360 + index * stepAngle),
          -((currentCycles + 1) * 360 + index * stepAngle),
          -((currentCycles - 1) * 360 + index * stepAngle),
        ];
        let best = candidates[0];
        for (const c of candidates) {
          if (Math.abs(c - base) < Math.abs(best - base)) best = c;
        }
        snapTargetRef.current = best;
      },
    };
  }, [orbitCommandRef, count, stepAngle]);

  useEffect(() => {
    if (count === 0) return;

    let rafId = 0;
    let lastTime = performance.now();

    const applyTransforms = (angle) => {
      if (stageRef.current) {
        stageRef.current.style.transform = `rotateY(${angle}deg)`;
      }

      let bestIdx = 0;
      let bestDepth = -Infinity;

      for (let i = 0; i < count; i++) {
        const slotAngle = i * stepAngle;
        const worldAngle = slotAngle + angle;
        const depth = Math.cos((worldAngle * Math.PI) / 180);
        const t = (depth + 1) / 2;
        const scale = 0.78 + t * 0.28;
        const opacity = 0.42 + t * 0.58;
        const brightness = 0.78 + t * 0.26;
        const zIndex = Math.round(t * 200);

        if (depth > bestDepth) {
          bestDepth = depth;
          bestIdx = i;
        }

        const slotEl = slotRefs.current[i];
        const faceEl = faceRefs.current[i];
        if (slotEl) {
          slotEl.style.zIndex = String(zIndex);
          slotEl.style.transform = `rotateY(${slotAngle}deg) translateZ(${baseRadius}px)`;
        }
        if (faceEl) {
          faceEl.style.opacity = String(opacity);
          faceEl.style.transform = `rotateY(${-worldAngle}deg) scale(${scale})`;
          faceEl.style.filter = `brightness(${brightness})`;
          faceEl.dataset.front = depth > 0.72 ? 'true' : 'false';
        }
      }

      if (bestIdx !== lastFrontRef.current) {
        lastFrontRef.current = bestIdx;
        onFrontIndexChange(bestIdx);
      }
    };

    const animate = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;

      if (snapTargetRef.current !== null) {
        const diff = snapTargetRef.current - angleRef.current;
        if (Math.abs(diff) > 0.12) {
          const ease = 1 - Math.exp(-8.5 * dt);
          angleRef.current += diff * ease;
        } else {
          angleRef.current = snapTargetRef.current;
          snapTargetRef.current = null;
        }
      } else if (!isPausedRef.current && !isHoveringRef.current) {
        angleRef.current -= 9 * dt;
      }

      applyTransforms(angleRef.current);
      rafId = requestAnimationFrame(animate);
    };

    applyTransforms(angleRef.current);
    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [count, stepAngle, baseRadius, onFrontIndexChange]);

  return (
    <div className="relative mt-5 h-[440px] lg:h-[490px] w-full flex items-center justify-center perspective-1400 select-none overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={{ zIndex: 50 }}
      >
        <div
          className="h-36 w-36 rounded-full blur-2xl opacity-55"
          style={{
            background:
              'radial-gradient(circle, rgba(245,215,110,0.55) 0%, rgba(212,175,55,0.28) 45%, transparent 80%)',
          }}
        />
        <div className="absolute h-12 w-12 rounded-full bg-gradient-to-br from-[#FFF0B3] via-[#D4AF37] to-[#6E5314] shadow-[0_0_45px_rgba(212,175,55,0.75)] opacity-85" />

        <div
          className="absolute rounded-full border-2 border-[#D4AF37]/45 shadow-[0_0_36px_rgba(212,175,55,0.25),inset_0_0_36px_rgba(212,175,55,0.16)]"
          style={{
            width: `${baseRadius * 2 + 64}px`,
            height: `${baseRadius * 2 + 64}px`,
            transform: 'rotateX(77deg)',
          }}
        />
        <div
          className="absolute rounded-full border border-dashed border-[#E6C76A]/25"
          style={{
            width: `${baseRadius * 2 + 124}px`,
            height: `${baseRadius * 2 + 124}px`,
            transform: 'rotateX(77deg)',
          }}
        />
      </div>

      <div
        ref={stageRef}
        className="relative h-full w-full flex items-center justify-center preserve-3d"
      >
        {orbitCerts.map((cert, index) => (
          <div
            key={cert.id}
            ref={(el) => {
              slotRefs.current[index] = el;
            }}
            className="absolute preserve-3d"
          >
            <button
              type="button"
              ref={(el) => {
                faceRefs.current[index] = el;
              }}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              onClick={() => onSelectCert(cert)}
              className="w-[248px] sm:w-[270px] text-left rounded-2xl p-3.5 cursor-pointer backdrop-blur-xl bg-[#0B0B0B]/92 border border-[#D4AF37]/40 data-[front=true]:border-[#F5D76E]/80 data-[front=true]:shadow-[0_0_40px_rgba(212,175,55,0.28)] shadow-[0_14px_30px_rgba(0,0,0,0.75)] transition-shadow duration-300"
            >
              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#D4AF37]/25 bg-white flex items-center justify-center">
                <img
                  src={cert.imageUrl}
                  alt={`${cert.title} certificate`}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
                <span className="absolute top-2 right-2 rounded-full bg-black/80 border border-[#D4AF37]/40 px-2 py-0.5 text-[10px] font-mono text-[#F5D76E]">
                  #{String(cert.order || index + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="mt-3 px-0.5">
                <h3 className="font-display text-sm font-bold text-[#F5F5F5] line-clamp-1">
                  {cert.title}
                </h3>
                <p className="mt-0.5 text-[11px] font-medium text-[#E6C76A] truncate">
                  {cert.organization}
                </p>
                <div className="mt-2 pt-2 border-t border-[#D4AF37]/15 flex items-center justify-between text-[10px] text-[#A0A0A0]">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3 text-[#D4AF37]" />
                    {cert.date || 'Certificate'}
                  </span>
                  <span className="text-[#F5D76E] font-medium">Spotlight →</span>
                </div>
              </div>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Premium Interactive Certificate Card:
 * - Subtle dark glassmorphism + thin metallic gold border
 * - Desktop-only 3D perspective tilt on hover
 * - Animated gold light sweep across the card on hover
 */
const BentoCertificateCard = memo(function BentoCertificateCard({
  cert,
  index,
  onSelectCert,
  variant = 'compact', // 'hero' | 'wide' | 'half' | 'full' | 'compact'
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const isHero = variant === 'hero' || variant === 'full';
  const isWide = variant === 'wide';
  const isHalf = variant === 'half';
  const isFull = variant === 'full';

  const handleMouseMove = (e) => {
    if (
      typeof window !== 'undefined' &&
      !window.matchMedia('(pointer: fine)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 6, ry: nx * 6 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.42, delay: Math.min(index * 0.03, 0.22) }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 200ms ease-out',
      }}
      className={`group relative overflow-hidden rounded-2xl luxury-glass-strong p-4 sm:p-5 hover:-translate-y-1 hover:border-[#F5D76E]/70 hover:shadow-[0_18px_50px_rgba(0,0,0,0.75),0_0_28px_rgba(212,175,55,0.14)] transition-all duration-300 flex flex-col justify-between ${
        isFull
          ? 'lg:col-span-12 md:flex-row md:items-center gap-6 p-5 sm:p-6'
          : isHero
          ? 'lg:col-span-7 md:flex-row md:items-center gap-6 p-5 sm:p-6'
          : isWide
          ? 'lg:col-span-5'
          : isHalf
          ? 'lg:col-span-6'
          : ''
      }`}
    >
      {/* Animated Gold Light Sweep on Hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-[#F5D76E]/12 to-transparent z-10"
      />

      {/* Thumbnail Preview */}
      <div className={isHero ? 'md:w-[54%] shrink-0 relative z-20' : 'relative z-20'}>
        <button
          type="button"
          onClick={() => onSelectCert(cert)}
          aria-label={`Open ${cert.title} in certificate spotlight`}
          className="w-full text-left cursor-pointer block"
        >
          <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#D4AF37]/25 bg-white flex items-center justify-center">
            <img
              src={cert.imageUrl}
              alt={`${cert.title} — ${cert.organization}`}
              loading="lazy"
              className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
              <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 rounded-full bg-[#050505]/90 border border-[#D4AF37]/65 px-3 py-1.5 text-[11px] font-semibold text-[#F5D76E]">
                <Maximize2 className="h-3.5 w-3.5" />
                <span>Spotlight</span>
              </span>
            </div>
            {cert.featured && (
              <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-[#050505]/90 border border-[#F5D76E]/55 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#F5D76E]">
                <Sparkles className="h-2.5 w-2.5" />
                Featured
              </span>
            )}
            <span className="absolute top-2.5 right-2.5 rounded-full bg-[#050505]/85 border border-[#D4AF37]/35 px-2 py-0.5 text-[10px] font-mono text-[#F5D76E]">
              #{String(cert.order || index + 1).padStart(2, '0')}
            </span>
          </div>
        </button>
      </div>

      {/* Metadata & View Action */}
      <div
        className={`relative z-20 flex-1 flex flex-col justify-between ${
          isHero ? '' : 'mt-4'
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#E6C76A]">
              {cert.domainTag || cert.category}
            </span>
          </div>

          <h4
            className={`mt-2.5 font-display font-bold text-[#F5F5F5] group-hover:text-[#F5D76E] transition-colors leading-snug ${
              isHero ? 'text-xl sm:text-2xl' : 'text-sm sm:text-base line-clamp-2'
            }`}
          >
            {cert.title}
          </h4>

          <p
            className={`mt-1 font-medium text-[#E6C76A] ${
              isHero ? 'text-sm sm:text-base' : 'text-xs truncate'
            }`}
          >
            {cert.organization}
          </p>

          {cert.date && (
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#A0A0A0]">
              <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span>{cert.date}</span>
            </p>
          )}
        </div>

        <div className="mt-4 pt-3 border-t border-[#D4AF37]/15 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onSelectCert(cert)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#101010] px-3.5 py-1.5 text-[11px] font-semibold text-[#F5D76E] hover:bg-[#D4AF37] hover:text-[#050505] transition-colors cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>View Certificate</span>
          </button>

          {(() => {
            const evidence = getCredentialEvidence(cert);
            if (evidence.url) {
              return (
                <a
                  href={evidence.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-[#E6C76A] hover:text-white transition-colors"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>{evidence.label}</span>
                </a>
              );
            }
            if (evidence.kind === 'id') {
              return (
                <span
                  title={evidence.label}
                  className="inline-flex items-center gap-1 text-[10px] font-mono text-[#E6C76A] max-w-[140px] truncate"
                >
                  <ShieldCheck className="h-3 w-3 text-[#D4AF37] shrink-0" />
                  <span className="truncate">{evidence.label}</span>
                </span>
              );
            }
            return (
              <span className="text-[11px] text-[#A0A0A0]">
                {evidence.label}
              </span>
            );
          })()}
        </div>
      </div>
    </motion.article>
  );
});

function SubsectionHeading({ icon: Icon, title, count, subtitle }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D4AF37]/20 pb-3 mb-6">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#F5D76E]">
          <Icon className="h-4 w-4" />
        </span>
        <div>
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#F5F5F5]">
            {title} <span className="text-[#F5D76E]">({count})</span>
          </h3>
          {subtitle && <p className="text-xs text-[#A0A0A0]">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
}

export default function CertificationsOrbit({
  certificates,
  isAdmin,
  onOpenManager,
}) {
  const [smartFilter, setSmartFilter] = useState('All');
  const [orgFilter, setOrgFilter] = useState('All Organizations');
  const [searchQuery, setSearchQuery] = useState('');
  const [frontIndex, setFrontIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [isPaused, setIsPaused] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );

  const [mobileIndex, setMobileIndex] = useState(0);
  const touchStartX = useRef(0);
  const orbitCommandRef = useRef(null);

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Only publish certificates that have an actual image file/URL
  const publishedCerts = useMemo(
    () =>
      certificates.filter(
        (c) => typeof c.imageUrl === 'string' && c.imageUrl.trim().length > 0
      ),
    [certificates]
  );

  const organizations = useMemo(() => {
    const unique = Array.from(
      new Set(publishedCerts.map((c) => normalizeOrgName(c.organization)))
    ).sort();
    return ['All Organizations', ...unique];
  }, [publishedCerts]);

  // Dynamic statistics from actual portfolio data (no invented numbers)
  const stats = useMemo(() => {
    const totalCount = publishedCerts.length;
    const technicalCount = publishedCerts.filter(
      (c) => c.category === 'Technical Certifications'
    ).length;
    const platformCount = new Set(
      publishedCerts.map((c) => normalizeOrgName(c.organization))
    ).size;
    const evidencedCount = publishedCerts.filter(
      (c) =>
        (typeof c.credentialUrl === 'string' && c.credentialUrl.trim().length > 0) ||
        (typeof c.credentialId === 'string' && c.credentialId.trim().length > 0)
    ).length;

    return [
      { label: 'Published Credentials', value: totalCount },
      { label: 'Technical Certifications', value: technicalCount },
      { label: 'Issuing Organizations', value: platformCount },
      { label: 'With Verify Link / ID', value: evidencedCount },
    ];
  }, [publishedCerts]);

  // Smart filtering + organization filter + live search
  const filteredCerts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publishedCerts.filter((c) => {
      const matchesFilter =
        smartFilter === 'All'
          ? true
          : (c.domainTag || c.category) === smartFilter ||
            c.category === smartFilter;
      if (!matchesFilter) return false;

      if (
        orgFilter !== 'All Organizations' &&
        normalizeOrgName(c.organization) !== orgFilter
      ) {
        return false;
      }

      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.organization.toLowerCase().includes(q) ||
        (c.domainTag || '').toLowerCase().includes(q) ||
        (c.credentialId || '').toLowerCase().includes(q)
      );
    });
  }, [publishedCerts, smartFilter, orgFilter, searchQuery]);

  const isDefaultAllView =
    smartFilter === 'All' &&
    orgFilter === 'All Organizations' &&
    searchQuery.trim().length === 0;

  const featuredCerts = useMemo(
    () => publishedCerts.filter((c) => c.featured),
    [publishedCerts]
  );
  const techCerts = useMemo(
    () => publishedCerts.filter((c) => c.category === 'Technical Certifications'),
    [publishedCerts]
  );
  const internCerts = useMemo(
    () => publishedCerts.filter((c) => c.category === 'Internship'),
    [publishedCerts]
  );
  const achievementCerts = useMemo(
    () =>
      publishedCerts.filter(
        (c) => c.category === 'Achievements & Participation'
      ),
    [publishedCerts]
  );
  const extraCerts = useMemo(
    () =>
      publishedCerts.filter(
        (c) =>
          c.category !== 'Technical Certifications' &&
          c.category !== 'Internship' &&
          c.category !== 'Achievements & Participation'
      ),
    [publishedCerts]
  );

  const orbitCerts =
    filteredCerts.length > 10
      ? filteredCerts
          .filter((_, i) => i % Math.ceil(filteredCerts.length / 10) === 0)
          .slice(0, 10)
      : filteredCerts;

  useEffect(() => {
    setMobileIndex(0);
    setFrontIndex(0);
  }, [smartFilter, orgFilter, searchQuery]);

  const isMobile = viewportWidth < 768;
  const count = orbitCerts.length;

  const baseRadius = Math.min(
    Math.max(200, Math.min(430, count * 46)),
    Math.max(185, Math.round(viewportWidth * 0.25))
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setZoomLevel(1);
        setLightboxIndex((prev) => (prev + 1) % publishedCerts.length);
      } else if (e.key === 'ArrowLeft') {
        setZoomLevel(1);
        setLightboxIndex(
          (prev) => (prev - 1 + publishedCerts.length) % publishedCerts.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, publishedCerts.length]);

  const openLightboxForCert = (cert) => {
    const idx = publishedCerts.findIndex((c) => c.id === cert.id);
    setZoomLevel(1);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  const stepOrbit = (direction) => {
    if (count === 0) return;
    if (isMobile) {
      setMobileIndex((prev) => (prev + direction + count) % count);
      return;
    }
    orbitCommandRef.current?.step(direction);
  };

  const focusSlot = (index) => {
    if (count === 0) return;
    if (isMobile) {
      setMobileIndex(index);
      return;
    }
    orbitCommandRef.current?.focus(index);
  };

  const activeLightboxCert =
    lightboxIndex !== null ? publishedCerts[lightboxIndex] : null;

  return (
    <section
      id="certifications"
      className="relative z-10 py-24 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        {/* 2. Certification Hero Header with Animated Counter */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/35 bg-[#101010]/90 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E6C76A]">
              <span className="font-mono text-[#F5D76E]">07</span>
              <span className="text-[#D4AF37]/50">/</span>
              <span>Digital Credential Gallery</span>
              <span className="ml-1 inline-flex items-center gap-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 px-2 py-0.5 font-mono text-[10px] text-[#F5D76E]">
                <AnimatedCounter value={publishedCerts.length} /> Credentials
              </span>
            </div>

            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F5F5F5]">
              My{' '}
              <span className="animate-gradient-text">Certifications</span>
            </h2>

            <p className="mt-3 text-base sm:text-lg font-medium text-[#E6C76A]">
              Continuous Learning. Practical Skills. Professional Growth.
            </p>

            <div className="mt-5 flex items-center gap-2">
              <span className="h-[2px] w-16 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5D76E] to-[#D4AF37]/20" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#F5D76E]" />
              <span className="h-px flex-1 max-w-[180px] bg-gradient-to-r from-[#D4AF37]/35 to-transparent" />
            </div>
          </div>

          {isAdmin && (
            <button
              type="button"
              onClick={() => onOpenManager('certificates')}
              className="self-start lg:self-end inline-flex items-center gap-2 rounded-full editorial-panel px-4 py-2.5 text-xs font-semibold text-[#E6C76A] hover:border-[#D4AF37]/60 hover:text-white transition-all cursor-pointer"
            >
              <Plus className="h-4 w-4 text-[#D4AF37]" />
              <span>Manage Certificates</span>
            </button>
          )}
        </motion.div>

        {/* 4E. Dynamic Interactive Statistics Bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#D4AF37]/20 rounded-2xl border border-[#D4AF37]/25 bg-[#080808]/90 backdrop-blur-md overflow-hidden mb-10"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="px-5 py-5 sm:px-6">
              <p className="font-display text-3xl sm:text-4xl font-bold animate-gradient-text">
                <AnimatedCounter value={stat.value} />
              </p>
              <p className="mt-1 text-xs font-medium text-[#A0A0A0] uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* 4B & 4C. Smart Category Filters + Minimal Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div
            role="tablist"
            aria-label="Filter certifications by domain"
            className="flex flex-wrap items-center gap-2"
          >
            {CERTIFICATE_SMART_FILTERS.map((filterName) => {
              const active = smartFilter === filterName;
              const filterCount =
                filterName === 'All'
                  ? publishedCerts.length
                  : publishedCerts.filter(
                      (c) => (c.domainTag || c.category) === filterName
                    ).length;

              return (
                <button
                  key={filterName}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSmartFilter(filterName)}
                  className={`rounded-full px-3.5 py-2 text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-[#C59B27] via-[#F5D76E] to-[#D4AF37] text-[#050505] font-bold shadow-[0_0_18px_rgba(212,175,55,0.3)]'
                      : 'editorial-panel text-[#A0A0A0] hover:text-white hover:border-[#D4AF37]/50'
                  }`}
                >
                  {filterName} ({filterCount})
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            <select
              value={orgFilter}
              onChange={(e) => setOrgFilter(e.target.value)}
              aria-label="Filter certificates by issuing organization"
              className="rounded-full border border-[#D4AF37]/30 bg-[#0A0A0A]/95 px-3.5 py-2 text-xs text-[#E6C76A] focus:border-[#F5D76E] focus:outline-none cursor-pointer"
            >
              {organizations.map((org) => (
                <option key={org} value={org} className="bg-[#0A0A0A] text-[#F5F5F5]">
                  {org}
                </option>
              ))}
            </select>

            <div className="relative w-full sm:w-64 shrink-0">
              <Search className="h-4 w-4 text-[#D4AF37] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title, org, or ID..."
                aria-label="Search certificates by title, issuing organization, or credential ID"
                className="w-full rounded-full border border-[#D4AF37]/30 bg-[#0A0A0A]/90 pl-10 pr-9 py-2 text-xs text-[#F5F5F5] placeholder-[#A0A0A0] focus:border-[#F5D76E] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A0A0A0] hover:text-white cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Preserved 3D Orbital Showcase */}
        {orbitCerts.length > 0 && (
          <div className="mb-14">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => stepOrbit(-1)}
                aria-label="Previous certificate in orbit"
                className="inline-flex items-center gap-1.5 rounded-full editorial-panel px-4 py-2 text-xs font-medium text-[#F5F5F5] hover:border-[#D4AF37]/60 transition-all cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4 text-[#D4AF37]" />
                <span>Prev</span>
              </button>

              {!isMobile && (
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  className="inline-flex items-center gap-2 rounded-full editorial-panel px-5 py-2 text-xs font-semibold text-[#F5D76E] border-[#D4AF37]/40 hover:border-[#F5D76E] transition-all cursor-pointer"
                >
                  {isPaused ? (
                    <>
                      <Play className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Resume Orbit</span>
                    </>
                  ) : (
                    <>
                      <Pause className="h-3.5 w-3.5 text-[#D4AF37]" />
                      <span>{isHovering ? 'Paused on Hover' : 'Pause Orbit'}</span>
                    </>
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={() => stepOrbit(1)}
                aria-label="Next certificate in orbit"
                className="inline-flex items-center gap-1.5 rounded-full editorial-panel px-4 py-2 text-xs font-medium text-[#F5F5F5] hover:border-[#D4AF37]/60 transition-all cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4 text-[#D4AF37]" />
              </button>
            </div>

            {!isMobile ? (
              <OrbitStage
                orbitCerts={orbitCerts}
                baseRadius={baseRadius}
                isPaused={isPaused}
                isHovering={isHovering}
                setIsHovering={setIsHovering}
                onSelectCert={openLightboxForCert}
                orbitCommandRef={orbitCommandRef}
                onFrontIndexChange={setFrontIndex}
              />
            ) : (
              <div
                onTouchStart={(e) => {
                  touchStartX.current = e.touches[0].clientX;
                }}
                onTouchEnd={(e) => {
                  const dx = e.changedTouches[0].clientX - touchStartX.current;
                  if (Math.abs(dx) > 42) stepOrbit(dx < 0 ? 1 : -1);
                }}
                style={{ touchAction: 'pan-y' }}
                className="mt-6 relative h-[350px] flex items-center justify-center perspective-1400 overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-52 w-52 rounded-full bg-[#D4AF37]/15 blur-3xl"
                />
                {orbitCerts.map((cert, index) => {
                  let offset = index - mobileIndex;
                  if (offset > count / 2) offset -= count;
                  if (offset < -count / 2) offset += count;
                  const isActive = offset === 0;
                  if (Math.abs(offset) > 1) return null;

                  return (
                    <motion.button
                      type="button"
                      key={cert.id}
                      animate={{
                        x: offset * Math.min(205, Math.round(viewportWidth * 0.55)),
                        scale: isActive ? 1 : 0.82,
                        rotateY: offset * -22,
                        opacity: isActive ? 1 : 0.45,
                        zIndex: isActive ? 30 : 10,
                      }}
                      transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                      onClick={() =>
                        isActive ? openLightboxForCert(cert) : setMobileIndex(index)
                      }
                      className="absolute w-[min(280px,80vw)] text-left luxury-glass-strong rounded-2xl p-3.5 border-[#D4AF37]/50 cursor-pointer"
                    >
                      <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#D4AF37]/25 bg-white">
                        <img
                          src={cert.imageUrl}
                          alt={cert.title}
                          loading="lazy"
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <h3 className="mt-3 font-display text-sm font-bold text-[#F5F5F5] line-clamp-1">
                        {cert.title}
                      </h3>
                      <p className="mt-0.5 text-[11px] text-[#E6C76A] truncate">
                        {cert.organization}
                      </p>
                      <p className="mt-1 text-[10px] text-[#A0A0A0]">
                        {cert.date || 'Certificate'}
                      </p>
                    </motion.button>
                  );
                })}
              </div>
            )}

            <div className="mt-4 flex items-center justify-center gap-2">
              {orbitCerts.map((cert, idx) => {
                const active = isMobile ? idx === mobileIndex : idx === frontIndex;
                return (
                  <button
                    key={cert.id}
                    type="button"
                    aria-label={`Focus ${cert.title}`}
                    onClick={() => focusSlot(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      active
                        ? 'w-7 bg-gradient-to-r from-[#D4AF37] to-[#F5D76E]'
                        : 'w-2 bg-white/20 hover:bg-[#D4AF37]/60'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        )}

        {/* Asymmetric Bento Gallery / Filtered Results */}
        <AnimatePresence mode="wait">
          {isDefaultAllView ? (
            <motion.div
              key="bento-all"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="space-y-16"
            >
              {/* 4D & 5. Featured Asymmetric Bento Showcase */}
              {featuredCerts.length > 0 && (
                <div>
                  <SubsectionHeading
                    icon={Sparkles}
                    title="Featured Highlights"
                    count={featuredCerts.length}
                    subtitle="Selected high-value internship and foundational engineering credentials."
                  />
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    {featuredCerts.map((cert, idx) => {
                      const isTrailingOdd =
                        featuredCerts.length % 2 === 1 &&
                        idx === featuredCerts.length - 1;
                      const cardVariant =
                        featuredCerts.length === 1 || isTrailingOdd
                          ? 'full'
                          : idx === 0
                          ? 'hero'
                          : idx === 1
                          ? 'wide'
                          : 'half';
                      return (
                        <BentoCertificateCard
                          key={cert.id}
                          cert={cert}
                          index={idx}
                          onSelectCert={openLightboxForCert}
                          variant={cardVariant}
                        />
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 1. Technical Certifications (Chronological Order 1–13) */}
              <div>
                <SubsectionHeading
                  icon={Award}
                  title="Technical Certifications"
                  count={techCerts.length}
                  subtitle="MathWorks, NVIDIA, IBM, GUVI & HCL, Infosys, be10x, Google, and HP LIFE."
                />
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {techCerts.map((cert, idx) => (
                    <BentoCertificateCard
                      key={cert.id}
                      cert={cert}
                      index={idx}
                      onSelectCert={openLightboxForCert}
                    />
                  ))}
                </div>
              </div>

              {/* 2. Internship Subsection */}
              {internCerts.length > 0 && (
                <div>
                  <SubsectionHeading
                    icon={Briefcase}
                    title="Internship"
                    count={internCerts.length}
                    subtitle="Data Science Internship completion credential."
                  />
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    {internCerts.map((cert, idx) => {
                      const isTrailingOdd =
                        internCerts.length % 2 === 1 &&
                        idx === internCerts.length - 1;
                      return (
                        <BentoCertificateCard
                          key={cert.id}
                          cert={cert}
                          index={idx}
                          onSelectCert={openLightboxForCert}
                          variant={
                            internCerts.length === 1 || isTrailingOdd
                              ? 'full'
                              : 'half'
                          }
                        />
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 3. Achievements & Participation Subsection */}
              {achievementCerts.length > 0 && (
                <div>
                  <SubsectionHeading
                    icon={Trophy}
                    title="Achievements & Participation"
                    count={achievementCerts.length}
                    subtitle="Hackathons, data competitions, leadership assessment, civic outreach, and sustainability."
                  />
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {achievementCerts.map((cert, idx) => (
                      <BentoCertificateCard
                        key={cert.id}
                        cert={cert}
                        index={idx}
                        onSelectCert={openLightboxForCert}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* 4. Additional Credentials */}
              {extraCerts.length > 0 && (
                <div>
                  <SubsectionHeading
                    icon={ShieldCheck}
                    title="Additional Credentials"
                    count={extraCerts.length}
                    subtitle="Additional university and professional credentials from your uploaded archive."
                  />
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
                    {extraCerts.map((cert, idx) => (
                      <BentoCertificateCard
                        key={cert.id}
                        cert={cert}
                        index={idx}
                        onSelectCert={openLightboxForCert}
                      />
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key={`${smartFilter}-${orgFilter}-${searchQuery}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <SubsectionHeading
                icon={Award}
                title={
                  smartFilter === 'All'
                    ? orgFilter === 'All Organizations'
                      ? 'Matching Certificates'
                      : orgFilter
                    : smartFilter
                }
                count={filteredCerts.length}
                subtitle={
                  [
                    orgFilter !== 'All Organizations' ? orgFilter : '',
                    searchQuery.trim() ? `"${searchQuery.trim()}"` : '',
                  ]
                    .filter(Boolean)
                    .join(' • ') || undefined
                }
              />

              {filteredCerts.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {filteredCerts.map((cert, idx) => (
                    <BentoCertificateCard
                      key={cert.id}
                      cert={cert}
                      index={idx}
                      onSelectCert={openLightboxForCert}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-3xl border border-[#D4AF37]/25 bg-[#080808]/90 p-10 text-center">
                  <p className="font-display text-lg font-semibold text-[#F5F5F5]">
                    No certificates match your current filter.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSmartFilter('All');
                      setOrgFilter('All Organizations');
                      setSearchQuery('');
                    }}
                    className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#101010] px-5 py-2 text-xs font-semibold text-[#F5D76E] hover:bg-[#D4AF37] hover:text-[#050505] transition-colors cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 4A. Certificate Spotlight Full-Screen Modal */}
      <AnimatePresence>
        {activeLightboxCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxCert.title}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/92 backdrop-blur-md p-3 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 14 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl max-h-[92vh] flex flex-col luxury-glass-strong rounded-3xl overflow-hidden border-[#D4AF37]/50"
            >
              <div className="px-4 sm:px-6 py-3.5 border-b border-[#D4AF37]/20 flex flex-wrap items-center justify-between gap-3 bg-[#080808]/95">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-[#E6C76A]">
                    <Award className="h-4 w-4 text-[#D4AF37] shrink-0" />
                    <span className="font-mono">
                      Certificate {lightboxIndex + 1} of {publishedCerts.length}
                    </span>
                    <span className="text-[#D4AF37]/40">•</span>
                    <span className="truncate">
                      {activeLightboxCert.domainTag || activeLightboxCert.category}
                    </span>
                  </div>
                  <h3 className="mt-0.5 font-display text-base sm:text-lg font-bold text-[#F5F5F5] truncate">
                    {activeLightboxCert.title}
                  </h3>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    aria-label="Zoom out"
                    onClick={() =>
                      setZoomLevel((z) =>
                        Math.max(1, Number((z - 0.25).toFixed(2)))
                      )
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#101010] text-[#E6C76A] hover:border-[#F5D76E] cursor-pointer"
                  >
                    <ZoomOut className="h-4 w-4" />
                  </button>
                  <span className="text-xs font-mono text-[#F5D76E] w-11 text-center">
                    {Math.round(zoomLevel * 100)}%
                  </span>
                  <button
                    type="button"
                    aria-label="Zoom in"
                    onClick={() =>
                      setZoomLevel((z) =>
                        Math.min(2.5, Number((z + 0.25).toFixed(2)))
                      )
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#101010] text-[#E6C76A] hover:border-[#F5D76E] cursor-pointer"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Reset zoom"
                    onClick={() => setZoomLevel(1)}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#101010] text-[#A0A0A0] hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Close spotlight"
                    onClick={() => setLightboxIndex(null)}
                    className="ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#F5D76E] hover:bg-[#D4AF37] hover:text-[#050505] transition-colors cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-auto bg-[#050505] p-4 sm:p-6 flex items-center justify-center min-h-[300px]">
                <img
                  src={activeLightboxCert.imageUrl}
                  alt={activeLightboxCert.title}
                  style={{
                    transform: `scale(${zoomLevel})`,
                    transformOrigin: 'center center',
                    transition: 'transform 180ms ease-out',
                  }}
                  className="max-h-[64vh] w-auto rounded-lg shadow-[0_0_40px_rgba(0,0,0,0.85)] bg-white"
                />
              </div>

              <div className="px-4 sm:px-6 py-4 border-t border-[#D4AF37]/20 bg-[#080808]/95 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs sm:text-sm">
                  <p className="font-semibold text-[#F5D76E]">
                    {activeLightboxCert.organization}
                  </p>
                  <p className="text-xs text-[#A0A0A0] mt-0.5">
                    {activeLightboxCert.date
                      ? `Completed: ${activeLightboxCert.date}`
                      : 'Certificate On File'}
                    {activeLightboxCert.credentialId
                      ? ` • ID: ${activeLightboxCert.credentialId}`
                      : ''}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={activeLightboxCert.imageUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#101010] px-4 py-2 text-xs font-semibold text-[#F5D76E] hover:border-[#F5D76E] transition-colors"
                  >
                    <span>Open Original File</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  {activeLightboxCert.credentialUrl && (
                    <a
                      href={activeLightboxCert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#C59B27] to-[#F5D76E] px-4 py-2 text-xs font-bold text-[#050505]"
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>
                        {activeLightboxCert.credentialUrl.includes('coursera.org/verify/') ||
                        activeLightboxCert.credentialId
                          ? 'Verify Credential'
                          : 'Issuer Portal'}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setZoomLevel(1);
                      setLightboxIndex(
                        (prev) =>
                          (prev - 1 + publishedCerts.length) %
                          publishedCerts.length
                      );
                    }}
                    className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/35 bg-[#101010] px-3.5 py-2 text-xs font-medium text-[#F5F5F5] hover:border-[#F5D76E] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4 text-[#D4AF37]" />
                    <span>Previous</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setZoomLevel(1);
                      setLightboxIndex(
                        (prev) => (prev + 1) % publishedCerts.length
                      );
                    }}
                    className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/35 bg-[#101010] px-3.5 py-2 text-xs font-medium text-[#F5F5F5] hover:border-[#F5D76E] cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-4 w-4 text-[#D4AF37]" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
