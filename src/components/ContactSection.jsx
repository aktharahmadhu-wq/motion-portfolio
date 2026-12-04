import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import SectionHeader from './SectionHeader';

function isValidHttpUrl(val) {
  if (!val) return false;
  try {
    const parsed = new URL(val);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export default function ContactSection({ profile }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    honey: '',
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'sent' | 'error'
  const [statusMessage, setStatusMessage] = useState('');

  const recipientEmail = profile.email || 'aktharahmadhu@gmail.com';
  const hasValidWhatsApp = isValidHttpUrl(profile.whatsappUrl);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    if (form.honey) return; // Honeypot spam guard

    setStatus('sending');
    setStatusMessage('');

    const subjectText =
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`;

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(recipientEmail)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            _replyto: form.email.trim(),
            _subject: subjectText,
            _template: 'table',
            _captcha: 'false',
            message: form.message.trim(),
          }),
        }
      );

      const data = await response.json().catch(() => ({}));
      if (!response.ok || data?.success === 'false') {
        throw new Error(data?.message || 'Unable to deliver message right now.');
      }

      setStatus('sent');
      setStatusMessage(
        `Message delivered to ${recipientEmail}. (If this is your first submission, check Gmail once to confirm FormSubmit activation.)`
      );
      setForm({ name: '', email: '', subject: '', message: '', honey: '' });
    } catch {
      setStatus('error');
      setStatusMessage(
        `Direct delivery was blocked by network/browser settings. Opening mail client for ${recipientEmail}...`
      );
      const mailSubject = encodeURIComponent(subjectText);
      const mailBody = encodeURIComponent(
        `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
      );
      window.location.href = `mailto:${recipientEmail}?subject=${mailSubject}&body=${mailBody}`;
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 py-24 sm:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          number="10"
          eyebrow="Contact"
          title="Let's Build Something"
          accent="Extraordinary"
          subtitle="Open to internships, technical projects, collaborations, hackathons, and IEEE / engineering initiatives."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative luxury-glass-strong rounded-3xl p-7 sm:p-10 lg:p-12 overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full bg-[#D4AF37]/12 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#F5D76E]/10 blur-3xl"
          />

          <div className="relative z-10 grid lg:grid-cols-12 gap-10 items-start">
            {/* Left Direct Contact Channels */}
            <div className="lg:col-span-5 space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
                  Direct Channels
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#F5F5F5]">
                  {profile.name}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#E6C76A]">
                  {profile.leadershipDesignation}
                </p>
              </div>

              {/* Email */}
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-4 rounded-2xl border border-[#D4AF37]/25 bg-[#101010]/85 p-4 hover:border-[#F5D76E] hover:bg-[#17140D] transition-all"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#F5D76E]">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-[#A6A6A6]">Email</p>
                  <p className="text-sm font-semibold text-[#F5F5F5] truncate">
                    {profile.email}
                  </p>
                </div>
              </a>

              {/* Phone Numbers (Both Displayed & Clickable via tel:) */}
              <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#101010]/85 p-4 space-y-3">
                <div className="flex items-center gap-2 text-xs text-[#A6A6A6]">
                  <Phone className="h-4 w-4 text-[#D4AF37]" />
                  <span>Phone Numbers</span>
                </div>
                <div className="flex flex-col gap-2">
                  <a
                    href={`tel:${profile.phonePrimary.replace(/\s+/g, '')}`}
                    className="inline-flex items-center justify-between rounded-xl border border-[#D4AF37]/20 bg-[#080808] px-3.5 py-2.5 text-sm font-mono font-medium text-[#F5D76E] hover:border-[#F5D76E] transition-colors"
                  >
                    <span>{profile.phonePrimary}</span>
                    <span className="text-[11px] font-sans text-[#A6A6A6]">
                      Call →
                    </span>
                  </a>
                  <a
                    href={`tel:${profile.phoneSecondary.replace(/\s+/g, '')}`}
                    className="inline-flex items-center justify-between rounded-xl border border-[#D4AF37]/20 bg-[#080808] px-3.5 py-2.5 text-sm font-mono font-medium text-[#F5D76E] hover:border-[#F5D76E] transition-colors"
                  >
                    <span>{profile.phoneSecondary}</span>
                    <span className="text-[11px] font-sans text-[#A6A6A6]">
                      Call →
                    </span>
                  </a>
                </div>
              </div>

              {/* LinkedIn, GitHub & Conditional WhatsApp */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-[#D4AF37]/25 bg-[#101010]/85 p-4 hover:border-[#F5D76E] hover:bg-[#17140D] transition-all"
                >
                  <Linkedin className="h-5 w-5 text-[#D4AF37] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#F5F5F5]">
                      LinkedIn
                    </p>
                    <p className="text-[11px] text-[#A6A6A6] truncate">
                      Connect
                    </p>
                  </div>
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-[#D4AF37]/25 bg-[#101010]/85 p-4 hover:border-[#F5D76E] hover:bg-[#17140D] transition-all"
                >
                  <Github className="h-5 w-5 text-[#D4AF37] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#F5F5F5]">GitHub</p>
                    <p className="text-[11px] text-[#A6A6A6] truncate">
                      Repositories
                    </p>
                  </div>
                </a>

                {hasValidWhatsApp && (
                  <a
                    href={profile.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="col-span-2 flex items-center gap-3 rounded-2xl border border-[#D4AF37]/35 bg-[#101010]/85 p-4 hover:border-[#F5D76E] hover:bg-[#17140D] transition-all"
                  >
                    <MessageCircle className="h-5 w-5 text-[#F5D76E] shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-[#F5F5F5]">
                        WhatsApp
                      </p>
                      <p className="text-[11px] text-[#E6C76A]">
                        Direct Message
                      </p>
                    </div>
                  </a>
                )}
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-[#D4AF37]/20 bg-[#080808]/85 p-6 sm:p-8 space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#E6C76A] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#101010] px-4 py-2.5 text-sm text-[#F5F5F5] placeholder-[#A6A6A6]/60 focus:border-[#F5D76E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#E6C76A] mb-1.5"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#101010] px-4 py-2.5 text-sm text-[#F5F5F5] placeholder-[#A6A6A6]/60 focus:border-[#F5D76E] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-[#E6C76A] mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, subject: e.target.value }))
                    }
                    placeholder="Internship, technical collaboration, or IEEE EDS"
                    className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#101010] px-4 py-2.5 text-sm text-[#F5F5F5] placeholder-[#A6A6A6]/60 focus:border-[#F5D76E] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#E6C76A] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Write your message..."
                    className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#101010] px-4 py-2.5 text-sm text-[#F5F5F5] placeholder-[#A6A6A6]/60 focus:border-[#F5D76E] focus:outline-none resize-none"
                  />
                </div>

                {/* Honeypot anti-spam field */}
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.honey}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, honey: e.target.value }))
                  }
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#C59B27] via-[#F5D76E] to-[#D4AF37] px-7 py-3 text-sm font-bold text-[#050505] shadow-[0_0_26px_rgba(212,175,55,0.4)] hover:shadow-[0_0_36px_rgba(245,215,110,0.65)] disabled:opacity-70 transition-all cursor-pointer"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </>
                    )}
                  </button>

                  {status === 'sent' && (
                    <span className="inline-flex items-start gap-1.5 text-xs font-medium text-[#F5D76E] max-w-sm">
                      <CheckCircle2 className="h-4 w-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{statusMessage}</span>
                    </span>
                  )}

                  {status === 'error' && (
                    <span className="inline-flex items-start gap-1.5 text-xs font-medium text-amber-300 max-w-sm">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>{statusMessage}</span>
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
