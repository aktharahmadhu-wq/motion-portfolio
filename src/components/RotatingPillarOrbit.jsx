import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Database,
  Pause,
  Play,
  Shield,
  Zap,
} from 'lucide-react';

const PILLAR_ICONS = {
  '01': Cpu,
  '02': Shield,
  '03': Database,
  '04': Zap,
};

export default function RotatingPillarOrbit({ pillars, onSelectPillar }) {
  const [frontIndex, setFrontIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [isPaused, setIsPaused] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );
  const [mobileIndex, setMobileIndex] = useState(0);

  const stageRef = useRef(null);
  const slotRefs = useRef([]);
  const faceRefs = useRef([]);
  const angleRef = useRef(0);
  const snapTargetRef = useRef(null);
  const isPausedRef = useRef(isPaused);
  const isHoveringRef = useRef(isHovering);
  const lastFrontRef = useRef(0);
  const touchStartX = useRef(0);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    isHoveringRef.current = isHovering;
  }, [isHovering]);

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const isMobile = viewportWidth < 768;
  const count = pillars.length;
  const stepAngle = count > 0 ? 360 / count : 360;
  const radius = Math.min(295, Math.max(165, Math.round(viewportWidth * 0.23)));

  useEffect(() => {
    if (isMobile || count === 0) return;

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
        const scale = 0.8 + t * 0.28;
        const opacity = 0.44 + t * 0.56;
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
          slotEl.style.transform = `rotateY(${slotAngle}deg) translateZ(${radius}px)`;
        }
        if (faceEl) {
          faceEl.style.opacity = String(opacity);
          faceEl.style.transform = `rotateY(${-worldAngle}deg) scale(${scale})`;
          faceEl.style.filter = `brightness(${brightness})`;
          faceEl.dataset.front = depth > 0.65 ? 'true' : 'false';
        }
      }

      if (bestIdx !== lastFrontRef.current) {
        lastFrontRef.current = bestIdx;
        setFrontIndex(bestIdx);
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
        angleRef.current -= 11 * dt;
      }

      applyTransforms(angleRef.current);
      rafId = requestAnimationFrame(animate);
    };

    applyTransforms(angleRef.current);
    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [isMobile, count, stepAngle, radius]);

  const stepOrbit = (direction) => {
    if (count === 0) return;
    if (isMobile) {
      setMobileIndex((prev) => (prev + direction + count) % count);
      return;
    }
    const base =
      snapTargetRef.current !== null ? snapTargetRef.current : angleRef.current;
    const currentSlot = Math.round(-base / stepAngle);
    snapTargetRef.current = -(currentSlot + direction) * stepAngle;
  };

  const focusSlot = (index) => {
    if (count === 0) return;
    if (isMobile) {
      setMobileIndex(index);
      return;
    }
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
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.25 }}
      className="mt-12"
    >
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={() => stepOrbit(-1)}
          aria-label="Previous focus pillar"
          className="inline-flex items-center gap-1 rounded-full editorial-panel px-3.5 py-1.5 text-[11px] font-medium text-[#F5F5F5] hover:border-[#D4AF37]/60 transition-all cursor-pointer"
        >
          <ChevronLeft className="h-3.5 w-3.5 text-[#D4AF37]" />
          <span>Prev</span>
        </button>

        {!isMobile && (
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-full editorial-panel px-4 py-1.5 text-[11px] font-semibold text-[#F5D76E] border-[#D4AF37]/40 hover:border-[#F5D76E] transition-all cursor-pointer"
          >
            {isPaused ? (
              <>
                <Play className="h-3 w-3 text-emerald-400" />
                <span>Resume</span>
              </>
            ) : (
              <>
                <Pause className="h-3 w-3 text-[#D4AF37]" />
                <span>{isHovering ? 'Paused' : 'Pause'}</span>
              </>
            )}
          </button>
        )}

        <button
          type="button"
          onClick={() => stepOrbit(1)}
          aria-label="Next focus pillar"
          className="inline-flex items-center gap-1 rounded-full editorial-panel px-3.5 py-1.5 text-[11px] font-medium text-[#F5F5F5] hover:border-[#D4AF37]/60 transition-all cursor-pointer"
        >
          <span>Next</span>
          <ChevronRight className="h-3.5 w-3.5 text-[#D4AF37]" />
        </button>
      </div>

      {/* Desktop & Tablet 3D Circular Orbit */}
      {!isMobile ? (
        <div className="relative mt-2 h-[250px] sm:h-[265px] w-full flex items-center justify-center perspective-1400 select-none overflow-hidden">
          {/* Glowing Gold Orbital Ring & Core */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
            style={{ zIndex: 50 }}
          >
            <div
              className="h-24 w-24 rounded-full blur-2xl opacity-55"
              style={{
                background:
                  'radial-gradient(circle, rgba(245,215,110,0.6) 0%, rgba(212,175,55,0.28) 50%, transparent 80%)',
              }}
            />
            <div className="absolute h-10 w-10 rounded-full bg-gradient-to-br from-[#FFF0B3] via-[#D4AF37] to-[#6E5314] shadow-[0_0_40px_rgba(212,175,55,0.75)] opacity-85" />

            <div
              className="absolute rounded-full border-2 border-[#D4AF37]/45 shadow-[0_0_32px_rgba(212,175,55,0.25),inset_0_0_32px_rgba(212,175,55,0.16)]"
              style={{
                width: `${radius * 2 + 56}px`,
                height: `${radius * 2 + 56}px`,
                transform: 'rotateX(78deg)',
              }}
            />
            <div
              className="absolute rounded-full border border-dashed border-[#E6C76A]/25"
              style={{
                width: `${radius * 2 + 110}px`,
                height: `${radius * 2 + 110}px`,
                transform: 'rotateX(78deg)',
              }}
            />
          </div>

          {/* Rotating 3D Stage */}
          <div
            ref={stageRef}
            className="relative h-full w-full flex items-center justify-center preserve-3d"
          >
            {pillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[pillar.code] || Cpu;
              return (
                <div
                  key={pillar.code}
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
                    onClick={() => onSelectPillar?.(pillar.targetId)}
                    className="w-[248px] sm:w-[270px] text-left rounded-2xl p-5 cursor-pointer backdrop-blur-xl bg-[#0B0B0B]/92 border border-[#D4AF37]/35 data-[front=true]:border-[#F5D76E]/80 data-[front=true]:shadow-[0_0_38px_rgba(212,175,55,0.28)] shadow-[0_14px_30px_rgba(0,0,0,0.75)] transition-shadow duration-300"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/12 text-[#F5D76E]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#D4AF37]">
                        {pillar.code}
                      </span>
                    </div>

                    <h3 className="mt-3.5 font-display text-base font-bold text-[#F5F5F5]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#A0A0A0] leading-relaxed">
                      {pillar.subtitle}
                    </p>

                    <div className="mt-3 pt-2.5 border-t border-[#D4AF37]/15 flex items-center justify-between text-[11px] text-[#E6C76A]">
                      <span>Explore Section</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Mobile Swipeable 3D Carousel */
        <div
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            if (Math.abs(dx) > 40) stepOrbit(dx < 0 ? 1 : -1);
          }}
          style={{ touchAction: 'pan-y' }}
          className="mt-5 relative h-[215px] flex items-center justify-center perspective-1400 overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-40 w-40 rounded-full bg-[#D4AF37]/15 blur-3xl"
          />
          {pillars.map((pillar, index) => {
            const Icon = PILLAR_ICONS[pillar.code] || Cpu;
            let offset = index - mobileIndex;
            if (offset > count / 2) offset -= count;
            if (offset < -count / 2) offset += count;
            const isActive = offset === 0;
            if (Math.abs(offset) > 1) return null;

            return (
              <motion.button
                type="button"
                key={pillar.code}
                animate={{
                  x: offset * Math.min(195, Math.round(viewportWidth * 0.54)),
                  scale: isActive ? 1 : 0.82,
                  rotateY: offset * -22,
                  opacity: isActive ? 1 : 0.45,
                  zIndex: isActive ? 30 : 10,
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                onClick={() =>
                  isActive
                    ? onSelectPillar?.(pillar.targetId)
                    : setMobileIndex(index)
                }
                className="absolute w-[min(265px,80vw)] text-left luxury-glass-strong rounded-2xl p-5 border-[#D4AF37]/50 cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/12 text-[#F5D76E]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs text-[#D4AF37]">
                    {pillar.code}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-[#F5F5F5]">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-xs text-[#A0A0A0]">
                  {pillar.subtitle}
                </p>
              </motion.button>
            );
          })}
        </div>
      )}

      {/* Indicator Dots */}
      <div className="mt-2 flex items-center justify-center gap-2">
        {pillars.map((pillar, idx) => {
          const active = isMobile ? idx === mobileIndex : idx === frontIndex;
          return (
            <button
              key={pillar.code}
              type="button"
              aria-label={`Focus ${pillar.title}`}
              onClick={() => focusSlot(idx)}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                active
                  ? 'w-6 bg-gradient-to-r from-[#D4AF37] to-[#F5D76E]'
                  : 'w-2 bg-white/20 hover:bg-[#D4AF37]/60'
              }`}
            />
          );
        })}
      </div>
    </motion.div>
  );
}
