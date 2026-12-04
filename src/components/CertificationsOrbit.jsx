import { memo, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  Pause,
  Play,
  Plus,
  RotateCcw,
  ShieldCheck,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { CERTIFICATE_CATEGORIES } from '../data/portfolioData';

/**
 * Isolated 3D Orbit Stage:
 * Updates DOM transforms directly via refs inside requestAnimationFrame so the
 * 24-card certificate archive grid below never re-renders at 60fps.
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
    <div className="relative mt-6 h-[470px] lg:h-[520px] w-full flex items-center justify-center perspective-1400 select-none overflow-hidden">
      {/* Gold Orbital Ring & Warm Gold Core */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={{ zIndex: 50 }}
      >
        <div
          className="h-40 w-40 rounded-full blur-2xl opacity-60"
          style={{
            background:
              'radial-gradient(circle, rgba(245,215,110,0.6) 0%, rgba(212,175,55,0.3) 45%, transparent 80%)',
          }}
        />
        <div className="absolute h-14 w-14 rounded-full bg-gradient-to-br from-[#FFF0B3] via-[#D4AF37] to-[#6E5314] shadow-[0_0_55px_rgba(212,175,55,0.8)] opacity-85" />

        <div
          className="absolute rounded-full border-2 border-[#D4AF37]/50 shadow-[0_0_40px_rgba(212,175,55,0.3),inset_0_0_40px_rgba(212,175,55,0.18)]"
          style={{
            width: `${baseRadius * 2 + 70}px`,
            height: `${baseRadius * 2 + 70}px`,
            transform: 'rotateX(77deg)',
          }}
        />
        <div
          className="absolute rounded-full border border-dashed border-[#E6C76A]/28"
          style={{
            width: `${baseRadius * 2 + 130}px`,
            height: `${baseRadius * 2 + 130}px`,
            transform: 'rotateX(77deg)',
          }}
        />
      </div>

      {/* 3D Orbit Stage */}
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
              className="w-[258px] sm:w-[276px] text-left rounded-2xl p-3.5 cursor-pointer backdrop-blur-xl bg-[#0B0B0B]/92 border border-[#D4AF37]/40 data-[front=true]:border-[#F5D76E]/80 data-[front=true]:shadow-[0_0_42px_rgba(212,175,55,0.3)] shadow-[0_14px_32px_rgba(0,0,0,0.75)] transition-shadow duration-300"
            >
              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#D4AF37]/25 bg-white flex items-center justify-center">
                <img
                  src={cert.imageUrl}
                  alt={cert.title}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
                <span className="absolute top-2 right-2 rounded-full bg-black/80 border border-[#D4AF37]/40 px-2 py-0.5 text-[10px] font-mono text-[#F5D76E]">
                  #{String(cert.pageNumber || index + 1).padStart(2, '0')}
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
                    {cert.date}
                  </span>
                  <span className="text-[#F5D76E] font-medium">Zoom →</span>
                </div>
              </div>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const CertificateArchiveGrid = memo(function CertificateArchiveGrid({
  certificates,
  onSelectCert,
}) {
  return (
    <div className="mt-16">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F5F5F5]">
            Complete Certificate Archive{' '}
            <span className="text-[#F5D76E]">({certificates.length})</span>
          </h3>
          <p className="text-xs sm:text-sm text-[#A0A0A0] mt-1">
            Every original certificate represented once. Click any card to open
            the full-resolution zoomable viewer.
          </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {certificates.map((cert, idx) => (
          <motion.article
            key={cert.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.4, delay: Math.min(idx * 0.025, 0.2) }}
            whileHover={{ y: -4 }}
            className="group luxury-glass-strong rounded-2xl p-3.5 hover:border-[#F5D76E]/70 transition-all flex flex-col justify-between"
          >
            <button
              type="button"
              onClick={() => onSelectCert(cert)}
              className="w-full text-left cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#D4AF37]/25 bg-white flex items-center justify-center">
                <img
                  src={cert.imageUrl}
                  alt={cert.title}
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 rounded-full bg-[#050505]/90 border border-[#D4AF37]/60 px-3 py-1.5 text-[11px] font-semibold text-[#F5D76E]">
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>Inspect Full Size</span>
                  </span>
                </div>
                {cert.pageNumber && (
                  <span className="absolute top-2 left-2 rounded-full bg-[#050505]/85 border border-[#D4AF37]/35 px-2 py-0.5 text-[10px] font-mono text-[#F5D76E]">
                    #{String(cert.pageNumber).padStart(2, '0')}
                  </span>
                )}
              </div>

              <div className="mt-3 px-0.5">
                <span className="inline-block text-[10px] uppercase tracking-wider text-[#D4AF37] font-semibold">
                  {cert.category}
                </span>
                <h4 className="mt-1 font-display text-sm font-bold text-[#F5F5F5] group-hover:text-[#F5D76E] transition-colors line-clamp-2 leading-snug">
                  {cert.title}
                </h4>
                <p className="mt-1 text-xs text-[#A0A0A0] truncate">
                  {cert.organization}
                </p>
              </div>
            </button>

            <div className="mt-3 pt-2.5 border-t border-[#D4AF37]/15 flex items-center justify-between text-[11px] text-[#A0A0A0]">
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3 w-3 text-[#D4AF37]" />
                {cert.date}
              </span>
              <span className="inline-flex items-center gap-1 text-[#E6C76A]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF37]" />
                Verified
              </span>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
});

export default function CertificationsOrbit({
  certificates,
  isAdmin,
  onOpenManager,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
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

  const filteredCerts = certificates.filter((c) =>
    selectedCategory === 'All' ? true : c.category === selectedCategory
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
  }, [selectedCategory]);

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
        setLightboxIndex((prev) => (prev + 1) % certificates.length);
      } else if (e.key === 'ArrowLeft') {
        setZoomLevel(1);
        setLightboxIndex(
          (prev) => (prev - 1 + certificates.length) % certificates.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, certificates.length]);

  const openLightboxForCert = (cert) => {
    const idx = certificates.findIndex((c) => c.id === cert.id);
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
    lightboxIndex !== null ? certificates[lightboxIndex] : null;

  return (
    <section
      id="certifications"
      className="relative z-10 py-24 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          number="07"
          eyebrow="3D Certificate Constellation"
          title="3D Orbit &"
          accent="Verified Credentials"
          subtitle={`All ${certificates.length} original certificates presented in a 3D orbital constellation and categorized archive with full-resolution inspection.`}
          rightSlot={
            isAdmin ? (
              <button
                type="button"
                onClick={() => onOpenManager('certificates')}
                className="inline-flex items-center gap-2 rounded-full editorial-panel px-4 py-2.5 text-xs font-semibold text-[#E6C76A] hover:border-[#D4AF37]/60 hover:text-white transition-all cursor-pointer"
              >
                <Plus className="h-4 w-4 text-[#D4AF37]" />
                <span>Manage Certificates</span>
              </button>
            ) : null
          }
        />

        {/* Category Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          {CERTIFICATE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            const totalInCat =
              category === 'All'
                ? certificates.length
                : certificates.filter((c) => c.category === category).length;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#C59B27] via-[#F5D76E] to-[#D4AF37] text-[#050505] font-bold'
                    : 'editorial-panel text-[#A0A0A0] hover:text-white hover:border-[#D4AF37]/50'
                }`}
              >
                {category} ({totalInCat})
              </button>
            );
          })}
        </div>

        {/* 3D Orbit Controls */}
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

        {/* Desktop & Tablet 3D Orbit vs Mobile Swipe Carousel */}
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
            className="mt-8 relative h-[360px] flex items-center justify-center perspective-1400 overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-56 w-56 rounded-full bg-[#D4AF37]/15 blur-3xl"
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
                  <p className="mt-1 text-[10px] text-[#A0A0A0]">{cert.date}</p>
                </motion.button>
              );
            })}
          </div>
        )}

        {/* Orbit Dots */}
        {count > 0 && (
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
        )}

        {/* Complete 24-Certificate Archive */}
        <CertificateArchiveGrid
          certificates={filteredCerts}
          onSelectCert={openLightboxForCert}
        />
      </div>

      {/* Full-Size Zoomable Lightbox Modal */}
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
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 backdrop-blur-md p-3 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl max-h-[92vh] flex flex-col luxury-glass-strong rounded-3xl overflow-hidden border-[#D4AF37]/50"
            >
              <div className="px-4 sm:px-6 py-3.5 border-b border-[#D4AF37]/20 flex flex-wrap items-center justify-between gap-3 bg-[#080808]/95">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-[#E6C76A]">
                    <Award className="h-4 w-4 text-[#D4AF37] shrink-0" />
                    <span className="font-mono">
                      Certificate {lightboxIndex + 1} of {certificates.length}
                    </span>
                    <span className="text-[#D4AF37]/40">•</span>
                    <span className="truncate">{activeLightboxCert.category}</span>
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
                      setZoomLevel((z) => Math.max(1, Number((z - 0.25).toFixed(2))))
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
                      setZoomLevel((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))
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
                    aria-label="Close lightbox"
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
                  className="max-h-[62vh] w-auto rounded-lg shadow-[0_0_40px_rgba(0,0,0,0.85)] bg-white"
                />
              </div>

              <div className="px-4 sm:px-6 py-4 border-t border-[#D4AF37]/20 bg-[#080808]/95 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs sm:text-sm">
                  <p className="font-semibold text-[#F5D76E]">
                    {activeLightboxCert.organization}
                  </p>
                  <p className="text-xs text-[#A0A0A0] mt-0.5">
                    Completed: {activeLightboxCert.date}
                    {activeLightboxCert.credentialId
                      ? ` • ID: ${activeLightboxCert.credentialId}`
                      : ''}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {activeLightboxCert.credentialUrl && (
                    <a
                      href={activeLightboxCert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#C59B27] to-[#F5D76E] px-4 py-2 text-xs font-bold text-[#050505]"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setZoomLevel(1);
                      setLightboxIndex(
                        (prev) =>
                          (prev - 1 + certificates.length) % certificates.length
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
                        (prev) => (prev + 1) % certificates.length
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
