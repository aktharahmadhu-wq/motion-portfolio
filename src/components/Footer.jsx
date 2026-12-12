import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { RESUME_FILE } from '../data/portfolioData';

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'universe', label: 'Universe' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Journey' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'github', label: 'GitHub' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'leadership', label: 'IEEE EDS' },
  { id: 'contact', label: 'Contact' },
];

function isValidHttpUrl(val) {
  if (!val) return false;
  try {
    const parsed = new URL(val);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export default function Footer({ profile, onOpenResume }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const hasValidWhatsApp = isValidHttpUrl(profile.whatsappUrl);

  return (
    <footer className="relative z-10 border-t border-[#D4AF37]/25 bg-[#050505]/95 backdrop-blur-xl pt-16 pb-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Signature Closing Statement */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="pb-12 border-b border-[#D4AF37]/20 flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#D4AF37]">
              Closing Note
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F5F5F5] uppercase">
              LET&apos;S BUILD SOMETHING{' '}
              <span className="animate-gradient-text">MEANINGFUL.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C59B27] via-[#F5D76E] to-[#D4AF37] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#050505]"
            >
              <span>Email Me</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#101010] px-5 py-2.5 text-xs font-semibold text-[#F5D76E] hover:border-[#F5D76E] transition-colors cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Resume PDF</span>
            </button>
          </div>
        </motion.div>

        <div className="pt-10 grid md:grid-cols-12 gap-8 items-start">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#F5D76E] via-[#D4AF37] to-[#8C6D1F] text-xs font-bold text-[#050505]">
                {profile.shortMark}
              </span>
              <div>
                <p className="font-display text-base font-bold text-[#F5F5F5]">
                  {profile.name}
                </p>
                <p className="text-xs text-[#E6C76A]">
                  {profile.leadershipDesignation}
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs sm:text-sm text-[#A0A0A0] max-w-sm leading-relaxed">
              {profile.roleLine}. Electronics, Data Science, AI, Embedded
              Systems, and VLSI exploration at SRMIST Tiruchirappalli.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">
              Navigation
            </p>
            <div className="mt-4 grid grid-cols-2 gap-y-2 gap-x-4">
              {FOOTER_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  className="text-left text-xs sm:text-sm text-[#A0A0A6] hover:text-[#F5D76E] transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Direct Contact & Socials */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">
              Direct Contact
            </p>
            <div className="flex items-center gap-2.5">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#101010] text-[#E6C76A] hover:border-[#F5D76E] hover:text-white transition-all"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#101010] text-[#E6C76A] hover:border-[#F5D76E] hover:text-white transition-all"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#101010] text-[#E6C76A] hover:border-[#F5D76E] hover:text-white transition-all"
              >
                <Mail className="h-4 w-4" />
              </a>
              {hasValidWhatsApp && (
                <a
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#101010] text-[#E6C76A] hover:border-[#F5D76E] hover:text-white transition-all"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
              )}
            </div>
            <div className="text-xs text-[#A0A0A0] space-y-1.5 pt-1">
              <a
                href={`mailto:${profile.email}`}
                className="block hover:text-[#F5D76E] truncate"
              >
                {profile.email}
              </a>
              <div className="flex flex-col gap-1 font-mono">
                <a
                  href={`tel:${profile.phonePrimary.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#F5D76E]"
                >
                  <Phone className="h-3 w-3 text-[#D4AF37]" />
                  <span>{profile.phonePrimary}</span>
                </a>
                <a
                  href={`tel:${profile.phoneSecondary.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#F5D76E]"
                >
                  <Phone className="h-3 w-3 text-[#D4AF37]" />
                  <span>{profile.phoneSecondary}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#D4AF37]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A0A0A0]">
          <p>
            &copy; {new Date().getFullYear()} {profile.name}. All rights
            reserved.
          </p>
          <p>ECE × Data Science • IEEE EDS Student Chair</p>
        </div>
      </div>
    </footer>
  );
}
