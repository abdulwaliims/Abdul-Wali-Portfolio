import { useState, type FormEvent } from 'react';
import { AlertCircle, ArrowUpRight, Info, Mail, Send } from 'lucide-react';
import { profile } from '@/data/portfolio';
import { ExternalLink } from '@/components/ExternalLink';
import { GithubIcon, LinkedinIcon } from '@/components/Icons';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';

type Values = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;
const empty: Values = { name: '', email: '', subject: '', message: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = 'Please enter your full name.';
  else if (v.name.trim().length < 2) e.name = 'Name should be at least 2 characters.';
  if (!v.email.trim()) e.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address, like name@example.com.';
  if (!v.subject.trim()) e.subject = 'Please add a subject.';
  if (!v.message.trim()) e.message = 'Please write a message.';
  else if (v.message.trim().length < 10) e.message = 'Message should be at least 10 characters.';
  return e;
}

const channels = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, Icon: Mail, external: false },
  { label: 'LinkedIn', value: 'abdul-wali-40a56b385', href: profile.linkedin, Icon: LinkedinIcon, external: true },
  { label: 'GitHub', value: 'abdulwaliims', href: profile.github, Icon: GithubIcon, external: true },
];

export function Contact() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState(false);
  const [validated, setValidated] = useState(false);

  const set = (k: keyof Values) => (e: { target: { value: string } }) => {
    const next = { ...values, [k]: e.target.value };
    setValues(next);
    setValidated(false);
    if (touched) setErrors(validate(next));
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched(true);
    const errs = validate(values);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      document.getElementById(`contact-${first}`)?.focus();
      setValidated(false);
      return;
    }
    // ------------------------------------------------------------------
    // FUTURE EMAILJS INTEGRATION POINT
    // 1. pnpm add @emailjs/browser
    // 2. import emailjs from '@emailjs/browser';
    // 3. await emailjs.send(
    //      import.meta.env.VITE_EMAILJS_SERVICE_ID,
    //      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
    //      { from_name: values.name, reply_to: values.email, subject: values.subject, message: values.message },
    //      { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY },
    //    );
    // 4. Only then show a success message and reset the form.
    // Until connected, nothing is sent and no success is claimed.
    // ------------------------------------------------------------------
    setValidated(true);
  };

  const fieldCls = (k: keyof Values) => `field ${errors[k] ? 'border-red-400/60 focus:border-red-400 focus:ring-red-400/20' : ''}`;
  const err = (k: keyof Values) =>
    errors[k] ? (
      <p id={`contact-${k}-error`} className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300" data-testid={`error-${k}`}>
        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" /> {errors[k]}
      </p>
    ) : null;
  const a11y = (k: keyof Values) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `contact-${k}-error` : undefined });

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden border-t border-line py-24 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/2 h-[420px] w-[820px] max-w-full -translate-x-1/2 rounded-full bg-indigo/15 blur-[130px]" />
      <div className="container-x relative">
        <SectionHeading id="contact-title" index="07" eyebrow="Contact" title="Let's Build Something Together" description="I am open to software engineering internships, Flutter development opportunities, freelance projects, and collaborations. Feel free to connect with me." />

        <div className="grid gap-8 lg:grid-cols-[1fr_1.35fr] lg:gap-12">
          <Reveal className="flex flex-col gap-3">
            {channels.map(({ label, value, href, Icon, external }) => {
              const inner = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-ink text-cyan transition-colors group-hover:border-cyan/40"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">{label}</span>
                    <span className="block break-all text-fg">{value}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-fg-dim transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan" aria-hidden="true" />
                </>
              );
              const cls = 'group flex items-center gap-4 rounded-2xl border border-line bg-ink-card p-4 transition-all hover:border-indigo/40';
              return external ? (
                <ExternalLink key={label} href={href} className={cls} aria-label={`${label}: ${value} (opens in a new tab)`} data-testid={`link-contact-${label.toLowerCase()}`}>{inner}</ExternalLink>
              ) : (
                <a key={label} href={href} className={cls} aria-label={`Email ${value}`} data-testid={`link-contact-${label.toLowerCase()}`}>{inner}</a>
              );
            })}
            <p className="mt-2 text-sm text-fg-muted">Based in {profile.location}. Open to remote and on-site opportunities.</p>
          </Reveal>

          <Reveal delay={0.08}>
            <form noValidate onSubmit={onSubmit} className="card glass p-6 md:p-8" aria-describedby="form-notice" data-testid="form-contact">
              <div id="form-notice" className="mb-6 flex items-start gap-2.5 rounded-xl border border-cyan/25 bg-cyan/[0.06] px-4 py-3 text-sm text-fg" data-testid="text-form-notice">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                Form is not yet connected to an email service.
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-sm text-fg">Full Name</label>
                  <input id="contact-name" autoComplete="name" value={values.name} onChange={set('name')} className={fieldCls('name')} placeholder="Your full name" {...a11y('name')} data-testid="input-name" />
                  {err('name')}
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-sm text-fg">Email Address</label>
                  <input id="contact-email" type="email" autoComplete="email" value={values.email} onChange={set('email')} className={fieldCls('email')} placeholder="you@example.com" {...a11y('email')} data-testid="input-email" />
                  {err('email')}
                </div>
              </div>
              <div className="mt-5">
                <label htmlFor="contact-subject" className="mb-1.5 block text-sm text-fg">Subject</label>
                <input id="contact-subject" value={values.subject} onChange={set('subject')} className={fieldCls('subject')} placeholder="Internship, project, collaboration..." {...a11y('subject')} data-testid="input-subject" />
                {err('subject')}
              </div>
              <div className="mt-5">
                <label htmlFor="contact-message" className="mb-1.5 block text-sm text-fg">Message</label>
                <textarea id="contact-message" rows={5} value={values.message} onChange={set('message')} className={`${fieldCls('message')} resize-y`} placeholder="Tell me a little about the opportunity." {...a11y('message')} data-testid="input-message" />
                {err('message')}
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button type="submit" className="btn-primary group" data-testid="button-send-message">
                  Send Message <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </button>
                <p role="status" aria-live="polite" className="text-xs text-fg-muted" data-testid="status-form">
                  {validated ? (
                    <>Your message passed validation but was not sent. Please email <a className="text-cyan underline underline-offset-2" href={`mailto:${profile.email}`}>{profile.email}</a> directly.</>
                  ) : touched && Object.keys(errors).length > 0 ? 'Please fix the highlighted fields.' : ''}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
