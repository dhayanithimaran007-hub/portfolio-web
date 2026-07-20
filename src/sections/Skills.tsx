import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { skillGroups } from '../data/portfolio';
import Section from '../components/Section';

function SkillCard({
  group,
  index,
}: {
  group: (typeof skillGroups)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      whileHover={{ y: -6 }}
      className="card-3d group relative overflow-hidden rounded-3xl glass p-6"
    >
      <div
        className={`absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${group.accent} opacity-10 blur-2xl transition-opacity duration-500 group-hover:opacity-25`}
      />

      <div className="flex items-center gap-3">
        <span
          className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${group.accent} text-white shadow-lg`}
        >
          <group.icon className="h-5 w-5" />
        </span>
        <div>
          <h3 className="font-display text-lg font-semibold text-white">{group.title}</h3>
          <p className="text-xs text-slate-500">{group.skills.length} skills</p>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {group.skills.map((skill, i) => (
          <div key={skill.name}>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-sm font-medium text-slate-300">{skill.name}</span>
              <span className="font-mono text-xs text-accent-300">{skill.level}%</span>
            </div>
            <div className="relative h-2 overflow-hidden rounded-full bg-white/[0.06]">
              <motion.div
                className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r ${group.accent}`}
                initial={{ width: 0 }}
                animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                transition={{ duration: 1.1, delay: 0.2 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="absolute inset-0 shimmer-line" />
              </motion.div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <Section id="skills" className="section-pad">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <span className="eyebrow">Skills</span>
          <h2 className="mt-5 font-display text-4xl font-bold sm:text-5xl">
            Tools I use to <span className="gradient-accent">build & break</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            A full-stack + AI + security toolkit honed across projects, internships, and hackathons.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <SkillCard key={group.title} group={group} index={i} />
          ))}
        </div>
      </div>
    </Section>
  );
}
