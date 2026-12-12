import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus } from 'lucide-react';
import SectionHeader from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const TIMELINE_FILTERS = [
  'All Milestones',
  'Education',
  'Internship',
  'Leadership',
  'Hackathons',
  'Learning',
];

export default function ExperienceSection({ items, isAdmin, onOpenManager }) {
  const sectionRef = useRef(null);
  const [filter, setFilter] = useState('All Milestones');
  const [activeId, setActiveId] = useState(items[0]?.id || null);

  const visibleItems = useMemo(() => {
    if (filter === 'All Milestones') return items;
    return items.filter(
      (item) => (item.categoryTag || '').toLowerCase() === filter.toLowerCase()
    );
  }, [items, filter]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.timeline-beam',
        { scaleY: 0, transformOrigin: 'top center' },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline-container',
            start: 'top 78%',
            end: 'bottom 70%',
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [visibleItems.length]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative z-10 py-24 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-[#D4AF37]/10"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          number="04"
          eyebrow="Personal Journey"
          title="Education, Leadership &"
          accent="Milestones"
          subtitle="Interactive timeline across B.Tech ECE (Data Science) studies, Data Science internship, IEEE EDS leadership, hackathons, and learning milestones."
          rightSlot={
            isAdmin ? (
              <button
                type="button"
                onClick={() => onOpenManager('experience')}
                className="inline-flex items-center gap-2 rounded-full editorial-panel px-4 py-2.5 text-xs font-semibold text-[#E6C76A] hover:border-[#D4AF37]/60 hover:text-white transition-all cursor-pointer"
              >
                <Plus className="h-4 w-4 text-[#D4AF37]" />
                <span>Manage Timeline</span>
              </button>
            ) : null
          }
        />

        {/* Interactive Milestone Filters */}
        <div
          role="tablist"
          aria-label="Filter timeline milestones"
          className="flex flex-wrap gap-2 mt-2 mb-8"
        >
          {TIMELINE_FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#C59B27] via-[#F5D76E] to-[#D4AF37] text-[#050505] font-bold'
                    : 'editorial-panel text-[#A0A0A0] hover:text-white hover:border-[#D4AF37]/50'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Vertical Black & Gold Timeline */}
        <div className="timeline-container relative mt-8 pl-8 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute left-3 sm:left-5 top-2 bottom-2 w-px bg-[#D4AF37]/20"
          />
          <div
            aria-hidden="true"
            className="timeline-beam absolute left-3 sm:left-5 top-2 bottom-2 w-[2px] -translate-x-[0.5px] bg-gradient-to-b from-[#F5D76E] via-[#D4AF37] to-[#8C6D1F]"
          />

          <div className="space-y-6">
            {visibleItems.map((item, idx) => {
              const selected = activeId === item.id;
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  onClick={() => setActiveId(item.id)}
                  className="relative cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[25px] sm:-left-[34px] top-6 flex h-4 w-4 items-center justify-center rounded-full bg-[#050505] border-2 transition-colors ${
                      selected ? 'border-[#F5D76E] scale-110' : 'border-[#D4AF37]'
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F5D76E]" />
                  </span>

                  <div
                    className={`editorial-panel rounded-2xl p-6 sm:p-7 transition-all ${
                      selected
                        ? 'border-[#F5D76E]/60 bg-[#100E09]/95 shadow-[0_14px_40px_rgba(0,0,0,0.65)]'
                        : 'hover:border-[#D4AF37]/55'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#F5D76E]">
                        {item.period}
                      </span>
                      <span className="text-xs font-medium text-[#E6C76A]">
                        {item.subtitle}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold text-[#F5F5F5]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-[#A0A0A0] leading-relaxed">
                      {item.description}
                    </p>

                    {item.tags?.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-[#D4AF37]/20 bg-[#101010] px-2.5 py-1 text-[11px] font-medium text-[#E6C76A]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
