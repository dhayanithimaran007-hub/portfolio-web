import { motion } from 'framer-motion';
import { Download, Mail, Github, Linkedin, Instagram, Sparkles, ArrowDown } from 'lucide-react';
import TypingText from '../components/TypingText';

const stats = [
  { value: '4+', label: 'Projects' },
  { value: '1K+', label: 'Network' },
  { value: '5+', label: 'Skills Domains' },
  { value: '1', label: 'World Record' },
];

export default function Home() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-28 pb-16">
      <div className="absolute inset-0 -z-10 bg-radial-fade" />
      <div className="absolute inset-0 -z-10 bg-grid-pattern bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        <div className="flex flex-col items-start gap-7">
          <motion.span
            className="eyebrow"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Welcome to my portfolio
          </motion.span>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-3"
          >
            <p className="font-mono text-sm text-accent-300">Hi, I&apos;m</p>
            <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-7xl">
              <span className="gradient-text">Dhayanithimaran</span>
              <br />
              <span className="text-white">K</span>
              <span className="text-accent-400">.</span>
            </h1>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg font-medium text-slate-300 sm:text-xl lg:text-2xl"
          >
            <TypingText />
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-xl text-base leading-relaxed text-slate-400 text-balance"
          >
            I build intelligent, secure, and beautifully crafted web experiences.
            From AI-powered detection systems to privacy-first local LLM chatbots,
            I turn complex problems into polished products.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4"
          >
            <a href="#contact" className="btn-primary">
              <Mail className="h-4 w-4" />
              Contact Me
            </a>
            <a href="#" aria-label="Download resume" className="btn-ghost">
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center gap-3"
          >
            {[
              { icon: Github, href: 'https://github.com/dhayanithimaran007-hub', label: 'GitHub', color: 'hover:text-white' },
              { icon: Linkedin, href: 'https://www.linkedin.com/in/dhayanithimaran/', label: 'LinkedIn', color: 'hover:text-cyan-300' },
              { icon: Instagram, href: 'https://www.instagram.com/ft.dhayanithi/?hl=en', label: 'Instagram', color: 'hover:text-pink-400' },
              { icon: Mail, href: 'mailto:dhayanithimaran.14@gmail.com', label: 'Email', color: 'hover:text-accent-300' },
            ].map(({ icon: Icon, href, label, color }) => (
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
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="grid w-full max-w-lg grid-cols-2 gap-4 pt-4 sm:grid-cols-4"
          >
            {stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl px-4 py-3 text-center">
                <div className="font-display text-2xl font-bold gradient-accent">{s.value}</div>
                <div className="mt-1 text-xs uppercase tracking-wider text-slate-500">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="relative aspect-square">
            <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-tr from-accent-600/40 via-cyan-500/20 to-transparent blur-3xl" />

            <motion.div
              className="absolute inset-0 rounded-[2.5rem] border border-white/10"
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            >
              <div className="absolute -top-3 left-1/2 h-6 w-6 -translate-x-1/2 rounded-full bg-gradient-to-br from-accent-400 to-cyan-400 shadow-lg shadow-accent-500/50" />
              <div className="absolute -bottom-3 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-white/40" />
            </motion.div>

            <div className="absolute inset-4 overflow-hidden rounded-[2rem] glass-strong">
              <div className="absolute inset-0 bg-gradient-to-br from-accent-500/10 via-transparent to-cyan-500/10" />
              <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-8 text-center">
                <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-accent-500 to-cyan-400 shadow-2xl shadow-accent-500/40">
                  <img
                    src="/profile_pic.webp"
                    alt="Profile picture"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="space-y-1">
                  <p className="font-display text-xl font-semibold text-white">Dhayanithimaran K</p>
                  <p className="text-sm text-accent-300">CS Engineering Student</p>
                </div>
                <div className="flex flex-wrap justify-center gap-2 pt-2">
                  {['React', 'Python', 'AI', 'Cybersecurity'].map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pointer-events-none absolute inset-0 shimmer-line" />
            </div>

            <motion.div
              className="absolute -left-6 top-12 glass rounded-2xl px-4 py-3"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <p className="text-xs text-slate-400">Currently building</p>
              <p className="font-mono text-sm text-accent-300">AI Chatbots</p>
            </motion.div>

            <motion.div
              className="absolute -right-4 bottom-16 hidden md:block glass rounded-2xl px-4 py-3"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            >
              <p className="text-xs text-slate-400">Focus</p>
              <p className="font-mono text-sm text-cyan-300">Privacy + Security</p>
            </motion.div>
          </div>

          <motion.div
            className="mt-6 flex justify-center md:hidden"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <motion.div
              className="glass rounded-2xl px-4 py-3 w-full max-w-sm"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            >
              <p className="text-xs text-slate-400">Focus</p>
              <p className="font-mono text-sm text-cyan-300">Privacy + Security</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-500 md:flex"
        aria-label="Scroll to about"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.div>
      </motion.a>
    </section>
  );
}
