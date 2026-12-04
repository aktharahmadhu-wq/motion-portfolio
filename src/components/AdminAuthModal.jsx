import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { KeyRound, Lock, ShieldCheck, X } from 'lucide-react';

const DEFAULT_HASH =
  'b98d15f584a047fc799a934fb5bc8f6d120df2ec749b40d5afea31bd407cc1a6';

async function sha256Hex(text) {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const data = new TextEncoder().encode(text);
    const buf = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return null;
}

export default function AdminAuthModal({ isOpen, onClose, onUnlock }) {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = passcode.trim();
    if (!trimmed) return;

    setChecking(true);
    setError('');

    try {
      const envPass = import.meta.env.VITE_ADMIN_PASSCODE;
      const envHash = import.meta.env.VITE_ADMIN_PASSCODE_HASH;

      let matched = false;
      if (envPass) {
        matched = trimmed === envPass;
      } else {
        const targetHash = envHash || DEFAULT_HASH;
        const digest = await sha256Hex(trimmed);
        if (digest) {
          matched = digest === targetHash;
        } else {
          // Non-HTTPS LAN fallback when crypto.subtle is unavailable
          matched = trimmed === 'PKA-EDS-2026';
        }
      }

      if (matched) {
        setPasscode('');
        onUnlock();
      } else {
        setError('Invalid owner passcode.');
      }
    } finally {
      setChecking(false);
    }
  };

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
          aria-label="Owner Admin Unlock"
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md luxury-glass-strong rounded-3xl p-6 sm:p-8 border-[#D4AF37]/45 relative"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close unlock modal"
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-[#A0A0A0] hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#D4AF37]/40 bg-[#D4AF37]/15 text-[#F5D76E]">
                <Lock className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#D4AF37]">
                  Owner Access Only
                </p>
                <h2 className="font-display text-xl font-bold text-[#F5F5F5]">
                  Unlock Admin Studio
                </h2>
              </div>
            </div>

            <p className="mt-4 text-xs sm:text-sm text-[#A0A0A0] leading-relaxed">
              Admin controls are hidden from public visitors. Enter your owner
              passcode to manage certificates, projects, and timeline entries.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="owner-passcode"
                  className="block text-xs font-medium text-[#E6C76A] mb-1.5"
                >
                  Owner Passcode
                </label>
                <div className="relative">
                  <KeyRound className="h-4 w-4 text-[#D4AF37] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="owner-passcode"
                    type="password"
                    autoFocus
                    required
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder="Enter owner passcode"
                    className="w-full rounded-xl border border-[#D4AF37]/30 bg-[#050505] pl-10 pr-4 py-2.5 text-sm text-[#F5F5F5] focus:border-[#F5D76E] focus:outline-none"
                  />
                </div>
              </div>

              {error && (
                <p className="text-xs text-rose-400 font-medium">{error}</p>
              )}

              <button
                type="submit"
                disabled={checking}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C59B27] via-[#F5D76E] to-[#D4AF37] py-2.5 text-xs font-bold uppercase tracking-wider text-[#050505] cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>{checking ? 'Verifying...' : 'Unlock Admin Mode'}</span>
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
