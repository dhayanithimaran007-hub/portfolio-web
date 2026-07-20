import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Mail,
  Github,
  Linkedin,
  Instagram,
  Send,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowUpRight,
} from 'lucide-react';
import Section from '../components/Section';
import { supabase } from '../lib/supabase';
import { navItems } from '../data/portfolio';

type Status = 'idle' | 'loading' | 'success' | 'error';

type Toast = { type: 'success' | 'error'; message: string };

const socials = [
  { icon: Github, label: 'GitHub', href: 'https://github.com/dhayanithimaran007-hub', color: 'hover:text-white' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/dhayanithimaran/', color: 'hover:text-cyan-300' },
  { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/ft.dhayanithi/?hl=en', color: 'hover:text-pink-400' },
  { icon: Mail, label: 'Email', href: 'mailto:dhayanithimaran.14@gmail.com', color: 'hover:text-accent-300' },
];

const emailRegex = /^\S+@\S+\.\S+$/;

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [toast, setToast] = useState<Toast | null>(null);

  const showToast = (type: Toast['type'], message: string) => {
    setToast({ type, message });
    window.setTimeout(() => setToast(null), 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.subject.trim() ||
      !form.message.trim()
    ) {
      const message = 'Please complete all fields before sending.';
      setStatus('error');
      setError(message);
      showToast('error', message);
      return;
    }

    if (!emailRegex.test(form.email)) {
      const message = 'Please enter a valid email address.';
      setStatus('error');
      setError(message);
      showToast('error', message);
      return;
    }

    setStatus('loading');
    setError('');
    setToast(null);

    const { error: insertError } = await supabase.from('contact_messages').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    });

    if (insertError) {
      setStatus('error');
      const message = insertError.message || 'Something went wrong. Please try again.';
      setError(message);
      showToast('error', message);
      return;
    }

    setStatus('success');
    setForm({ name: '', email: '', subject: '', message: '' });
    showToast('success', 'Message sent! I will get back to you soon.');

    setTimeout(() => setStatus('idle'), 5000);
  };

  const inputClass =
    'w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-all focus:border-accent-400/60 focus:bg-white/[0.05] focus:outline-none focus:ring-2 focus:ring-accent-500/20';

  return (
    <Section id="contact" className="section-pad">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <span className="eyebrow">Contact</span>
          <h2 className="mt-5 font-display text-4xl font-bold sm:text-5xl">
            Let&apos;s build something <span className="gradient-accent">together</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            Have a project, opportunity, or idea? Drop a message and I&apos;ll get back to you.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-strong rounded-3xl p-8"
          >
            <h3 className="font-display text-2xl font-semibold text-white">Get in touch</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Open to internships, collaborations on AI & security projects, and freelance work.
            </p>

            <div className="mt-6 space-y-4">
              <a
                href="mailto:dhayanithimaran.14@gmail.com"
                className="flex items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.02] p-4 transition-all hover:border-accent-400/30"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-500/15 text-accent-300">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs text-slate-500">Email</p>
                  <p className="text-sm text-white">dhayanithimaran.14@gmail.com</p>
                </div>
              </a>

              <div className="flex items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.02] p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-500/15 text-accent-300">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs text-slate-500">Location</p>
                  <p className="text-sm text-white">India · Available remotely</p>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <p className="mb-3 text-xs uppercase tracking-widest text-slate-500">Follow me</p>
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, label, href, color }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={`flex h-11 w-11 items-center justify-center rounded-xl glass text-slate-300 transition-all hover:-translate-y-1 ${color}`}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass rounded-3xl p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-400" htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-400" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-medium text-slate-400" htmlFor="subject">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                required
                value={form.subject}
                onChange={handleChange}
                className={inputClass}
                placeholder="What's this about?"
              />
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-medium text-slate-400" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                className={`${inputClass} resize-none`}
                placeholder="Tell me about your project or opportunity..."
              />
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Send Message
                </>
              )}
            </button>

            {status === 'success' && (
              <motion.div
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300"
              >
                <CheckCircle2 className="h-4 w-4" />
                Message sent! I&apos;ll get back to you soon.
              </motion.div>
            )}

            {status === 'error' && (
              <motion.div
                role="status"
                aria-live="assertive"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300"
              >
                <AlertCircle className="h-4 w-4" />
                {error}
              </motion.div>
            )}
          </motion.form>
        </div>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className={`pointer-events-auto fixed right-4 bottom-4 z-50 max-w-sm rounded-3xl border border-white/10 bg-slate-950/95 px-5 py-4 shadow-2xl shadow-black/50 backdrop-blur-xl ${
              toast.type === 'success' ? 'text-emerald-200' : 'text-red-200'
            }`}
            role="status"
            aria-live="assertive"
          >
            <div className="flex items-start gap-3">
              {toast.type === 'success' ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-300" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 text-red-300" />
              )}
              <div>
                <p className="text-sm font-semibold text-white capitalize">{toast.type}</p>
                <p className="mt-1 text-sm text-slate-300">{toast.message}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="mx-auto mt-24 max-w-7xl px-6 md:px-10">
        <div className="rounded-3xl glass p-8 md:p-10">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="md:col-span-1">
              <a href="#home" className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent-500 to-cyan-400 font-display text-sm font-bold text-white">
                  DK
                </span>
                <span className="font-display text-base font-semibold text-white">
                  Dhayanithimaran<span className="text-accent-400">.</span>
                </span>
              </a>
              <p className="mt-3 max-w-xs text-sm text-slate-400">
                CS Engineering student building AI, security, and full-stack products with privacy and polish.
              </p>
            </div>

            <div className="md:col-span-1">
              <p className="mb-4 text-xs uppercase tracking-widest text-slate-500">Navigate</p>
              <div className="grid grid-cols-2 gap-2">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="text-sm text-slate-400 transition-colors hover:text-accent-300"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="md:col-span-1">
              <p className="mb-4 text-xs uppercase tracking-widest text-slate-500">Connect</p>
              <div className="space-y-2">
                {socials.map(({ icon: Icon, label, href, color }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-4 py-2.5 text-sm text-slate-300 transition-all hover:border-accent-400/30 ${color}`}
                  >
                    <span className="flex items-center gap-2">
                      <Icon className="h-4 w-4" />
                      {label}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 sm:flex-row">
            <p className="text-xs text-slate-500">
              &copy; {new Date().getFullYear()} Dhayanithimaran K. All rights reserved.
            </p>
            <p className="text-xs text-slate-500">
              Built with <span className="text-accent-300">React</span>,{' '}
              <span className="text-cyan-300">Tailwind</span> &{' '}
              <span className="text-accent-300">Framer Motion</span>
            </p>
          </div>
        </div>
      </footer>
    </Section>
  );
}
