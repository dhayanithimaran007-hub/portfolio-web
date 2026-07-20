import { motion } from 'framer-motion';
import { GraduationCap, Target, Compass, Code2 } from 'lucide-react';
import Section from '../components/Section';

const journey = [
  {
    year: '2025',
    title: 'Started My CSE Journey',
    text: 'Began my Bachelor\'s in Computer Science Engineering with a passion for technology, programming, and innovation. Built strong foundations in C, Python, web development, databases, and problem-solving while exploring different domains in computer science.',
  },
  {
    year: '2026',
    title: 'Diving Deep into AI',
    text: 'Focused on Artificial Intelligence, Machine Learning, Large Language Models, and Cybersecurity. Built AI-powered applications, intelligent chatbots, computer vision projects, and automation tools while actively participating in hackathons and technical events.',
  },
  {
    year: '2027',
    title: 'Becoming an AI Innovator',
    text: 'I will master advanced Artificial Intelligence, Machine Learning, Generative AI, and Cloud Technologies. I will build impactful products, contribute to open-source communities, mentor aspiring developers, and prepare for opportunities at leading global technology companies.',
  },
  {
    year: '2028',
    title: 'Shaping the Future',
    text: 'I will establish myself as an AI Engineer building intelligent products that solve real-world challenges. I will begin turning my vision into reality by creating a globally recognized AI and Cybersecurity company dedicated to innovation, security, and the future of technology.',
  },
];

const education = [
  {
    period: '2025 – 2029',
    title: 'B.E. Computer Science Engineering',
    org: 'Rajalakshmi Engineering College',
    text: 'Pursuing a Bachelor\'s degree in Computer Science Engineering with a strong focus on Artificial Intelligence, Machine Learning, Cybersecurity, Full-Stack Development, and Software Engineering. Continuously building real-world projects, participating in hackathons, and expanding my technical expertise.',
  },
];

const goals = [
  {
    icon: Code2,
    title: 'Engineer at Scale',
    text: 'Join a product-driven team building intelligent systems used by millions.',
  },
  {
    icon: Compass,
    title: 'AI + Security Hybrid',
    text: 'Specialize at the intersection of applied AI and adversarial security research.',
  },
  {
    icon: Target,
    title: 'Open Source Impact',
    text: 'Contribute to privacy-first, local-first AI tooling that respects user data.',
  },
];

export default function About() {
  return (
    <Section id="about" className="section-pad">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <span className="eyebrow">About Me</span>
          <h2 className="mt-5 font-display text-4xl font-bold sm:text-5xl">
            The story behind the <span className="gradient-accent">code</span>
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-strong rounded-3xl p-8 lg:col-span-2"
          >
            <h3 className="font-display text-2xl font-semibold text-white">Professional Biography</h3>
            <div className="mt-4 space-y-4 text-slate-400 leading-relaxed">
              <p>
                I&apos;m a Computer Science Engineering student who lives at the intersection of
                <span className="text-accent-300"> artificial intelligence</span>,
                <span className="text-cyan-300"> cybersecurity</span>, and
                <span className="text-accent-300"> full-stack engineering</span>. I care deeply about
                building software that&apos;s not just functional, but private, secure, and genuinely
                delightful to use.
              </p>
              <p>
                My work spans AI-powered invoice fraud detection, a privacy-first chatbot running Llama 3
                locally via Ollama, and a complete school management platform on React + Supabase. I treat
                every project as a product: real users, real constraints, real polish.
              </p>
              <p>
                When I&apos;m not shipping, I&apos;m sharing what I learn with a 1,000+ professional network
                on LinkedIn and competing in hackathons that push me to build fast under pressure.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass rounded-3xl p-8"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-500/15 text-accent-300">
                <Target className="h-5 w-5" />
              </span>
              <h3 className="font-display text-xl font-semibold text-white">Career Goals</h3>
            </div>
            <div className="mt-6 space-y-5">
              {goals.map((g) => (
                <div key={g.title} className="flex gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-accent-300">
                    <g.icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-medium text-white">{g.title}</p>
                    <p className="text-sm text-slate-400">{g.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl p-8"
          >
            <h3 className="font-display text-2xl font-semibold text-white">My Journey</h3>
            <div className="mt-6 space-y-6">
              {journey.map((j, i) => (
                <div key={j.year} className="relative flex gap-5">
                  <div className="flex flex-col items-center">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-accent-500 to-cyan-400 text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    {i < journey.length - 1 && (
                      <span className="mt-1 h-full w-px flex-1 bg-gradient-to-b from-accent-400/40 to-transparent" />
                    )}
                  </div>
                  <div className="pb-2">
                    <p className="font-mono text-xs text-accent-300">{j.year}</p>
                    <p className="font-display text-lg font-semibold text-white">{j.title}</p>
                    <p
                      className="mt-1 text-sm text-slate-400"
                      dangerouslySetInnerHTML={{ __html: j.text }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass rounded-3xl p-8"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-500/15 text-accent-300">
                <GraduationCap className="h-5 w-5" />
              </span>
              <h3 className="font-display text-xl font-semibold text-white">Education</h3>
            </div>
            <div className="mt-6 space-y-6">
              {education.map((e) => (
                <div
                  key={e.title}
                  className="rounded-2xl border border-white/5 bg-white/[0.02] p-5"
                >
                  <span className="inline-block rounded-full bg-accent-500/10 px-3 py-1 font-mono text-xs text-accent-300">
                    {e.period}
                  </span>
                  <p className="mt-3 font-display text-lg font-semibold text-white">{e.title}</p>
                  <p className="text-sm text-accent-300/80">{e.org}</p>
                  <p className="mt-2 text-sm text-slate-400">{e.text}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
