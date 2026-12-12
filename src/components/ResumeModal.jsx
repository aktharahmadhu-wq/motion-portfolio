import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Download,
  ExternalLink,
  FileText,
  Smartphone,
  X,
} from 'lucide-react';
import { RESUME_FILE } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose, profile }) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Resume Preview and Download"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 backdrop-blur-md p-3 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl h-[90vh] flex flex-col luxury-glass-strong rounded-3xl overflow-hidden border-[#D4AF37]/45"
          >
            {/* Header Bar */}
            <div className="px-5 sm:px-7 py-4 border-b border-[#D4AF37]/20 bg-[#080808]/95 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/15 text-[#F5D76E]">
                  <FileText className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h2 className="font-display text-base sm:text-lg font-bold text-[#F5F5F5] truncate">
                    {profile?.name || 'P.K. Akthar Ahmadhu'} — Curriculum Vitae
                  </h2>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono text-[#A0A0A0]">
                    <span className="inline-flex items-center gap-1 text-[#E6C76A]">
                      <Calendar className="h-3 w-3 text-[#D4AF37]" />
                      Last Updated: {RESUME_FILE.lastUpdated}
                    </span>
                    <span className="text-[#D4AF37]/40">•</span>
                    <span>PDF ({RESUME_FILE.fileSize})</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={RESUME_FILE.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#101010] px-3.5 py-2 text-xs font-medium text-[#F5D76E] hover:border-[#F5D76E] transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Open Full Tab</span>
                  <span className="sm:hidden">Open PDF</span>
                </a>

                <a
                  href={RESUME_FILE.url}
                  download={RESUME_FILE.filename}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#C59B27] via-[#F5D76E] to-[#D4AF37] px-4 py-2 text-xs font-bold text-[#050505] shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_28px_rgba(245,215,110,0.5)] transition-all"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#101010] text-[#F5D76E] hover:bg-[#D4AF37] hover:text-[#050505] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Embedded Desktop / Tablet PDF Viewer */}
            <div className="flex-1 bg-[#050505] relative overflow-hidden flex flex-col">
              <iframe
                src={`${RESUME_FILE.url}#view=FitH`}
                title="P.K. Akthar Ahmadhu Resume PDF Preview"
                className="hidden sm:block w-full h-full border-0 bg-[#121212]"
              />

              {/* Dedicated Mobile-Friendly Viewing Card (mobile browsers handle native PDF tabs cleanly) */}
              <div className="flex sm:hidden flex-1 flex-col items-center justify-center p-6 text-center">
                <div className="h-16 w-16 rounded-2xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 flex items-center justify-center text-[#F5D76E] mb-4">
                  <Smartphone className="h-8 w-8" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#F5F5F5]">
                  Mobile Resume Viewer
                </h3>
                <p className="mt-2 text-xs text-[#A0A0A0] max-w-xs leading-relaxed">
                  Open the full PDF directly in your mobile browser viewer or
                  save a local copy for offline review.
                </p>
                <p className="mt-3 text-[11px] font-mono text-[#E6C76A]">
                  {RESUME_FILE.filename} • Updated {RESUME_FILE.lastUpdated}
                </p>
                <div className="mt-6 flex flex-col w-full max-w-xs gap-3">
                  <a
                    href={RESUME_FILE.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#101010] px-5 py-3 text-xs font-semibold text-[#F5D76E]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Open PDF in Browser Viewer</span>
                  </a>
                  <a
                    href={RESUME_FILE.url}
                    download={RESUME_FILE.filename}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C59B27] via-[#F5D76E] to-[#D4AF37] px-5 py-3 text-xs font-bold text-[#050505]"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Resume PDF</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
