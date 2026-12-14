import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Mail, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/ageraData';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitStatus =
  | 'idle'
  | 'submitting'
  | 'sent'
  | 'fallback_ready'
  | 'error';

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please provide a brief subject.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }
  return errors;
}

function InstagramIcon({ className = 'size-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function GitHubIcon({ className = 'size-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<keyof FormValues, boolean>>({
    name: false,
    email: false,
    subject: false,
    message: false,
  });
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[AGERA S] ${values.subject.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    );
    return `mailto:${SITE_CONFIG.contactEmail}?subject=${subject}&body=${body}`;
  };

  const handleFieldChange = (field: keyof FormValues, nextValue: string) => {
    const updated = { ...values, [field]: nextValue };
    setValues(updated);
    if (touched[field]) {
      setErrors(validateForm(updated));
    }
    if (status === 'error') {
      setStatus('idle');
      setErrorMessage('');
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validateForm(values));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });
    const nextErrors = validateForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // Documented email fallback when no backend endpoint is configured
    if (!SITE_CONFIG.contactEndpoint) {
      setStatus('fallback_ready');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');
    try {
      const response = await fetch(SITE_CONFIG.contactEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setStatus('sent');
      setValues(INITIAL_VALUES);
      setTouched({ name: false, email: false, subject: false, message: false });
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Unable to send your message right now. Please try again or use direct email.'
      );
    }
  };

  const handleCopyMessage = async () => {
    const formatted = `To: ${SITE_CONFIG.contactEmail}\nFrom: ${values.name} <${values.email}>\nSubject: ${values.subject}\n\n${values.message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const inputBaseClass =
    'w-full bg-transparent border-b border-white/25 py-3 text-sm sm:text-base text-white placeholder:text-neutral-500 focus:outline-none focus:border-white focus-visible:ring-1 focus-visible:ring-white/40 transition-colors duration-200';

  return (
    <section
      id="contact"
      aria-label="Contact and Footer"
      className="relative z-20 min-h-dvh flex flex-col justify-between pt-28 pb-10 px-6 sm:px-10 lg:px-16 text-white"
    >
      {/* Subtle scrim keeps form inputs crisp over the recessed 3D vehicle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-radial from-black/55 via-black/35 to-transparent"
      />

      <div
        data-reveal-group
        className="relative z-10 mx-auto my-auto w-full max-w-2xl"
      >
        <div className="text-center">
          <p
            data-reveal="decoration"
            className="text-[11px] font-medium tracking-[0.28em] uppercase text-neutral-400 mb-4"
          >
            PRIVATE INQUIRIES
          </p>

          <h2
            data-reveal="lead"
            className="font-display-optical text-3xl sm:text-4xl lg:text-5xl uppercase text-white"
          >
            LET&apos;S CONNECT.
          </h2>

          <p
            data-reveal="support"
            className="font-body-optical mt-4 text-base sm:text-lg text-neutral-300"
          >
            Have a question or an idea? Get in touch.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-10 space-y-6"
          aria-describedby="contact-form-status"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-[11px] font-medium tracking-[0.22em] uppercase text-neutral-400"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Mikael Lindqvist"
                value={values.name}
                onChange={(e) => handleFieldChange('name', e.target.value)}
                onBlur={() => handleBlur('name')}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                disabled={status === 'submitting'}
                className={inputBaseClass}
              />
              {errors.name && (
                <p
                  id="contact-name-error"
                  className="mt-1.5 text-xs text-neutral-300"
                >
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-[11px] font-medium tracking-[0.22em] uppercase text-neutral-400"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="mikael@studio.se"
                value={values.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                onBlur={() => handleBlur('email')}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? 'contact-email-error' : undefined
                }
                disabled={status === 'submitting'}
                className={inputBaseClass}
              />
              {errors.email && (
                <p
                  id="contact-email-error"
                  className="mt-1.5 text-xs text-neutral-300"
                >
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="block text-[11px] font-medium tracking-[0.22em] uppercase text-neutral-400"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              placeholder="Private specification inquiry"
              value={values.subject}
              onChange={(e) => handleFieldChange('subject', e.target.value)}
              onBlur={() => handleBlur('subject')}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={
                errors.subject ? 'contact-subject-error' : undefined
              }
              disabled={status === 'submitting'}
              className={inputBaseClass}
            />
            {errors.subject && (
              <p
                id="contact-subject-error"
                className="mt-1.5 text-xs text-neutral-300"
              >
                {errors.subject}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-[11px] font-medium tracking-[0.22em] uppercase text-neutral-400"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={3}
              placeholder="Share details about your inquiry or project..."
              value={values.message}
              onChange={(e) => handleFieldChange('message', e.target.value)}
              onBlur={() => handleBlur('message')}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={
                errors.message ? 'contact-message-error' : undefined
              }
              disabled={status === 'submitting'}
              className={`${inputBaseClass} resize-none`}
            />
            {errors.message && (
              <p
                id="contact-message-error"
                className="mt-1.5 text-xs text-neutral-300"
              >
                {errors.message}
              </p>
            )}
          </div>

          <div className="pt-2 flex flex-col items-center gap-4">
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="tactile-press w-full sm:w-auto min-w-[220px] px-8 py-3.5 rounded-full bg-white text-neutral-950 text-xs font-semibold tracking-[0.24em] uppercase hover:bg-neutral-200 disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black cursor-pointer"
            >
              {status === 'submitting' ? 'SENDING...' : 'SEND MESSAGE'}
            </button>

            {/* Status / feedback region */}
            <div
              id="contact-form-status"
              aria-live="polite"
              className="min-h-[3.5rem] w-full text-center"
            >
              {status === 'sent' && (
                <p className="text-sm text-neutral-200">
                  Message received. Thank you for reaching out.
                </p>
              )}

              {status === 'fallback_ready' && (
                <div className="mt-2 border border-white/15 bg-white/[0.04] px-4 py-3.5 text-left sm:text-center">
                  <p className="text-xs sm:text-sm text-neutral-200">
                    Direct backend credentials are not configured in this
                    environment. Dispatch your validated inquiry via email client
                    or copy the formatted message below.
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={buildMailtoHref()}
                      className="tactile-press inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-1.5 text-[11px] font-medium tracking-[0.18em] uppercase text-white hover:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <Mail className="size-3.5" aria-hidden="true" />
                      <span>Open Email Client</span>
                      <ExternalLink className="size-3" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="tactile-press inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-[11px] font-medium tracking-[0.18em] uppercase text-neutral-300 hover:text-white hover:border-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="size-3.5" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="size-3.5" aria-hidden="true" />
                          <span>Copy Details</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div className="mt-2 flex flex-col items-center gap-2">
                  <p className="text-sm text-neutral-300">{errorMessage}</p>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="tactile-press text-xs tracking-[0.2em] uppercase underline underline-offset-4 text-white cursor-pointer"
                  >
                    Try Again
                  </button>
                </div>
              )}
            </div>
          </div>
        </form>

        {/* Three monochrome social / contact links */}
        <div className="mt-8 pt-8 border-t border-white/15 flex flex-wrap items-center justify-center gap-8 sm:gap-12">
          {SITE_CONFIG.socials.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target={item.id === 'email' ? undefined : '_blank'}
              rel={item.id === 'email' ? undefined : 'noopener noreferrer'}
              className="nav-link-interactive inline-flex items-center gap-2 text-xs font-medium tracking-[0.22em] uppercase text-neutral-300 hover:text-white py-1 px-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {item.id === 'instagram' && <InstagramIcon className="size-4" />}
              {item.id === 'github' && <GitHubIcon className="size-4" />}
              {item.id === 'email' && (
                <Mail className="size-4" aria-hidden="true" />
              )}
              <span>{item.label}</span>
              <ArrowUpRight className="size-3.5 opacity-60" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      {/* Minimal uncluttered footer */}
      <footer className="relative z-10 mt-12 pt-6 border-t border-white/10 mx-auto w-full max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-3 text-neutral-400">
        <span className="font-display-optical text-xs tracking-[0.28em] uppercase text-white">
          AGERA S
        </span>
        <span className="text-xs tracking-[0.08em]">
          © 2026 AGERA S. All rights reserved.
        </span>
      </footer>
    </section>
  );
}
