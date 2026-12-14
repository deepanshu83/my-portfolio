'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

type ProjectCardProps = {
  index: number;
  title: string;
  description: string;
  tech: string[];
  github: string;
};

export function ProjectCard({ index, title, description, tech, github }: ProjectCardProps) {
  const shown = tech.slice(0, 4);
  const rest = tech.length - shown.length;

  return (
    <motion.a
      href={github}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group relative grid grid-cols-[auto_1fr_auto] items-start gap-5 border-t border-white/[0.07] py-8 transition-colors last:border-b sm:gap-8 md:grid-cols-[4rem_1.1fr_1fr_auto] md:items-center"
    >
      <span aria-hidden className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-gradient-to-r from-sand/[0.07] via-sand/[0.03] to-transparent transition-transform duration-500 group-hover:scale-y-100" />
      <span className="pt-1 font-mono text-xs text-stone-500 transition group-hover:text-sand md:pt-0">
        {String(index + 1).padStart(2, '0')}
      </span>
      <div>
        <h3 className="text-2xl font-semibold tracking-tight text-cream transition duration-500 group-hover:translate-x-2 sm:text-3xl">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-6 text-stone-400 md:hidden">{description}</p>
      </div>
      <div className="col-span-3 col-start-2 md:col-span-1 md:col-start-auto">
        <p className="hidden text-sm leading-6 text-stone-400 md:block">{description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {shown.map((t) => (
            <span key={t} className="chip text-[11px]">{t}</span>
          ))}
          {rest > 0 ? <span className="chip text-[11px] text-sand">+{rest}</span> : null}
        </div>
      </div>
      <span className="col-start-3 row-start-1 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 text-stone-400 transition duration-500 group-hover:rotate-45 group-hover:border-sand group-hover:bg-sand group-hover:text-ink md:col-start-auto md:row-start-auto">
        <ArrowUpRight className="h-5 w-5" />
      </span>
    </motion.a>
  );
}
