import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email address, and message before submitting.');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!emailValid) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({ name: '', email: '', subject: '', message: '' });
    setSubmitted(false);
    setError(null);
  };

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16"
        >
          {/* Left Column: Location & Placeholder Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-blue-400">Contact Me</p>
            <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Get in touch
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Open to entry-level software developer roles, web development internships, and collaborative technical
              projects.
            </p>

            <div className="mt-8 divide-y divide-slate-800/80 border-t border-b border-slate-800/80">
              <div className="flex items-start gap-3.5 py-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-slate-400">Location</p>
                  <p className="mt-0.5 text-sm font-medium text-slate-100">{PROFILE.location}</p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 py-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-400">Email (Placeholder)</p>
                    <p className="mt-0.5 truncate font-mono text-sm text-slate-200">{PROFILE.placeholders.email}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', PROFILE.placeholders.email)}
                  aria-label="Copy placeholder email"
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0E1525] px-3 text-xs font-medium text-slate-300 transition-colors hover:border-blue-500/50 hover:text-white cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                      <span className="text-blue-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="sr-only sm:not-sr-only">Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 py-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-400">Phone (Placeholder)</p>
                    <p className="mt-0.5 truncate font-mono text-sm text-slate-200 tabular-nums">
                      {PROFILE.placeholders.phone}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', PROFILE.placeholders.phone)}
                  aria-label="Copy placeholder phone number"
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0E1525] px-3 text-xs font-medium text-slate-300 transition-colors hover:border-blue-500/50 hover:text-white cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                      <span className="text-blue-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="sr-only sm:not-sr-only">Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              Placeholder links: <span className="font-mono text-slate-300">{PROFILE.placeholders.github}</span>
              <span className="mx-2 text-slate-600" aria-hidden="true">
                ·
              </span>
              <span className="font-mono text-slate-300">{PROFILE.placeholders.linkedin}</span>
            </p>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-800/80 bg-[#0E1525] p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/40 bg-blue-600/15 text-blue-400">
                    <Check className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white">Message Prepared</h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-300">
                    Thank you, <span className="font-medium text-white">{form.name}</span>. Your message has been
                    validated. Replace the placeholder email in{' '}
                    <span className="font-mono text-slate-200">portfolioData.ts</span> to route inquiries directly to
                    your inbox.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={`mailto:${PROFILE.placeholders.email}?subject=${encodeURIComponent(
                        form.subject || `Portfolio Inquiry from ${form.name}`
                      )}&body=${encodeURIComponent(form.message)}`}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 whitespace-nowrap shrink-0"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                        placeholder="Enter your name"
                        className="mt-2 w-full rounded-lg border border-slate-700/80 bg-[#070B14] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                        placeholder="name@example.com"
                        className="mt-2 w-full rounded-lg border border-slate-700/80 bg-[#070B14] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-medium text-slate-300">
                      Subject (Optional)
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
                      placeholder="Software Developer Opportunity"
                      className="mt-2 w-full rounded-lg border border-slate-700/80 bg-[#070B14] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                      placeholder="Write your message here..."
                      className="mt-2 w-full resize-y rounded-lg border border-slate-700/80 bg-[#070B14] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-lg border border-red-500/40 bg-red-950/40 px-4 py-2.5 text-xs text-red-200"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-slate-400">All fields except subject are required.</p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
