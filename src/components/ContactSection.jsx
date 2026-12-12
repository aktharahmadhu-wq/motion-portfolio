import { useRef, useState } from 'react';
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
  Shield,
} from 'lucide-react';
import SectionHeader from './SectionHeader';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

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
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'sent' | 'error'
  const [statusMessage, setStatusMessage] = useState('');
  const [fallbackMailtoUrl, setFallbackMailtoUrl] = useState('');
  const mountedAtRef = useRef(Date.now());
  const lastSentAtRef = useRef(0);

  const recipientEmail = profile.email || 'aktharahmadhu@gmail.com';
  const hasValidWhatsApp = isValidHttpUrl(profile.whatsappUrl);

  const validateForm = () => {
    const next = {};
    const nameTrim = form.name.trim();
    const emailTrim = form.email.trim();
    const msgTrim = form.message.trim();

    if (!nameTrim) {
      next.name = 'Please enter your name.';
    } else if (nameTrim.length < 2) {
      next.name = 'Name must be at least 2 characters.';
    }

    if (!emailTrim) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(emailTrim)) {
      next.email = 'Please enter a valid email address (e.g. name@domain.com).';
    }

    if (!msgTrim) {
      next.message = 'Please enter a message.';
    } else if (msgTrim.length < 10) {
      next.message = 'Please share a bit more detail (minimum 10 characters).';
    }

    setFieldErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleFieldChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Spam protection: honeypot + automated sub-second submission guard
    if (form.honey) return;
    if (Date.now() - mountedAtRef.current < 1200) {
      setStatus('error');
      setStatusMessage('Please wait a moment before submitting the form.');
      return;
    }
    if (lastSentAtRef.current && Date.now() - lastSentAtRef.current < 20000) {
      setStatus('error');
      setStatusMessage('Please wait a few seconds before sending another message.');
      return;
    }

    if (!validateForm()) return;

    setStatus('sending');
    setStatusMessage('');
    setFallbackMailtoUrl('');

    const subjectText =
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`;
    const mailSubject = encodeURIComponent(subjectText);
    const mailBody = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    const directMailHref = `mailto:${recipientEmail}?subject=${mailSubject}&body=${mailBody}`;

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

      lastSentAtRef.current = Date.now();
      setStatus('sent');
      setStatusMessage(
        `Message delivered to ${recipientEmail}. Thank you for reaching out!`
      );
      setForm({ name: '', email: '', subject: '', message: '', honey: '' });
      setFieldErrors({});
    } catch {
      setStatus('error');
      setFallbackMailtoUrl(directMailHref);
      setStatusMessage(
        `Unable to reach mail relay automatically. Click "Open Mail App" below to send directly to ${recipientEmail}.`
      );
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
                noValidate
                className="rounded-2xl border border-[#D4AF37]/20 bg-[#080808]/85 p-6 sm:p-8 space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#E6C76A] mb-1.5"
                    >
                      Your Name <span className="text-[#D4AF37]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? 'err-contact-name' : undefined}
                      value={form.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      placeholder="Enter your name"
                      className={`w-full rounded-xl border bg-[#101010] px-4 py-2.5 text-sm text-[#F5F5F5] placeholder-[#A6A6A6]/60 focus:border-[#F5D76E] focus:outline-none ${
                        fieldErrors.name ? 'border-amber-400/75' : 'border-[#D4AF37]/25'
                      }`}
                    />
                    {fieldErrors.name && (
                      <p id="err-contact-name" className="mt-1 text-[11px] text-amber-300">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#E6C76A] mb-1.5"
                    >
                      Your Email <span className="text-[#D4AF37]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? 'err-contact-email' : undefined}
                      value={form.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder="you@example.com"
                      className={`w-full rounded-xl border bg-[#101010] px-4 py-2.5 text-sm text-[#F5F5F5] placeholder-[#A6A6A6]/60 focus:border-[#F5D76E] focus:outline-none ${
                        fieldErrors.email ? 'border-amber-400/75' : 'border-[#D4AF37]/25'
                      }`}
                    />
                    {fieldErrors.email && (
                      <p id="err-contact-email" className="mt-1 text-[11px] text-amber-300">
                        {fieldErrors.email}
                      </p>
                    )}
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
                    onChange={(e) => handleFieldChange('subject', e.target.value)}
                    placeholder="Internship, technical collaboration, or IEEE EDS"
                    className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#101010] px-4 py-2.5 text-sm text-[#F5F5F5] placeholder-[#A6A6A6]/60 focus:border-[#F5D76E] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#E6C76A] mb-1.5"
                  >
                    Message <span className="text-[#D4AF37]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? 'err-contact-message' : undefined}
                    value={form.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    placeholder="Write your message..."
                    className={`w-full rounded-xl border bg-[#101010] px-4 py-2.5 text-sm text-[#F5F5F5] placeholder-[#A6A6A6]/60 focus:border-[#F5D76E] focus:outline-none resize-none ${
                      fieldErrors.message ? 'border-amber-400/75' : 'border-[#D4AF37]/25'
                    }`}
                  />
                  {fieldErrors.message && (
                    <p id="err-contact-message" className="mt-1 text-[11px] text-amber-300">
                      {fieldErrors.message}
                    </p>
                  )}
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

                <div className="pt-2 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-4">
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

                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#A0A0A0]">
                      <Shield className="h-3.5 w-3.5 text-[#D4AF37]" />
                      <span>Spam-protected delivery</span>
                    </span>
                  </div>

                  {status === 'sent' && (
                    <div
                      role="status"
                      className="flex items-start gap-2 rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-4 py-3 text-xs font-medium text-[#F5D76E]"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{statusMessage}</span>
                    </div>
                  )}

                  {status === 'error' && (
                    <div
                      role="alert"
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-400/35 bg-amber-500/10 px-4 py-3 text-xs font-medium text-amber-200"
                    >
                      <span className="inline-flex items-start gap-2">
                        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-amber-300" />
                        <span>{statusMessage}</span>
                      </span>
                      {fallbackMailtoUrl && (
                        <a
                          href={fallbackMailtoUrl}
                          className="shrink-0 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#101010] px-3.5 py-1.5 text-[11px] font-semibold text-[#F5D76E] hover:bg-[#D4AF37] hover:text-[#050505] transition-colors"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Open Mail App</span>
                        </a>
                      )}
                    </div>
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
