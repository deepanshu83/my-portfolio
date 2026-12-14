'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BarChart3, Brain, Code2, Languages, Layout, Server, Sprout, Wrench, type LucideIcon } from 'lucide-react';

import { skills } from '@/lib/content';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const icons: Record<string, LucideIcon> = {
  Languages: Languages,
  Frontend: Layout,
  Backend: Server,
  'AI / Machine Learning': Brain,
  'Data Analytics': BarChart3,
  Tools: Wrench,
  'Currently Learning': Sprout,
};

export function Skills() {
  const [active, setActive] = useState(0);
  const current = skills[active];
  const Icon = icons[current.category] ?? Code2;

  return (
    <section id="skills" className="container-x pt-32">
      <SectionHeading index="05" label="Toolkit" title="What I" accent="work with." aside="Pick a category to explore the stack." />

      <Reveal>
        <div className="card grid overflow-hidden p-2 md:grid-cols-[17rem_1fr]">
          {/* tabs */}
          <div role="tablist" aria-label="Skill categories" className="flex gap-1 overflow-x-auto p-2 md:flex-col md:overflow-visible">
            {skills.map((s, i) => {
              const TabIcon = icons[s.category] ?? Code2;
              const selected = i === active;
              return (
                <button
                  key={s.category}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(i)}
                  className={`relative flex flex-shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                    selected ? 'text-white' : 'text-muted hover:text-fg'
                  }`}
                >
                  {selected ? (
                    <motion.span layoutId="skill-tab" className="absolute inset-0 -z-0 rounded-2xl bg-fg" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                  ) : null}
                  <TabIcon className={`relative h-4 w-4 ${selected ? 'text-accent' : ''}`} />
                  <span className={`relative whitespace-nowrap ${selected ? 'text-bg' : ''}`}>{s.category}</span>
                  <span className={`relative ml-auto hidden font-mono text-[10px] md:inline ${selected ? 'text-bg/60' : 'text-subtle'}`}>{s.items.length}</span>
                </button>
              );
            })}
          </div>

          {/* panel */}
          <div className="relative min-h-[22rem] overflow-hidden rounded-[1.25rem] bg-surface-2/60 p-7 sm:p-10">
            <div aria-hidden className="dot-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
            <AnimatePresence mode="wait">
              <motion.div
                key={current.category}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3 }}
                className="relative"
              >
                <div className="flex items-center gap-4">
                  <motion.div
                    initial={{ rotate: -20, scale: 0.6 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 14 }}
                    className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-white shadow-glow"
                  >
                    <Icon className="h-6 w-6" />
                  </motion.div>
                  <div>
                    <p className="eyebrow">{String(active + 1).padStart(2, '0')} / {String(skills.length).padStart(2, '0')}</p>
                    <h3 className="mt-1 font-display text-3xl font-semibold tracking-tight text-fg">
                      {current.category === 'Currently Learning' ? <span className="accent-serif">{current.category}</span> : current.category}
                    </h3>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-2.5">
                  {current.items.map((item, i) => (
                    <motion.span
                      key={item}
                      initial={{ opacity: 0, scale: 0.8, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ delay: 0.05 + i * 0.035, type: 'spring', stiffness: 300, damping: 20 }}
                      whileHover={{ y: -3 }}
                      className="cursor-default rounded-xl border border-line/10 bg-surface px-4 py-2.5 text-sm font-medium text-fg shadow-card transition-colors hover:border-accent hover:text-accent"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
