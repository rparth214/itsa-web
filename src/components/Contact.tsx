import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send, CheckCircle2, AlertCircle } from 'lucide-react';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: FormState): Errors {
  const e: Errors = {};
  if (!values.name.trim()) e.name = 'Please enter your name.';
  if (!values.email.trim()) e.email = 'Please enter your email.';
  else if (!emailRe.test(values.email)) e.email = 'Enter a valid email address.';
  if (!values.subject.trim()) e.subject = 'Please add a subject.';
  if (!values.message.trim()) e.message = 'Tell us a little more.';
  else if (values.message.trim().length < 10) e.message = 'Message should be at least 10 characters.';
  return e;
}

export default function Contact() {
  const [values, setValues] = useState<FormState>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);

  const setField = (key: keyof FormState, val: string) => {
    setValues((v) => ({ ...v, [key]: val }));
    if (touched[key]) {
      setErrors(validate({ ...values, [key]: val }));
    }
  };

  const blur = (key: keyof FormState) => {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors(validate(values));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
      setValues({ name: '', email: '', subject: '', message: '' });
      setTouched({});
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-96 w-96 rounded-full bg-bio-500/5 blur-[120px]" aria-hidden />
      <div className="mx-auto max-w-7xl section-pad">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <span className="eyebrow mb-4">
            <Mail className="h-3.5 w-3.5" /> Contact & Register
          </span>
          <h2 className="font-display heading-lg font-600 text-cream">
            Let's <span className="text-gradient">grow</span> something together.
          </h2>
          <p className="mt-5 body-lg text-cream/65">
            Reach out for registrations, sponsorships, or collaborations. We respond within two
            working days.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="glass rounded-2xl p-6 sm:p-8"
          >
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <FloatingInput
                label="Your Name"
                value={values.name}
                onChange={(v) => setField('name', v)}
                onBlur={() => blur('name')}
                error={touched.name ? errors.name : undefined}
              />
              <FloatingInput
                label="Email Address"
                type="email"
                value={values.email}
                onChange={(v) => setField('email', v)}
                onBlur={() => blur('email')}
                error={touched.email ? errors.email : undefined}
              />
              <FloatingInput
                label="Subject"
                value={values.subject}
                onChange={(v) => setField('subject', v)}
                onBlur={() => blur('subject')}
                error={touched.subject ? errors.subject : undefined}
              />
              <FloatingTextarea
                label="Message"
                value={values.message}
                onChange={(v) => setField('message', v)}
                onBlur={() => blur('message')}
                error={touched.message ? errors.message : undefined}
              />

              <button type="submit" className="btn-primary touch-target w-full">
                <Send className="h-4 w-4" />
                Send Message
              </button>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 rounded-xl border border-bio-500/30 bg-bio-500/10 px-4 py-3 text-sm text-bio-200"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Thanks! Your message has been recorded — we'll be in touch.
                </motion.div>
              )}
            </form>
          </motion.div>

          {/* Map + details */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-5"
          >
            <div className="glass rounded-2xl overflow-hidden">
              <iframe
                title="PCCOE Campus Location"
                src="https://www.google.com/maps?q=Pimpri+Chinchwad+College+of+Engineering+Sector+26+Pradhikaran+Nigdi+Pune&output=embed"
                width="100%"
                height="280"
                loading="lazy"
                style={{ border: 0, filter: 'invert(0.92) hue-rotate(120deg) saturate(0.7)' }}
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="glass rounded-2xl p-6 space-y-4">
              <ContactRow icon={MapPin} label="Address" value="PCCOE, Sector 26, Pradhikaran, Nigdi, Pune — 411044" />
              <ContactRow icon={Mail} label="Email" value="itsa.pccoe@pccoepune.org" />
              <ContactRow icon={Phone} label="Phone" value="+91 98765 43210 (Student Council)" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ icon: Icon, label, value }: { icon: typeof Mail; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-bio-500/10 border border-bio-500/20">
        <Icon className="h-4 w-4 text-bio-300" />
      </span>
      <div>
        <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-cream/40">{label}</div>
        <div className="text-sm text-cream/85">{value}</div>
      </div>
    </div>
  );
}

function FloatingInput({
  label,
  value,
  onChange,
  onBlur,
  error,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  error?: string;
  type?: string;
}) {
  return (
    <div className="relative">
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        placeholder=" "
        className={`peer w-full rounded-xl border bg-obsidian-900/50 px-4 pb-2 pt-5 text-sm text-cream outline-none transition-all duration-300 focus:bg-obsidian-900/80 ${
          error
            ? 'border-rose-500/40 focus:border-rose-400'
            : 'border-bio-500/20 focus:border-bio-400/60'
        }`}
      />
      <label className="pointer-events-none absolute left-4 top-4 text-sm text-cream/45 transition-all duration-200 peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-bio-400 peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs">
        {label}
      </label>
      {error && (
        <div className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300">
          <AlertCircle className="h-3 w-3" />
          {error}
        </div>
      )}
    </div>
  );
}

function FloatingTextarea({
  label,
  value,
  onChange,
  onBlur,
  error,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  error?: string;
}) {
  return (
    <div className="relative">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        placeholder=" "
        rows={4}
        className={`peer w-full resize-none rounded-xl border bg-obsidian-900/50 px-4 pb-2 pt-5 text-sm text-cream outline-none transition-all duration-300 focus:bg-obsidian-900/80 ${
          error
            ? 'border-rose-500/40 focus:border-rose-400'
            : 'border-bio-500/20 focus:border-bio-400/60'
        }`}
      />
      <label className="pointer-events-none absolute left-4 top-4 text-sm text-cream/45 transition-all duration-200 peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-bio-400 peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs">
        {label}
      </label>
      {error && (
        <div className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300">
          <AlertCircle className="h-3 w-3" />
          {error}
        </div>
      )}
    </div>
  );
}
