import { motion } from 'framer-motion';
import { ArrowRight, Award, CheckCircle2, Cpu, Download } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { IDENTITY_BADGES, RESUME_FILE } from '../data/portfolioData';

export default function AboutSection({
  profile,
  certCount = 24,
  onOpenResume,
}) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="about"
      className="relative z-10 py-24 sm:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          number="01"
          eyebrow="About Me"
          title="Engineering"
          accent="Leadership & Craft"
          subtitle="Bridging Electronics & Communication Engineering, Data Science, AI, and IEEE student leadership."
        />

        <div className="grid lg:grid-cols-12 gap-10 items-center luxury-glass-strong rounded-3xl p-6 sm:p-10 lg:p-12 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-[#D4AF37]/12 blur-3xl"
          />

          {/* Left: Gold-Framed Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/4.6] rounded-2xl overflow-hidden border border-[#D4AF37]/30 bg-[#0A0A0A] shadow-[0_0_50px_rgba(212,175,55,0.14)]">
              <img
                src="/images/profile-about.jpg"
                alt={profile.name}
                loading="lazy"
                className="h-full w-full object-cover object-[50%_18%]"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 50% 42%, rgba(212,175,55,0.03) 34%, rgba(16,16,16,0.45) 75%, rgba(5,5,5,0.9) 100%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-5 rounded-full border border-[#D4AF37]/40 shadow-[0_0_28px_rgba(212,175,55,0.28),inset_0_0_28px_rgba(212,175,55,0.16)]"
              />

              {/* Floating Identity Bar */}
              <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-[#080808]/90 backdrop-blur-md border border-[#D4AF37]/30 px-4 py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-[#F5D76E]">
                    <Cpu className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#F5F5F5]">
                      Silicon to Intelligence
                    </p>
                    <p className="text-[11px] text-[#E6C76A]">
                      ECE • Data Science • VLSI
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-[#F5D76E]">
                  CGPA 9.38
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Bio, IEEE Leadership Highlight Card & Identity Pills */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 relative z-10"
          >
            <p className="text-sm sm:text-base text-[#F5F5F5]/90 leading-relaxed">
              I am{' '}
              <span className="font-semibold text-[#F5D76E]">
                {profile.name}
              </span>
              , an Electronics and Communication Engineering student specializing
              in Data Science at{' '}
              <span className="text-white font-medium">
                SRM Institute of Science and Technology, Tiruchirappalli
              </span>
              . I focus on applying Python, SQL, data analytics, and artificial
              intelligence to real-world engineering challenges.
            </p>

            <p className="mt-3.5 text-sm sm:text-base text-[#A6A6A6] leading-relaxed">
              Alongside project-based development in AI and data science, I am
              an active technology and innovation enthusiast building long-term
              depth across{' '}
              <span className="text-[#E6C76A] font-medium">
                Embedded Systems and VLSI Engineering
              </span>
              .
            </p>

            {/* Sophisticated Gold IEEE Leadership Highlight Card */}
            <div className="mt-6 rounded-2xl border border-[#D4AF37]/45 bg-gradient-to-br from-[#16130B]/95 via-[#0E0D0A]/95 to-[#080808]/95 p-5 shadow-[0_0_32px_rgba(212,175,55,0.14)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#F5D76E]">
                  <Award className="h-4 w-4 text-[#D4AF37]" />
                  <span>IEEE Leadership Highlight</span>
                </div>
                <span className="rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-3 py-0.5 text-[11px] font-semibold text-[#F5D76E]">
                  IEEE EDS
                </span>
              </div>
              <h3 className="mt-2.5 font-display text-lg font-bold text-[#F5F5F5]">
                Student Chair – IEEE Electron Devices Society (IEEE EDS)
              </h3>
              <p className="mt-1 text-xs font-medium text-[#E6C76A]">
                SRM Institute of Science and Technology, Tiruchirappalli
              </p>
              <p className="mt-2 text-xs sm:text-sm text-[#A6A6A6] leading-relaxed">
                Supporting student engagement, technical awareness and
                professional development within the IEEE EDS student community.
              </p>
            </div>

            {/* 4 Identity Highlights */}
            <div className="mt-6 grid sm:grid-cols-2 gap-3.5">
              {IDENTITY_BADGES.map((badge, index) => (
                <motion.div
                  key={badge.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="group flex items-start gap-3 rounded-xl border border-[#D4AF37]/20 bg-[#101010]/70 px-4 py-3.5 hover:border-[#D4AF37]/55 hover:bg-[#17140D]/90 transition-all"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#D4AF37] mt-0.5 group-hover:text-[#F5D76E] transition-colors" />
                  <div>
                    <p className="text-sm font-semibold text-[#F5F5F5]">
                      {badge.title}
                    </p>
                    <p className="text-xs text-[#A6A6A6] mt-0.5">
                      {badge.subtitle}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={() => scrollTo('certifications')}
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C59B27] via-[#F5D76E] to-[#D4AF37] px-6 py-2.5 text-sm font-bold text-[#050505] shadow-[0_0_24px_rgba(212,175,55,0.35)] hover:shadow-[0_0_32px_rgba(245,215,110,0.6)] transition-all cursor-pointer"
              >
                <span>View {certCount} Certifications</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#101010]/85 px-5 py-2.5 text-sm font-medium text-[#F5D76E] hover:border-[#F5D76E] hover:bg-[#D4AF37]/15 transition-all cursor-pointer"
              >
                <Download className="h-4 w-4" />
                <span>Preview &amp; Download Resume</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
