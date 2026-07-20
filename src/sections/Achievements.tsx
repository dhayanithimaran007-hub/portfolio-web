import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { achievements } from '../data/portfolio';
import Section from '../components/Section';

function AchievementCard({
  achievement,
  index,
}: {
  achievement: (typeof achievements)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className="card-3d group relative overflow-hidden rounded-3xl glass-strong p-7"
    >
      <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br from-accent-500/20 to-cyan-400/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-40" />

      <div className="relative flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-blue-200 ring-1 ring-blue-500/20">
          {achievement.year}
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-slate-300 ring-1 ring-white/10">
          {achievement.category}
        </div>
      </div>

      <div className="relative mt-5 flex items-start justify-between gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-500 to-cyan-400 text-white shadow-lg shadow-accent-500/30">
          <achievement.icon className="h-6 w-6" />
        </span>
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-accent-200">
          {achievement.metric}
        </span>
      </div>

      <h3 className="mt-6 font-display text-xl font-semibold text-white">{achievement.title}</h3>
      <p className="mt-4 text-sm leading-relaxed text-slate-400">{achievement.description}</p>
    </motion.div>
  );
}

export default function Achievements() {
  return (
    <Section id="achievements" className="section-pad">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <span className="eyebrow">Achievements</span>
          <h2 className="mt-5 font-display text-4xl font-bold sm:text-5xl">
            Milestones worth <span className="gradient-accent">celebrating</span>
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((a, i) => (
            <AchievementCard key={a.title} achievement={a} index={i} />
          ))}
        </div>
      </div>
    </Section>
  );
}
