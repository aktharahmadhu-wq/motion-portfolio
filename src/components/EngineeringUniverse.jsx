import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Cpu, Sparkles } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { UNIVERSE_DOMAINS } from '../data/portfolioData';

export default function EngineeringUniverse({ onSelectProjectByTitle }) {
  const [activeId, setActiveId] = useState(UNIVERSE_DOMAINS[0].id);
  const activeDomain =
    UNIVERSE_DOMAINS.find((d) => d.id === activeId) || UNIVERSE_DOMAINS[0];

  // SVG coordinate helper (center 220, 220; radius 124 keeps labels well inside 320px+ screens)
  const cx = 220;
  const cy = 220;
  const radius = 124;

  const nodeCoords = UNIVERSE_DOMAINS.map((domain) => {
    const rad = (domain.angle * Math.PI) / 180;
    return {
      ...domain,
      x: cx + radius * Math.cos(rad),
      y: cy + radius * Math.sin(rad),
    };
  });

  return (
    <section
      id="universe"
      className="relative z-10 py-24 sm:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          number="02"
          eyebrow="Engineering Universe"
          title="Interconnected"
          accent="Disciplines"
          subtitle="Hover or select any engineering node to inspect how hardware foundations, data pipelines, and artificial intelligence connect across my work."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-center editorial-panel rounded-3xl p-6 sm:p-10">
          {/* Left: Interactive Gold Signal Constellation */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="relative w-full max-w-[440px] aspect-square">
              <svg
                viewBox="0 0 440 440"
                className="h-full w-full"
                role="img"
                aria-label="Interactive Engineering Universe constellation"
              >
                {/* Concentric Calibration Rings */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={radius}
                  fill="none"
                  stroke="rgba(212,175,55,0.22)"
                  strokeWidth="1"
                  strokeDasharray="4 8"
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r={88}
                  fill="none"
                  stroke="rgba(212,175,55,0.14)"
                  strokeWidth="1"
                />

                {/* Inter-node perimeter polygon */}
                <polygon
                  points={nodeCoords.map((n) => `${n.x},${n.y}`).join(' ')}
                  fill="rgba(212,175,55,0.03)"
                  stroke="rgba(212,175,55,0.16)"
                  strokeWidth="1"
                />

                {/* Radial Signal Traces from Center to Each Node */}
                {nodeCoords.map((node) => {
                  const isActive = node.id === activeId;
                  return (
                    <line
                      key={`line-${node.id}`}
                      x1={cx}
                      y1={cy}
                      x2={node.x}
                      y2={node.y}
                      stroke={
                        isActive ? '#F5D76E' : 'rgba(212, 175, 55, 0.24)'
                      }
                      strokeWidth={isActive ? 2.2 : 1}
                      strokeDasharray={isActive ? undefined : '4 5'}
                    />
                  );
                })}

                {/* Center Core */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={38}
                  fill="#0A0A0A"
                  stroke="#D4AF37"
                  strokeWidth="1.5"
                />
                <text
                  x={cx}
                  y={cy - 4}
                  textAnchor="middle"
                  fill="#F5D76E"
                  fontSize="11"
                  fontWeight="700"
                  letterSpacing="1.6"
                >
                  ECE × AI
                </text>
                <text
                  x={cx}
                  y={cy + 13}
                  textAnchor="middle"
                  fill="#A0A0A0"
                  fontSize="9"
                  letterSpacing="1.2"
                >
                  SYSTEMS
                </text>
              </svg>

              {/* Interactive Accessible HTML Node Buttons Overlaid at Exact Coordinates */}
              {nodeCoords.map((node) => {
                const isActive = node.id === activeId;
                const leftPct = (node.x / 440) * 100;
                const topPct = (node.y / 440) * 100;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onMouseEnter={() => setActiveId(node.id)}
                    onClick={() => setActiveId(node.id)}
                    style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                    className={`-translate-x-1/2 -translate-y-1/2 absolute rounded-full px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[10px] sm:text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-gradient-to-r from-[#C59B27] via-[#F5D76E] to-[#D4AF37] text-[#050505] shadow-[0_0_24px_rgba(212,175,55,0.55)] scale-105 z-20'
                        : 'bg-[#0C0C0C]/95 border border-[#D4AF37]/40 text-[#F5F5F5] hover:border-[#F5D76E] z-10'
                    }`}
                  >
                    <span className="font-mono mr-1.5 opacity-75">
                      {node.code}
                    </span>
                    <span>{node.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Domain Inspector Panel */}
          <div className="lg:col-span-6">
            {/* Quick Selector Tabs for Mobile / Keyboard */}
            <div className="flex flex-wrap gap-2 mb-6">
              {UNIVERSE_DOMAINS.map((domain) => {
                const active = domain.id === activeId;
                return (
                  <button
                    key={domain.id}
                    type="button"
                    onClick={() => setActiveId(domain.id)}
                    className={`rounded-full px-3 py-1.5 text-[11px] font-medium transition-all cursor-pointer ${
                      active
                        ? 'border border-[#F5D76E] bg-[#D4AF37]/15 text-[#F5D76E]'
                        : 'border border-[#D4AF37]/20 bg-[#101010] text-[#A0A0A0] hover:text-white'
                    }`}
                  >
                    {domain.code} {domain.shortLabel}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeDomain.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="rounded-2xl border border-[#D4AF37]/30 bg-[#080808] p-6 sm:p-8"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4AF37]">
                    <Cpu className="h-4 w-4" />
                    Node {activeDomain.code}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#E6C76A]">
                    <Sparkles className="h-3 w-3 text-[#D4AF37]" />
                    Active Track
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#F5F5F5]">
                  {activeDomain.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#A0A0A0] leading-relaxed">
                  {activeDomain.summary}
                </p>

                {/* Verified Skills in This Domain */}
                <div className="mt-6">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[#E6C76A] mb-2.5">
                    Connected Skills &amp; Interests
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeDomain.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-[#D4AF37]/25 bg-[#101010] px-3 py-1.5 text-xs font-medium text-[#F5F5F5]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Connected Projects */}
                <div className="mt-6 pt-5 border-t border-[#D4AF37]/20">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[#E6C76A] mb-2.5">
                    Related Builds
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {activeDomain.relatedProjects.map((projTitle) => (
                      <button
                        key={projTitle}
                        type="button"
                        onClick={() => onSelectProjectByTitle(projTitle)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-[#101010] px-3.5 py-1.5 text-xs font-medium text-[#F5D76E] hover:bg-[#D4AF37] hover:text-[#050505] transition-colors cursor-pointer"
                      >
                        <span>{projTitle}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
