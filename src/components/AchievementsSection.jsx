import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Calendar, Eye, Sparkles, Trophy, X } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { ACHIEVEMENTS_LIST } from '../data/portfolioData';

export default function AchievementsSection({ certificates = [] }) {
  const [previewCert, setPreviewCert] = useState(null);

  const highlightCertificates = certificates.filter(
    (c) =>
      (c.category === 'Achievements & Participation' ||
        c.category === 'Internship') &&
      c.imageUrl
  );

  useEffect(() => {
    if (!previewCert) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setPreviewCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewCert]);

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
          subtitle="Documented academic excellence, IEEE leadership, industry internship, and national participation."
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

        {/* Direct Certificate Evidence Cards for Internship & Achievements */}
        {highlightCertificates.length > 0 && (
          <div className="mt-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D4AF37] mb-5">
              Internship &amp; Participation Certificates
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {highlightCertificates.map((cert, idx) => (
                <motion.article
                  key={cert.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.2) }}
                  className="luxury-glass-strong rounded-2xl p-4 hover:border-[#F5D76E]/65 transition-all flex flex-col justify-between"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setPreviewCert(cert)}
                      className="w-full cursor-pointer block"
                    >
                      <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#D4AF37]/25 bg-white">
                        <img
                          src={cert.imageUrl}
                          alt={`${cert.title} — ${cert.organization}`}
                          loading="lazy"
                          className="h-full w-full object-contain hover:scale-[1.03] transition-transform duration-300"
                        />
                      </div>
                    </button>
                    <span className="mt-3 inline-block text-[10px] font-mono uppercase tracking-wider text-[#D4AF37]">
                      {cert.category}
                    </span>
                    <h4 className="mt-1 font-display text-base font-bold text-[#F5F5F5]">
                      {cert.title}
                    </h4>
                    <p className="mt-0.5 text-xs text-[#E6C76A]">
                      {cert.organization}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#D4AF37]/15 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#A0A0A0]">
                      <Calendar className="h-3 w-3 text-[#D4AF37]" />
                      {cert.date}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPreviewCert(cert)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#101010] px-3 py-1.5 text-[11px] font-semibold text-[#F5D76E] hover:bg-[#D4AF37] hover:text-[#050505] transition-colors cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>View Certificate</span>
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Achievement Certificate Modal */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewCert(null)}
            role="dialog"
            aria-modal="true"
            aria-label={previewCert.title}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl luxury-glass-strong rounded-3xl overflow-hidden border-[#D4AF37]/50"
            >
              <div className="px-5 py-4 border-b border-[#D4AF37]/20 flex items-center justify-between gap-3 bg-[#080808]">
                <div className="min-w-0">
                  <p className="text-xs font-mono text-[#D4AF37]">
                    {previewCert.category}
                  </p>
                  <h3 className="font-display text-base sm:text-lg font-bold text-[#F5F5F5] truncate">
                    {previewCert.title} — {previewCert.organization}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close certificate preview"
                  onClick={() => setPreviewCert(null)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#F5D76E] hover:bg-[#D4AF37] hover:text-[#050505] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="bg-[#050505] p-4 sm:p-6 flex items-center justify-center">
                <img
                  src={previewCert.imageUrl}
                  alt={previewCert.title}
                  className="max-h-[70vh] w-auto rounded-lg bg-white"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
