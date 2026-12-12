import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Command, Download, Search, X } from 'lucide-react';
import { RESUME_FILE } from '../data/portfolioData';

const CHAPTERS = [
  { id: 'home', num: '00', label: 'Hero' },
  { id: 'about', num: '01', label: 'About Me' },
  { id: 'universe', num: '02', label: 'Engineering Universe' },
  { id: 'education', num: '03', label: 'Education' },
  { id: 'experience', num: '04', label: 'Personal Journey' },
  { id: 'skills', num: '05', label: 'Technical Skills' },
  { id: 'projects', num: '06', label: 'Project Case Studies' },
  { id: 'github', num: '06B', label: 'GitHub Activity' },
  { id: 'certifications', num: '07', label: 'Certifications Gallery' },
  { id: 'leadership', num: '08', label: 'IEEE EDS Leadership' },
  { id: 'achievements', num: '09', label: 'Achievements' },
  { id: 'contact', num: '10', label: 'Contact' },
];

export default function ScrollProgressRail({
  isAdmin,
  isPaletteOpen,
  setPaletteOpen,
  onOpenManager,
}) {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('home');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const updateScroll = () => {
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      setProgress(pct);
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.04 }
    );

    CHAPTERS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', updateScroll);
      observer.disconnect();
    };
  }, []);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape' && isPaletteOpen) {
        setPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isPaletteOpen, setPaletteOpen]);

  const jumpTo = (id) => {
    setPaletteOpen(false);
    setQuery('');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const filteredChapters = CHAPTERS.filter((c) =>
    c.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <>
      {/* Accessible Skip Link */}
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#D4AF37] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[#050505]"
      >
        Skip to content
      </a>

      {/* Top Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-white/[0.04] pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-[#8C6D1F] via-[#F5D76E] to-[#D4AF37] transition-[width] duration-75"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      {/* Desktop Right Chapter Rail */}
      <aside
        aria-label="Section Index"
        className="hidden 2xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5"
      >
        {CHAPTERS.map((ch) => {
          const active = activeId === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => jumpTo(ch.id)}
              title={ch.label}
              className="group flex items-center gap-2 cursor-pointer py-0.5"
            >
              <span
                className={`text-[10px] font-mono tracking-wider transition-all ${
                  active
                    ? 'text-[#F5D76E] opacity-100'
                    : 'text-[#A0A0A0] opacity-0 group-hover:opacity-100'
                }`}
              >
                {ch.num} {ch.label}
              </span>
              <span
                className={`block h-[2px] rounded-full transition-all ${
                  active
                    ? 'w-6 bg-[#F5D76E] shadow-[0_0_8px_rgba(245,215,110,0.7)]'
                    : 'w-2.5 bg-[#D4AF37]/30 group-hover:w-4 group-hover:bg-[#D4AF37]/70'
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* Command Quick-Jump Palette */}
      <AnimatePresence>
        {isPaletteOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPaletteOpen(false)}
            className="fixed inset-0 z-[90] flex items-start justify-center pt-24 bg-black/80 backdrop-blur-md p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation palette"
          >
            <motion.div
              initial={{ opacity: 0, y: -14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg editorial-panel rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#D4AF37]/20">
                <Search className="h-4 w-4 text-[#D4AF37]" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Jump to section (e.g. Universe, Projects, Certifications)..."
                  className="flex-1 bg-transparent text-sm text-[#F5F5F5] placeholder-[#A0A0A0] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setPaletteOpen(false)}
                  aria-label="Close palette"
                  className="rounded-lg p-1 text-[#A0A0A0] hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="max-h-72 overflow-y-auto p-2 space-y-1">
                {filteredChapters.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => jumpTo(ch.id)}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-sm text-[#F5F5F5] hover:bg-[#D4AF37]/12 hover:text-[#F5D76E] transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#D4AF37]">
                        {ch.num}
                      </span>
                      <span>{ch.label}</span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#A0A0A0]" />
                  </button>
                ))}
              </div>

              <div className="px-4 py-3 border-t border-[#D4AF37]/20 bg-[#080808] flex flex-wrap items-center justify-between gap-2 text-xs">
                <a
                  href={RESUME_FILE.url}
                  download={RESUME_FILE.filename}
                  className="inline-flex items-center gap-1.5 text-[#F5D76E] hover:underline"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Resume PDF</span>
                </a>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => {
                      setPaletteOpen(false);
                      onOpenManager('certificates');
                    }}
                    className="inline-flex items-center gap-1.5 text-[#A0A0A0] hover:text-white cursor-pointer"
                  >
                    <Command className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>Open Admin Manager</span>
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
