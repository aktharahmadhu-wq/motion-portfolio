import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { EDUCATION_DATA } from '../data/portfolioData';

export default function EducationSection() {
  return (
    <section
      id="education"
      className="relative z-10 py-24 sm:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          number="03"
          eyebrow="Education"
          title="Academic"
          accent="Foundation"
          subtitle="Undergraduate engineering education bridging electronics & communication with data science."
        />

        {/* Architectural Split Hairline Spread */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-12 rounded-3xl border border-[#D4AF37]/25 bg-[#080808]/90 backdrop-blur-md overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-[#D4AF37]/20"
        >
          <div className="lg:col-span-8 p-7 sm:p-10">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#F5D76E]">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#D4AF37]">
                  Undergraduate Degree
                </p>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#F5F5F5]">
                  {EDUCATION_DATA.degree}
                </h3>
                <p className="mt-1.5 text-base font-medium text-[#F5D76E]">
                  {EDUCATION_DATA.specialization}
                </p>
                <p className="mt-1 text-sm text-[#A0A0A0]">
                  {EDUCATION_DATA.institution}
                </p>
              </div>
            </div>

            <p className="mt-6 text-sm sm:text-base text-[#A0A0A0] leading-relaxed">
              {EDUCATION_DATA.summary}
            </p>

            <div className="mt-6 pt-6 border-t border-[#D4AF37]/15">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#E6C76A] mb-3">
                Core Technical &amp; Career Interests
              </p>
              <div className="flex flex-wrap gap-2">
                {EDUCATION_DATA.careerInterests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-[#D4AF37]/25 bg-[#101010] px-3.5 py-1.5 text-xs font-medium text-[#F5F5F5]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Editorial Metrics Column */}
          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 divide-x lg:divide-x-0 lg:divide-y divide-[#D4AF37]/20 bg-[#0A0A0A]/90">
            <div className="p-7 sm:p-8 flex flex-col justify-center">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#A0A0A0]">
                Cumulative GPA
              </span>
              <p className="mt-2 font-display text-4xl sm:text-5xl font-bold animate-gradient-text">
                {EDUCATION_DATA.cgpa}
              </p>
              <p className="mt-1.5 text-xs text-[#E6C76A]">
                Verified Academic Standing
              </p>
            </div>

            <div className="p-7 sm:p-8 flex flex-col justify-center">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#A0A0A0]">
                Expected Graduation
              </span>
              <p className="mt-2 font-display text-4xl sm:text-5xl font-bold text-[#F5F5F5]">
                {EDUCATION_DATA.expectedGraduation}
              </p>
              <p className="mt-1.5 text-xs text-[#A0A0A0]">
                SRMIST Tiruchirappalli
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
