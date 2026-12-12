import { motion } from 'framer-motion';
import { Award, CheckCircle2, Compass, Shield } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { IEEE_LEADERSHIP } from '../data/portfolioData';

export default function LeadershipSection() {
  return (
    <section
      id="leadership"
      className="relative z-10 py-24 sm:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          number="08"
          eyebrow="Leadership & Professional Engagement"
          title="IEEE EDS &"
          accent="Community Engagement"
          subtitle="Driving technical awareness, student collaboration, and professional development in electron devices and emerging technologies."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Primary Gold-Accented IEEE EDS Leadership Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 luxury-glass-strong rounded-3xl p-7 sm:p-9 relative overflow-hidden border-[#D4AF37]/45 flex flex-col justify-between"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#D4AF37]/15 blur-3xl"
            />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#F5D76E]">
                  <Shield className="h-3.5 w-3.5 text-[#D4AF37]" />
                  <span>IEEE EDS Identity</span>
                </div>
                <span className="rounded-full border border-[#D4AF37]/30 bg-[#101010] px-3 py-1 text-[11px] font-semibold text-[#E6C76A]">
                  {IEEE_LEADERSHIP.position}
                </span>
              </div>

              <h3 className="mt-6 font-display text-2xl sm:text-3xl font-bold text-[#F5F5F5] leading-snug">
                {IEEE_LEADERSHIP.organization}
              </h3>

              <div className="mt-4 flex flex-wrap gap-3 text-xs sm:text-sm">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/25 bg-[#101010]/90 px-3 py-1.5 font-semibold text-[#F5D76E]">
                  <Award className="h-4 w-4 text-[#D4AF37]" />
                  Position: {IEEE_LEADERSHIP.position}
                </span>
              </div>

              <p className="mt-4 text-sm font-medium text-[#E6C76A]">
                {IEEE_LEADERSHIP.institution}
              </p>

              <p className="mt-4 text-sm sm:text-base text-[#A6A6A6] leading-relaxed">
                {IEEE_LEADERSHIP.description}
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-[#D4AF37]/20 flex items-center justify-between text-xs text-[#E6C76A]">
              <span className="inline-flex items-center gap-2">
                <Compass className="h-4 w-4 text-[#D4AF37]" />
                <span>Electron Devices Domain</span>
              </span>
              <span className="font-mono text-[#F5D76E]">SRMIST Tiruchirappalli</span>
            </div>
          </motion.div>

          {/* Verified Activities, Hackathons & Workshops */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-6 luxury-glass-strong rounded-3xl p-7 sm:p-9"
          >
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F5F5F5]">
              Documented{' '}
              <span className="text-[#F5D76E]">
                Hackathons, Symposiums &amp; Workshops
              </span>
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[#A6A6A6]">
              Active participation across IEEE membership, technical symposiums,
              national hackathons, and skill workshops.
            </p>

            <div className="mt-6 grid sm:grid-cols-2 gap-3.5">
              {IEEE_LEADERSHIP.verifiedActivities.map((activity, idx) => (
                <motion.div
                  key={activity.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="rounded-xl border border-[#D4AF37]/20 bg-[#101010]/80 p-4 hover:border-[#D4AF37]/55 transition-all"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D4AF37] mt-0.5" />
                    <div>
                      <p className="text-xs sm:text-sm font-semibold text-[#F5F5F5]">
                        {activity.title}
                      </p>
                      <p className="mt-1 text-[11px] text-[#A6A6A6]">
                        {activity.detail}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
