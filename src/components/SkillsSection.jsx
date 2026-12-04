import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  CircuitBoard,
  Wrench,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const ICON_MAP = {
  programming: Code2,
  datascience: Database,
  aiml: BrainCircuit,
  electronics: Cpu,
  embedded: CircuitBoard,
  tools: Wrench,
};

const FILTER_GROUPS = [
  { id: 'all', label: 'All Domains' },
  { id: 'software', label: 'Programming, Data & AI', ids: ['programming', 'datascience', 'aiml'] },
  { id: 'hardware', label: 'Electronics & Embedded', ids: ['electronics', 'embedded'] },
  { id: 'tools', label: 'Tools & Technologies', ids: ['tools'] },
];

export default function SkillsSection() {
  const [filter, setFilter] = useState('all');

  const visibleCategories = SKILL_CATEGORIES.filter((cat) => {
    if (filter === 'all') return true;
    const group = FILTER_GROUPS.find((g) => g.id === filter);
    return group?.ids?.includes(cat.id);
  });

  return (
    <section
      id="skills"
      className="relative z-10 py-24 sm:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          number="05"
          eyebrow="Technical Skills"
          title="Engineering"
          accent="Capabilities"
          subtitle="Structured technical toolkit spanning software languages, data science, AI, electronics, embedded systems, and modern tools."
        />

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          {FILTER_GROUPS.map((group) => {
            const active = filter === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setFilter(group.id)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#C59B27] via-[#F5D76E] to-[#D4AF37] text-[#050505] font-bold'
                    : 'editorial-panel text-[#A0A0A0] hover:text-white hover:border-[#D4AF37]/50'
                }`}
              >
                {group.label}
              </button>
            );
          })}
        </div>

        {/* Architectural Hairline Grid (Breaking Card Monotony) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 border border-[#D4AF37]/20 rounded-3xl overflow-hidden bg-[#080808]/90 backdrop-blur-md divide-y sm:divide-y-0 sm:gap-px sm:bg-[#D4AF37]/15">
          {visibleCategories.map((category, idx) => {
            const Icon = ICON_MAP[category.id] || Code2;
            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group relative bg-[#080808]/95 p-7 hover:bg-[#0F0E0B] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#F5D76E] group-hover:border-[#F5D76E]/70 transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#D4AF37]">
                      {category.focusTag}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-[#F5F5F5]">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#A0A0A0] leading-relaxed">
                    {category.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/20 bg-[#101010] px-3 py-1.5 text-xs font-medium text-[#F5F5F5] group-hover:border-[#D4AF37]/40 transition-colors"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Subtle Animated Gold Signal Trace (No Fake Proficiency Percentages) */}
                <div className="mt-6 pt-4 border-t border-[#D4AF37]/15">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#A0A0A0] mb-2">
                    <span>STACK MODULES</span>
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
      </div>
    </section>
  );
}
