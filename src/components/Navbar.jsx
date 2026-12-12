import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Command, Download, Lock, Menu, SlidersHorizontal, X } from 'lucide-react';
import { RESUME_FILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'universe', label: 'Universe' },
  { id: 'experience', label: 'Journey' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'github', label: 'GitHub' },
  { id: 'certifications', label: 'Certificates' },
  { id: 'leadership', label: 'IEEE EDS' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({
  profile,
  isAdmin,
  introRevealed = true,
  onOpenManager,
  onOpenPalette,
  onOpenResume,
  onRequestAdminUnlock,
  onLockAdmin,
}) {
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const clickTimestampsRef = useRef([]);

  const handleBrandClick = () => {
    const now = Date.now();
    clickTimestampsRef.current = clickTimestampsRef.current
      .filter((t) => now - t < 900)
      .concat(now);

    if (clickTimestampsRef.current.length >= 3) {
      clickTimestampsRef.current = [];
      onRequestAdminUnlock?.();
      return;
    }
    scrollToSection('home');
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.04 }
    );

    [{ id: 'home' }, ...NAV_ITEMS].forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const scrollToSection = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${
        scrolled ? 'py-2.5' : 'py-4'
      } ${
        introRevealed
          ? 'opacity-100 pointer-events-auto'
          : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 flex items-center justify-between gap-3">
        {/* Monogram & Brand */}
        <button
          type="button"
          onClick={handleBrandClick}
          className="group flex items-center gap-2.5 rounded-full px-3 py-1.5 luxury-glass transition-all hover:border-[#D4AF37]/55 shrink-0 cursor-pointer"
        >
          <span
            data-nav-brand-badge="true"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#F5D76E] via-[#D4AF37] to-[#8C6D1F] text-[11px] font-bold tracking-wider text-[#050505]"
          >
            {profile.shortMark}
          </span>
          <div className="hidden sm:block text-left leading-tight pr-1">
            <p className="text-xs font-semibold text-[#F5F5F5] tracking-wide">
              {profile.name}
            </p>
            <p className="text-[10px] text-[#E6C76A] tracking-wider uppercase">
              IEEE EDS Student Chair
            </p>
          </div>
        </button>

        {/* Streamlined Center Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-0.5 rounded-full p-1 luxury-glass"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'text-[#050505] font-semibold'
                    : 'text-[#A0A0A0] hover:text-[#F5F5F5]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-gold-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5D76E] to-[#D4AF37]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Quick Jump + Manage + Prominent DOWNLOAD RESUME */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenPalette}
            title="Quick Jump (Ctrl+K)"
            aria-label="Open Quick Jump Navigation"
            className="hidden md:inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[11px] font-mono text-[#A0A0A0] luxury-glass hover:border-[#D4AF37]/60 hover:text-[#F5D76E] transition-all cursor-pointer"
          >
            <Command className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>K</span>
          </button>

          {isAdmin && (
            <>
              <button
                type="button"
                onClick={() => onOpenManager('certificates')}
                title="Admin Manager"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium text-[#E6C76A] luxury-glass hover:border-[#D4AF37]/60 hover:text-white transition-all cursor-pointer"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#D4AF37]" />
                <span className="hidden xl:inline">Manage</span>
              </button>
              <button
                type="button"
                onClick={onLockAdmin}
                title="Lock Admin Mode"
                aria-label="Lock Admin Mode"
                className="hidden sm:inline-flex items-center justify-center rounded-full p-2 text-[#A0A0A0] luxury-glass hover:border-rose-400/50 hover:text-rose-200 transition-all cursor-pointer"
              >
                <Lock className="h-3.5 w-3.5" />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-gradient-to-r from-[#C59B27] via-[#F5D76E] to-[#D4AF37] px-3 sm:px-4 py-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#050505] shadow-[0_0_20px_rgba(212,175,55,0.32)] hover:shadow-[0_0_28px_rgba(245,215,110,0.55)] hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <Download className="h-3.5 w-3.5 shrink-0" />
            <span className="min-[400px]:hidden">Resume</span>
            <span className="hidden min-[400px]:inline">Download Resume</span>
          </button>

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden flex h-9 w-9 items-center justify-center rounded-full luxury-glass text-[#F5D76E] cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mx-4 mt-3 rounded-2xl p-3 luxury-glass-strong"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                    activeId === item.id
                      ? 'bg-gradient-to-r from-[#D4AF37] to-[#F5D76E] text-[#050505] font-semibold'
                      : 'text-[#A0A0A0] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-[#D4AF37]/20 flex items-center justify-between gap-2">
              {isAdmin ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenManager('certificates');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 px-3.5 py-2 text-xs text-[#E6C76A] cursor-pointer"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    <span>Manage</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onLockAdmin();
                    }}
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-2 text-xs text-[#A0A0A0] cursor-pointer"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    <span>Lock</span>
                  </button>
                </div>
              ) : (
                <span className="text-[11px] text-[#A0A0A0] px-1">
                  {profile.name}
                </span>
              )}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume?.();
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F5D76E] px-4 py-2 text-xs font-bold text-[#050505] cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Resume PDF</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
