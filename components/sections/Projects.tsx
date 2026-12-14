'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, BarChart3, Bot, Brain, Cpu, Github, LineChart, ScanSearch, AlarmClock, Home } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { projects } from '@/lib/content';
import { ease } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const icons: Record<string, LucideIcon> = {
  'AI House Price Prediction': Home,
  'RAG Chatbot': Bot,
  'Stock Price Prediction': LineChart,
  'Retail Sales Analytics Dashboard': BarChart3,
  HalluciScan: ScanSearch,
  RepoVision: Github,
  WakeUpIdiot: AlarmClock,
  'Custom x86 Bootloader': Cpu,
};

// warm gradient covers, cycled per card
const covers = [
  'from-[#ff8a5b] via-[#f4a259] to-[#f6d5a7]',
  'from-[#6d5dfc] via-[#9b8cff] to-[#d9d3ff]',
  'from-[#1f9d74] via-[#4cc79c] to-[#c6f0dd]',
  'from-[#e0446a] via-[#f17f8f] to-[#fbd2d7]',
];

type Project = (typeof projects)[number];

function ProjectCard({ project, index, featured }: { project: Project; index: number; featured: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 150, damping: 18 });
  const Icon = icons[project.title] ?? Brain;
  const shown = project.tech.slice(0, featured ? 6 : 4);
  const rest = project.tech.length - shown.length;

  return (
    <motion.a
      ref={ref}
      href={project.github}
      target="_blank"
      rel="noreferrer"
      data-cursor="View"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.08, ease }}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      onMouseLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
      className={`card group relative flex flex-col overflow-hidden p-3 transition-shadow duration-500 hover:shadow-lift ${featured ? 'md:col-span-2 md:flex-row' : ''}`}
    >
      {/* cover */}
      <div
        className={`shine relative flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${covers[index % covers.length]} ${
          featured ? 'h-56 md:h-auto md:w-[46%]' : 'h-44'
        }`}
      >
        <div aria-hidden className="dot-grid absolute inset-0 opacity-40 mix-blend-overlay" />
        <span className="absolute left-4 top-4 font-mono text-xs font-medium text-white/80">{String(index + 1).padStart(2, '0')}</span>
        <motion.div className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-white/25 text-white shadow-xl ring-1 ring-white/40 backdrop-blur-md transition duration-500 group-hover:scale-110 group-hover:-rotate-6">
          <Icon className="h-9 w-9" strokeWidth={1.6} />
        </motion.div>
      </div>

      {/* body */}
      <div className={`flex flex-1 flex-col p-4 ${featured ? 'md:p-8' : ''}`}>
        <div className="flex items-start justify-between gap-4">
          <h3 className={`font-display font-semibold tracking-tight text-fg ${featured ? 'text-3xl' : 'text-xl'}`}>{project.title}</h3>
          <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-line/10 text-muted transition duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
        <p className="mt-3 text-sm leading-6 text-muted">{project.description}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {shown.map((t) => (
            <span key={t} className="chip text-[11px]">
              {t}
            </span>
          ))}
          {rest > 0 ? <span className="chip text-[11px] font-medium text-accent">+{rest}</span> : null}
        </div>
      </div>
    </motion.a>
  );
}

export function Projects() {
  return (
    <section id="projects" className="container-x pt-32">
      <SectionHeading index="02" label="Selected work" title="Things I've" accent="built." aside="From ML models to bootloaders — a mix of shipped products and deep-dive experiments." />
      <div className="grid gap-5 md:grid-cols-3">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} featured={i === 0} />
        ))}
      </div>
    </section>
  );
}
