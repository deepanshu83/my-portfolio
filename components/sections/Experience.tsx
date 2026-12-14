'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

import { experience } from '@/lib/content';
import { ease } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  return (
    <section id="experience" className="container-x pt-32">
      <SectionHeading index="04" label="Experience" title="Where I've" accent="worked." />

      <div ref={ref} className="relative pl-8 sm:pl-14">
        {/* track + scroll-linked fill */}
        <div aria-hidden className="absolute bottom-0 left-[7px] top-0 w-[2px] rounded-full bg-line/10 sm:left-[19px]" />
        <motion.div aria-hidden style={{ scaleY: fill }} className="absolute bottom-0 left-[7px] top-0 w-[2px] origin-top rounded-full bg-gradient-to-b from-accent to-sand sm:left-[19px]" />

        <div className="space-y-6">
          {experience.map((exp, idx) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: idx * 0.08, ease }}
              className="relative"
            >
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.2 }}
                className="absolute -left-[33px] top-9 h-4 w-4 rounded-full border-4 border-bg bg-accent ring-4 ring-accent/20 sm:-left-[45px]"
              />
              <div className="card p-7 transition duration-500 hover:shadow-lift sm:p-9">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-fg">{exp.title}</h3>
                    <p className="mt-1 text-sm text-muted">{exp.company}</p>
                  </div>
                  <span className="w-fit rounded-full bg-accent/10 px-3 py-1 font-mono text-[11px] font-medium text-accent">{exp.duration}</span>
                </div>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {exp.highlights.map((h, i) => (
                    <motion.li
                      key={h}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.25 + i * 0.07 }}
                      className="flex gap-3 rounded-2xl bg-surface-2/60 p-3.5 text-sm leading-6 text-fg/85"
                    >
                      <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                      {h}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
