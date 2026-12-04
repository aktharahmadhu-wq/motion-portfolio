import { motion } from 'framer-motion';
import { Award, Sparkles, Trophy } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { ACHIEVEMENTS_LIST } from '../data/portfolioData';

export default function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="relative z-10 py-24 sm:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          number="09"
          eyebrow="Achievements"
          title="Verified"
          accent="Recognition"
          subtitle="Documented academic excellence, IEEE leadership, industry certifications, and national event participation."
        />

        {/* Architectural Hairline Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 border border-[#D4AF37]/20 rounded-3xl overflow-hidden bg-[#080808]/90 backdrop-blur-md divide-y sm:divide-y-0 sm:gap-px sm:bg-[#D4AF37]/15">
          {ACHIEVEMENTS_LIST.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group bg-[#080808]/95 p-7 hover:bg-[#0F0E0B] transition-colors"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#F5D76E]">
                  {idx === 0 ? (
                    <Trophy className="h-5 w-5" />
                  ) : idx === 1 ? (
                    <Award className="h-5 w-5" />
                  ) : (
                    <Sparkles className="h-5 w-5" />
                  )}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#D4AF37]">
                  {item.category}
                </span>
              </div>

              <h3 className="mt-5 font-display text-lg font-bold text-[#F5F5F5] group-hover:text-[#F5D76E] transition-colors">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm text-[#A0A0A0] leading-relaxed">
                {item.detail}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
