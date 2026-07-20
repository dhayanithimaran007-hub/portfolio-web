import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Github, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/portfolio';
import Section from '../components/Section';

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [transform, setTransform] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const slides = project.images ?? [project.image];

  useEffect(() => {
    if (slides.length <= 1) return;
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 3000);
    return () => window.clearInterval(interval);
  }, [slides.length]);

  const goPrev = () => setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
  const goNext = () => setActiveIndex((current) => (current + 1) % slides.length);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTransform(
      `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateZ(0)`
    );
  };

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="card-3d group relative overflow-hidden rounded-3xl glass-strong"
      style={{ transform }}
      onMouseMove={onMouseMove}
      onMouseLeave={() => setTransform('perspective(1000px) rotateY(0) rotateX(0)')}
    >
      <div className="relative h-52 overflow-hidden rounded-[1.75rem]">
        <div className={`absolute inset-0 bg-gradient-to-br ${project.accent}`} />
        <div className="relative h-full w-full">
          {slides.map((slide, slideIndex) => (
            <img
              key={slide}
              src={slide}
              alt={`${project.title} screenshot ${slideIndex + 1}`}
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                slideIndex === activeIndex ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-transparent to-transparent" />
        </div>

        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white shadow-lg shadow-black/30 transition hover:bg-black/40"
              aria-label="Previous slide"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white shadow-lg shadow-black/30 transition hover:bg-black/40"
              aria-label="Next slide"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-2">
              {slides.map((_, dotIndex) => (
                <button
                  key={dotIndex}
                  type="button"
                  onClick={() => setActiveIndex(dotIndex)}
                  className={`h-2.5 w-2.5 rounded-full transition ${
                    dotIndex === activeIndex ? 'bg-white' : 'bg-white/40'
                  }`}
                  aria-label={`Go to slide ${dotIndex + 1}`}
                />
              ))}
            </div>
          </>
        )}

        <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full glass text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
          <ArrowUpRight className="h-5 w-5" />
        </div>
        <span className="absolute left-4 top-4 rounded-full glass px-3 py-1 text-xs font-medium text-accent-200">
          {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
        </span>
      </div>

      <div className="p-6">
        <h3 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-accent-200">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-3">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent-500 to-cyan-400 px-4 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
          >
            <ExternalLink className="h-4 w-4" />
            Live Demo
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2.5 text-sm font-semibold text-slate-200 transition-all hover:border-accent-400/50 hover:text-white"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <Section id="projects" className="section-pad">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <span className="eyebrow">Projects</span>
          <h2 className="mt-5 font-display text-4xl font-bold sm:text-5xl">
            Things I&apos;ve <span className="gradient-accent">shipped</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            A selection of products spanning AI, full-stack web, and automation.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </Section>
  );
}
