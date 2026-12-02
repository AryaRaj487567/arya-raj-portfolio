import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';
import SectionHeader from './SectionHeader';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const { links, contact } = portfolioConfig;
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState({ status: 'idle', message: '' });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please write a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleCopyEmail = async () => {
    if (!links.email) return;
    try {
      await navigator.clipboard.writeText(links.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!contact.endpoint) {
      setSubmitState({
        status: 'unconfigured',
        message:
          'Contact form endpoint is not configured yet. Please email aryaraj487567@gmail.com directly or set VITE_CONTACT_ENDPOINT.',
      });
      return;
    }

    setSubmitState({ status: 'submitting', message: '' });

    try {
      const response = await fetch(contact.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setForm(initialForm);
      setSubmitState({
        status: 'success',
        message: 'Message sent successfully. Thank you for reaching out!',
      });
    } catch {
      setSubmitState({
        status: 'error',
        message:
          'Unable to send message right now. Please reach out directly via email or GitHub.',
      });
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="09"
          eyebrow="Contact"
          title="Have an Interesting Opportunity or Project in Mind?"
          description="Open to software engineering, full-stack, and data science discussions."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="rounded-2xl border border-zinc-200/90 bg-white p-5 dark:border-purple-400/15 dark:bg-[#1E1138]/75">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/15 text-purple-600 dark:text-purple-300">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-purple-300/70">
                      Email
                    </div>
                    <a
                      href={`mailto:${links.email}`}
                      className="truncate text-sm font-semibold text-zinc-900 hover:underline dark:text-zinc-100"
                    >
                      {links.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition hover:bg-zinc-50 dark:border-purple-400/25 dark:text-purple-100 dark:hover:bg-purple-500/15"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {links.phone && (
              <div className="rounded-2xl border border-zinc-200/90 bg-white p-5 dark:border-purple-400/15 dark:bg-[#1E1138]/75">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/15 text-purple-600 dark:text-purple-300">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-purple-300/70">
                      Phone
                    </div>
                    <a
                      href={`tel:${links.phone.replace(/\s+/g, '')}`}
                      className="text-sm font-semibold text-zinc-900 hover:underline dark:text-zinc-100"
                    >
                      {links.phone}
                    </a>
                  </div>
                </div>
              </div>
            )}

            <div className="rounded-2xl border border-zinc-200/90 bg-white p-5 dark:border-purple-400/15 dark:bg-[#1E1138]/75">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/15 text-purple-600 dark:text-purple-300">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-purple-300/70">
                    LinkedIn
                  </div>
                  {links.linkedin ? (
                    <a
                      href={links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="truncate text-sm font-semibold text-zinc-900 hover:underline dark:text-zinc-100"
                    >
                      linkedin.com/in/arya-raj-433389264
                    </a>
                  ) : (
                    <span className="font-mono text-xs text-zinc-500">
                      LinkedIn URL Pending Configuration
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200/90 bg-white p-5 dark:border-purple-400/15 dark:bg-[#1E1138]/75">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/15 text-purple-600 dark:text-purple-300">
                  <Github className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-purple-300/70">
                    GitHub
                  </div>
                  <a
                    href={links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-zinc-900 hover:underline dark:text-zinc-100"
                  >
                    github.com/AryaRaj487567
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.05 }}
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-purple-400/15 dark:bg-[#1E1138]/75"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-purple-100"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={handleChange('name')}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  className="w-full rounded-lg border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-purple-500 focus:bg-white focus:outline-none dark:border-purple-400/20 dark:bg-[#150A28] dark:text-zinc-100 dark:placeholder:text-purple-200/40 dark:focus:border-purple-400 dark:focus:bg-[#1A0D31]"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-purple-100"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={handleChange('email')}
                  placeholder="you@company.com"
                  aria-invalid={Boolean(errors.email)}
                  className="w-full rounded-lg border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-purple-500 focus:bg-white focus:outline-none dark:border-purple-400/20 dark:bg-[#150A28] dark:text-zinc-100 dark:placeholder:text-purple-200/40 dark:focus:border-purple-400 dark:focus:bg-[#1A0D31]"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-purple-100"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={handleChange('subject')}
                placeholder="Engineering Role / Project Discussion"
                aria-invalid={Boolean(errors.subject)}
                className="w-full rounded-lg border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-purple-500 focus:bg-white focus:outline-none dark:border-purple-400/20 dark:bg-[#150A28] dark:text-zinc-100 dark:placeholder:text-purple-200/40 dark:focus:border-purple-400 dark:focus:bg-[#1A0D31]"
              />
              {errors.subject && (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.subject}</p>
              )}
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-purple-100"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={form.message}
                onChange={handleChange('message')}
                placeholder="Share context about the role, project, or collaboration..."
                aria-invalid={Boolean(errors.message)}
                className="w-full resize-y rounded-lg border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-purple-500 focus:bg-white focus:outline-none dark:border-purple-400/20 dark:bg-[#150A28] dark:text-zinc-100 dark:placeholder:text-purple-200/40 dark:focus:border-purple-400 dark:focus:bg-[#1A0D31]"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.message}</p>
              )}
            </div>

            {submitState.status === 'success' && (
              <div
                role="status"
                className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-700 dark:text-emerald-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{submitState.message}</span>
              </div>
            )}

            {(submitState.status === 'error' || submitState.status === 'unconfigured') && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-800 dark:text-amber-200"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{submitState.message}</span>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[11px] text-zinc-500 dark:text-purple-200/65">
                {contact.endpoint
                  ? 'Connected to configured mail endpoint'
                  : 'Form endpoint pending configuration'}
              </span>

              <button
                type="submit"
                disabled={submitState.status === 'submitting'}
                className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>
                  {submitState.status === 'submitting' ? 'Sending...' : 'Send Message'}
                </span>
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
