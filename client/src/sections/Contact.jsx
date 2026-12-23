import { useState } from 'react';
import { motion } from 'framer-motion';
import Section, { reveal } from '../components/Section';
import GlowCard from '../components/GlowCard';
import SocialBar from '../components/SocialBar';
import Magnetic from '../components/Magnetic';
import { MailIcon, PhoneIcon, PinIcon, ArrowIcon } from '../components/icons';
import { api } from '../lib/api';

const EMPTY = { name: '', email: '', subject: '', message: '', website: '' }; // `website` is the hidden honeypot

function Field({ label, id, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-muted">{label}</label>
      {children}
      {error && <p id={`${id}-err`} role="alert" className="mt-1 text-xs text-hot">{error}</p>}
    </div>
  );
}

const inputCls = 'w-full rounded-xl border border-line/20 bg-bg/60 px-4 py-3 text-base outline-none transition placeholder:text-muted/60 focus:border-a1 sm:text-sm';

export default function Contact({ data }) {
  const { profile } = data;
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState({ state: 'idle', message: '', errors: {} });

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'sending', message: '', errors: {} });
    try {
      const res = await api('/messages', { method: 'POST', body: form });
      setStatus({ state: 'sent', message: res.message, errors: {} });
      setForm(EMPTY);
    } catch (err) {
      setStatus({ state: 'error', message: err.errors ? 'Please fix the highlighted fields.' : err.message, errors: err.errors || {} });
    }
  };

  const rows = [
    profile.email && { icon: <MailIcon />, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    profile.phone && { icon: <PhoneIcon />, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
    profile.location && { icon: <PinIcon />, label: 'Location', value: profile.location },
  ].filter(Boolean);

  const err = status.errors;
  return (
    <Section id="contact" index={10} kicker="contact" title="hire --me">
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <motion.div {...reveal(0)} className="space-y-4">
          <p className="text-muted">Have a project, an internship or a role in mind? Send a message and I will reply as soon as I can.</p>
          {rows.map((r) => (
            <GlowCard key={r.label} as={r.href ? 'a' : 'div'} href={r.href} className="flex items-center gap-4 p-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-a1/10 text-a1">{r.icon}</span>
              <span className="min-w-0"><span className="block font-mono text-xs uppercase tracking-wider text-muted">{r.label}</span><span className="block break-words">{r.value}</span></span>
            </GlowCard>
          ))}
          <SocialBar socials={profile.socials} className="pt-2" />
        </motion.div>

        <motion.form {...reveal(1)} onSubmit={submit} noValidate className="panel space-y-4 p-5 sm:p-7" aria-label="Contact form">
          {/* Honeypot: hidden from people, bots fill it in */}
          <div aria-hidden="true" className="absolute -left-[9999px]">
            <label>Website<input tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} /></label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name" id="c-name" error={err.name}>
              <input id="c-name" className={inputCls} value={form.name} onChange={set('name')} autoComplete="name" required aria-invalid={!!err.name} aria-describedby={err.name ? 'c-name-err' : undefined} placeholder="Your name" />
            </Field>
            <Field label="Email" id="c-email" error={err.email}>
              <input id="c-email" type="email" className={inputCls} value={form.email} onChange={set('email')} autoComplete="email" required aria-invalid={!!err.email} aria-describedby={err.email ? 'c-email-err' : undefined} placeholder="you@example.com" />
            </Field>
          </div>
          <Field label="Subject (optional)" id="c-subject" error={err.subject}>
            <input id="c-subject" className={inputCls} value={form.subject} onChange={set('subject')} placeholder="What is this about?" />
          </Field>
          <Field label="Message" id="c-message" error={err.message}>
            <textarea id="c-message" rows={5} className={`${inputCls} resize-y`} value={form.message} onChange={set('message')} required aria-invalid={!!err.message} aria-describedby={err.message ? 'c-message-err' : undefined} placeholder="Tell me a bit about your project or role…" />
          </Field>
          <div className="flex flex-wrap items-center gap-4">
            <Magnetic><button type="submit" disabled={status.state === 'sending'} className="btn-primary disabled:opacity-60">{status.state === 'sending' ? 'Sending…' : <>Send message <ArrowIcon size={16} /></>}</button></Magnetic>
            <p role="status" aria-live="polite" className={`text-sm ${status.state === 'error' ? 'text-hot' : 'text-a1'}`}>{status.message}</p>
          </div>
        </motion.form>
      </div>
    </Section>
  );
}
