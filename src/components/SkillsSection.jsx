import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  CircuitBoard,
  Layers,
  Wrench,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const ICON_MAP = {
  electronics: Cpu,
  vlsi: Layers,
  embedded: CircuitBoard,
  programming: Database,
  ai_ds: BrainCircuit,
  tools: Wrench,
};

const FILTER_GROUPS = [
  { id: 'all', label: 'All Domains' },
  {
    id: 'hardware',
    label: 'Electronics, VLSI & Embedded',
    ids: ['electronics', 'vlsi', 'embedded'],
  },
  {
    id: 'software',
    label: 'Programming, AI & Data Science',
    ids: ['programming', 'ai_ds'],
  },
  { id: 'tools', label: 'Development Tools', ids: ['tools'] },
];

export default function SkillsSection({ onSelectProjectByTitle }) {
  const [filter, setFilter] = useState('all');
  const [activeId, setActiveId] = useState(SKILL_CATEGORIES[0].id);

  const visibleCategories = SKILL_CATEGORIES.filter((cat) => {
    if (filter === 'all') return true;
    const group = FILTER_GROUPS.find((g) => g.id === filter);
    return group?.ids?.includes(cat.id);
  });

  const activeCategory =
    visibleCategories.find((c) => c.id === activeId) ||
    visibleCategories[0] ||
    SKILL_CATEGORIES[0];

  const ActiveIcon = ICON_MAP[activeCategory.id] || Code2;

  return (
    <section
      id="skills"
      className="relative z-10 py-24 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-[#D4AF37]/10"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          number="05"
          eyebrow="Technical Skills Dashboard"
          title="Engineering"
          accent="Capabilities"
          subtitle="Interactive engineering stack dashboard connecting verified hardware, digital design, programming, AI, and analytics tools to applied projects."
        />

        {/* Domain Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter technical skill categories"
          className="flex flex-wrap gap-2 mb-8"
        >
          {FILTER_GROUPS.map((group) => {
            const active = filter === group.id;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(group.id)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#C59B27] via-[#F5D76E] to-[#D4AF37] text-[#050505] font-bold shadow-[0_0_18px_rgba(212,175,55,0.28)]'
                    : 'editorial-panel text-[#A0A0A0] hover:text-white hover:border-[#D4AF37]/50'
                }`}
              >
                {group.label}
              </button>
            );
          })}
        </div>

        {/* Interactive Architectural Grid (No Fake Proficiency Percentages) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 border border-[#D4AF37]/20 rounded-3xl overflow-hidden bg-[#080808]/92 backdrop-blur-md divide-y sm:divide-y-0 sm:gap-px sm:bg-[#D4AF37]/15">
          {visibleCategories.map((category, idx) => {
            const Icon = ICON_MAP[category.id] || Code2;
            const isSelected = activeCategory.id === category.id;

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                onClick={() => setActiveId(category.id)}
                className={`group relative p-7 transition-colors flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-[#12100B]'
                    : 'bg-[#080808]/95 hover:bg-[#0F0E0B]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-colors ${
                        isSelected
                          ? 'border-[#F5D76E] bg-[#D4AF37]/20 text-[#F5D76E]'
                          : 'border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#F5D76E] group-hover:border-[#F5D76E]/70'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#D4AF37]">
                      {category.focusTag}
                    </span>
                  </div>

                  <h3
                    className={`mt-5 font-display text-xl font-bold transition-colors ${
                      isSelected ? 'text-[#F5D76E]' : 'text-[#F5F5F5]'
                    }`}
                  >
                    {category.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#A0A0A0] leading-relaxed">
                    {category.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/20 bg-[#101010] px-3 py-1.5 text-xs font-medium text-[#F5F5F5] group-hover:border-[#D4AF37]/45 transition-colors"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Telemetry Strip */}
                <div className="mt-6 pt-4 border-t border-[#D4AF37]/15">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#A0A0A0] mb-2">
                    <span>{isSelected ? 'INSPECTING MODULE' : 'SELECT TO INSPECT'}</span>
                    <span className="text-[#F5D76E]">
                      {String(category.items.length).padStart(2, '0')} ITEMS
                    </span>
                  </div>
                  <div className="relative h-[2px] w-full bg-white/[0.08] overflow-hidden">
                    <motion.div
                      aria-hidden="true"
                      animate={{ x: ['-100%', '220%'] }}
                      transition={{
                        duration: 3.8,
                        repeat: Infinity,
                        ease: 'linear',
                        delay: idx * 0.4,
                      }}
                      className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#F5D76E] to-transparent"
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Active Skill Domain Inspector Bar */}
        {activeCategory && (
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-6 rounded-2xl border border-[#D4AF37]/30 bg-[#090909]/92 backdrop-blur-md p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/15 text-[#F5D76E]">
                <ActiveIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#D4AF37]">
                  Active Domain Connection
                </p>
                <h4 className="font-display text-base sm:text-lg font-bold text-[#F5F5F5]">
                  {activeCategory.title}
                </h4>
                <p className="text-xs text-[#A0A0A0] mt-0.5">
                  {activeCategory.description}
                </p>
              </div>
            </div>

            {activeCategory.relatedProjects?.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#A0A0A0] mr-1">
                  Applied In:
                </span>
                {activeCategory.relatedProjects.map((title) => (
                  <button
                    key={title}
                    type="button"
                    onClick={() => onSelectProjectByTitle?.(title)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/35 bg-[#101010] px-3 py-1.5 text-xs font-medium text-[#F5D76E] hover:border-[#F5D76E] hover:bg-[#D4AF37]/15 transition-colors cursor-pointer"
                  >
                    <span>{title}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
}
