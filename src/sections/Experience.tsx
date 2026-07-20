import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { type LucideIcon, GraduationCap, Code2, Globe, Brain, Trophy } from 'lucide-react';
import { experience, type TimelineItem } from '../data/portfolio';
import Section from '../components/Section';

const categoryMeta: Record<TimelineItem['category'], { icon: LucideIcon; color: string }> = {
  Education: { icon: GraduationCap, color: 'from-blue-500 to-cyan-400' },
  Learning: { icon: Code2, color: 'from-sky-500 to-blue-400' },
  Project: { icon: Globe, color: 'from-violet-500 to-blue-400' },
  Hackathon: { icon: Brain, color: 'from-emerald-500 to-cyan-400' },
  Achievement: { icon: Trophy, color: 'from-amber-500 to-cyan-400' },
};

function TimelineRow({ item, index }: { item: TimelineItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const meta = categoryMeta[item.category];
  const isLeft = index % 2 === 0;

  return (
    <div ref={ref} className="relative flex md:justify-center">
      <div className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-blue-500/40 via-white/10 to-transparent md:left-1/2 md:-translate-x-1/2" />
      <span className="pointer-events-none absolute left-5 top-10 h-4 w-4 -translate-x-1/2 rounded-full bg-blue-500/80 shadow-[0_0_20px_rgba(59,130,246,0.35)] md:left-1/2 md:translate-x-[-50%]" />

      <motion.div
        initial={{ opacity: 0, x: isLeft ? -30 : 30, y: 10 }}
        animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.05 * index }}
        className={`relative w-full md:w-[calc(50%-2rem)] ${
          isLeft ? 'md:mr-auto md:pr-8 md:text-right' : 'md:ml-auto md:pl-8'
        } pl-14 md:pl-0`}
      >
        <div
          className={`absolute top-1 left-5 md:left-auto ${
            isLeft ? 'md:-right-8 md:left-auto' : 'md:-left-8'
          } flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br ${meta.color} text-white shadow-[0_22px_50px_rgba(0,0,0,0.25)] md:translate-x-0`}
        >
          <meta.icon className="h-5 w-5" />
        </div>

        <div className="glass rounded-3xl border border-white/10 p-6 shadow-[0_20px_80px_rgba(15,23,42,0.4)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_28px_100px_rgba(59,130,246,0.25)]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-blue-200 ring-1 ring-blue-500/20">
              {item.year}
            </span>
            <span className="inline-flex rounded-full bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-slate-300 ring-1 ring-white/10">
              {item.category}
            </span>
          </div>

          <h3 className="mt-4 font-display text-xl font-semibold text-white">{item.title}</h3>
          <p className={`mt-4 text-sm leading-relaxed text-slate-300 ${isLeft ? 'md:text-right' : ''}`}>
            {item.description}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default function Experience() {
  return (
    <Section id="experience" className="section-pad">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 text-center">
          <span className="eyebrow">Experience</span>
          <h2 className="mt-5 font-display text-4xl font-bold sm:text-5xl">
            My path so <span className="gradient-accent">far</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            A chronological timeline of education, learning milestones, and key project achievements.
          </p>
        </div>

        <div className="space-y-12 py-4">
          {experience.map((item, i) => (
            <TimelineRow key={`${item.year}-${item.title}`} item={item} index={i} />
          ))}
        </div>
      </div>
    </Section>
  );
}
