'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

import { Reveal, SplitWords } from './Reveal';

type SectionHeadingProps = {
  index: string;
  label: string;
  title: string;
  accent?: string;
  aside?: string;
};

export function SectionHeading({ index, label, title, accent, aside }: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [90, -90]);
  const lineScale = useTransform(scrollYProgress, [0.15, 0.45], [0, 1]);

  return (
    <div ref={ref} className="relative mb-14">
      {/* giant outlined index drifting behind the heading */}
      <motion.span
        aria-hidden
        style={{ y }}
        className="text-outline pointer-events-none absolute -top-16 right-0 select-none font-display text-[9rem] font-black leading-none tracking-[-0.06em] sm:text-[13rem]"
      >
        {index}
      </motion.span>

      <Reveal className="relative">
        <div className="flex items-center gap-3">
          <span className="flex h-7 items-center rounded-full bg-accent/10 px-2.5 font-mono text-[11px] font-medium text-accent">{index}</span>
          <span className="eyebrow">{label}</span>
          <motion.span style={{ scaleX: lineScale }} className="h-px flex-1 origin-left bg-gradient-to-r from-accent/60 to-transparent" />
        </div>
      </Reveal>
      <div className="relative mt-6 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <h2 className="font-display text-4xl font-semibold tracking-[-0.03em] text-fg sm:text-5xl md:text-6xl">
          <SplitWords text={title} />{' '}
          {accent ? <SplitWords text={accent} delay={0.15} className="accent-serif" /> : null}
        </h2>
        {aside ? (
          <Reveal delay={0.2} className="max-w-xs">
            <p className="text-sm leading-6 text-muted md:text-right">{aside}</p>
          </Reveal>
        ) : null}
      </div>
    </div>
  );
}
