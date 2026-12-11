import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Linkedin,
  Phone,
  Send,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../content/portfolio';
import { isSafeExternalUrl, validateContactPayload } from '../lib/contactSecurity';
import { ProfilePortrait } from './ProfilePortrait';

interface ContactSectionProps {
  hasProfilePhoto: boolean;
}

interface ToastState {
  type: 'success' | 'error';
  message: string;
}

export function ContactSection({ hasProfilePhoto }: ContactSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot field

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setToast(null);

    const validation = validateContactPayload({
      name,
      email,
      phone,
      subject,
      message,
      website,
    });

    if (!validation.ok) {
      setFieldErrors(validation.reason === 'validation' ? validation.fieldErrors ?? {} : {});
      setToast({
        type: 'error',
        message: validation.error,
      });
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          subject,
          message,
          website,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !payload.ok) {
        if (payload.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        setToast({
          type: 'error',
          message:
            payload.error ??
            (response.status === 429
              ? 'Too many requests. Please wait before sending another message.'
              : 'Unable to send your message right now.'),
        });
        return;
      }

      setToast({
        type: 'success',
        message: payload.message ?? 'Thank you — your message has been sent successfully.',
      });

      setName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
      setWebsite('');
    } catch {
      setToast({
        type: 'error',
        message: 'Network error while reaching the contact service. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section
        id="contact"
        className="py-16 sm:py-24 bg-white dark:bg-[#1C2230]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 space-y-6"
            >
              <div>
                <p className="text-xs font-mono font-medium text-blue-700 dark:text-blue-400">
                  05. Connect
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141821] dark:text-white text-balance">
                  Get in Touch
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-stone-700 dark:text-slate-300">
                  Open to AI &amp; Software Engineering roles, computer vision collaborations, and
                  graduate research discussions.
                </p>
              </div>

              {/* Harmonious Soft Mineral Slate-Blue Profile Card */}
              <div className="rounded-2xl border border-[#D4DFEE] dark:border-slate-700 bg-gradient-to-b from-[#F7F9FD] to-[#EBF1FA] dark:from-[#232A3B] dark:to-[#1D2433] text-[#141821] dark:text-slate-100 p-6 space-y-5 shadow-xs">
                <div className="flex items-center gap-4">
                  <ProfilePortrait hasProfilePhoto={hasProfilePhoto} size="contact" />
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#141821] dark:text-white">
                      {PROFILE.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      {PROFILE.title}
                    </p>
                  </div>
                </div>

                <p className="pt-4 border-t border-[#D4DFEE] dark:border-slate-700 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  Submit the form with your contact information and topic. Inquiries are routed
                  directly for prompt follow-up.
                </p>

                <div className="pt-4 border-t border-[#D4DFEE] dark:border-slate-700 flex flex-wrap gap-3">
                  {isSafeExternalUrl(PROFILE.githubUrl) && (
                    <motion.a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-stone-300 dark:border-slate-600 bg-white dark:bg-[#161B26] text-xs sm:text-sm font-medium text-[#141821] dark:text-slate-100 hover:border-stone-500 transition-colors whitespace-nowrap"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </motion.a>
                  )}

                  {isSafeExternalUrl(PROFILE.linkedinUrl) && (
                    <motion.a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-stone-300 dark:border-slate-600 bg-white dark:bg-[#161B26] text-xs sm:text-sm font-medium text-[#141821] dark:text-slate-100 hover:border-stone-500 transition-colors whitespace-nowrap"
                    >
                      <Linkedin className="w-4 h-4" />
                      <span>LinkedIn</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-stone-200 dark:border-slate-700 bg-[#F7F5F0] dark:bg-[#232A3B] p-6 sm:p-8 space-y-5"
              >
                <AnimatePresence>
                  {toast && (
                    <motion.div
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                      role="status"
                      aria-live="polite"
                      className={`rounded-lg border px-4 py-3 text-sm flex items-start gap-2.5 ${
                        toast.type === 'success'
                          ? 'border-emerald-600/35 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200'
                          : 'border-rose-500/40 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200'
                      }`}
                    >
                      {toast.type === 'success' ? (
                        <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-700 dark:text-emerald-400" />
                      ) : (
                        <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-rose-600 dark:text-rose-400" />
                      )}
                      <span>{toast.message}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Honeypot anti-spam trap */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(event) => setWebsite(event.target.value)}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-stone-700 dark:text-slate-300 mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      maxLength={80}
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(fieldErrors.name)}
                      className="w-full rounded-lg border border-stone-300 dark:border-slate-600 bg-white dark:bg-[#161B26] px-3.5 py-2.5 text-sm text-[#141821] dark:text-white placeholder:text-stone-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-600 transition-colors"
                    />
                    {fieldErrors.name && (
                      <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-stone-700 dark:text-slate-300 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      maxLength={120}
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(fieldErrors.email)}
                      className="w-full rounded-lg border border-stone-300 dark:border-slate-600 bg-white dark:bg-[#161B26] px-3.5 py-2.5 text-sm text-[#141821] dark:text-white placeholder:text-stone-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-600 transition-colors"
                    />
                    {fieldErrors.email && (
                      <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-medium text-stone-700 dark:text-slate-300 mb-1.5"
                    >
                      Mobile / WhatsApp Number
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        maxLength={24}
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                        placeholder="+880 1XXX-XXXXXX (optional)"
                        aria-invalid={Boolean(fieldErrors.phone)}
                        className="w-full rounded-lg border border-stone-300 dark:border-slate-600 bg-white dark:bg-[#161B26] pl-10 pr-3.5 py-2.5 text-sm text-[#141821] dark:text-white placeholder:text-stone-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-600 transition-colors"
                      />
                    </div>
                    {fieldErrors.phone && (
                      <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-stone-700 dark:text-slate-300 mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      maxLength={120}
                      value={subject}
                      onChange={(event) => setSubject(event.target.value)}
                      placeholder="Research inquiry or role"
                      aria-invalid={Boolean(fieldErrors.subject)}
                      className="w-full rounded-lg border border-stone-300 dark:border-slate-600 bg-white dark:bg-[#161B26] px-3.5 py-2.5 text-sm text-[#141821] dark:text-white placeholder:text-stone-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-600 transition-colors"
                    />
                    {fieldErrors.subject && (
                      <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                        {fieldErrors.subject}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-stone-700 dark:text-slate-300 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    maxLength={2000}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Share a brief overview of what you would like to discuss..."
                    aria-invalid={Boolean(fieldErrors.message)}
                    className="w-full rounded-lg border border-stone-300 dark:border-slate-600 bg-white dark:bg-[#161B26] px-3.5 py-2.5 text-sm text-[#141821] dark:text-white placeholder:text-stone-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-600 resize-y transition-colors"
                  />
                  {fieldErrors.message && (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-stone-600 dark:text-slate-400">
                    Protected by server-side input validation and rate limiting (max 3 per 10 min).
                  </p>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 disabled:opacity-60 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <footer className="border-t border-stone-200 dark:border-slate-700 py-8 bg-[#F7F5F0] dark:bg-[#161B26]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-600 dark:text-slate-400">
          <p>© {new Date().getFullYear()} {PROFILE.name}.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#about" className="hover:text-[#141821] dark:hover:text-white transition-colors">
              About
            </a>
            <a href="#research" className="hover:text-[#141821] dark:hover:text-white transition-colors">
              Research
            </a>
            <a href="#projects" className="hover:text-[#141821] dark:hover:text-white transition-colors">
              Projects
            </a>
            {isSafeExternalUrl(PROFILE.githubUrl) && (
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#141821] dark:hover:text-white transition-colors"
              >
                GitHub
              </a>
            )}
            {isSafeExternalUrl(PROFILE.linkedinUrl) && (
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#141821] dark:hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            )}
          </div>
        </div>
      </footer>
    </>
  );
}
