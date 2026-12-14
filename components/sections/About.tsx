'use client';

import { GraduationCap, Sparkles } from 'lucide-react';

import { education, softSkills } from '@/lib/content';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { spotlight } from '../ui/Magnetic';

const focus = ['Full stack apps with Next.js & Node', 'Motion-rich, clean interfaces', 'DSA fundamentals', 'ML research at BITS Pilani'];

export function About() {
  const edu = education[0];
  return (
    <section id="about" className="container-x pt-32">
      <SectionHeading index="01" label="About" title="Code, craft &" accent="curiosity." />

      <div className="grid gap-4 md:grid-cols-6">
        <Reveal className="md:col-span-4">
          <div onMouseMove={spotlight} className="spotlight card relative h-full overflow-hidden p-8 sm:p-10">
            <p className="relative font-display text-2xl leading-snug tracking-tight text-fg sm:text-[2rem]">
              Computer Science undergrad building <span className="accent-serif">end-to-end products</span> across full stack, machine learning
              and data analytics.
            </p>
            <p className="relative mt-6 leading-8 text-muted">
              I&apos;ve built and deployed production apps with React, Next.js, Node.js, FastAPI, Python, Scikit-learn, PostgreSQL and Power BI —
              REST APIs, AI-powered web apps, admin panels with payment gateways, secure databases, SEO that ranks, and cloud deployments. Right now I&apos;m going deeper into DSA, system design,
              Linux internals and bootloader development.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-2">
          <div className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-fg p-8 text-bg shadow-lift">
            <div aria-hidden className="absolute -right-16 -top-16 h-48 w-48 animate-spin-slow rounded-full border border-dashed border-bg/20" />
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-bg/60">Current focus</p>
            <ul className="relative mt-6 space-y-4 text-sm">
              {focus.map((f, i) => (
                <li key={f} className="flex gap-3">
                  <span className="font-mono text-xs text-accent">0{i + 1}</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.05} className="md:col-span-3">
          <div className="card flex h-full items-start gap-5 p-7">
            <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-accent text-white shadow-glow">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <p className="eyebrow">Education · {edu.duration}</p>
              <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-fg">{edu.degree}</h3>
              <p className="mt-1 text-sm text-muted">{edu.school}</p>
              <p className="mt-3 text-sm text-subtle">{edu.description}</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="md:col-span-3">
          <div className="card h-full bg-gradient-to-br from-accent-soft/60 to-surface p-7">
            <p className="eyebrow flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-accent" /> How I work
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {softSkills.map((s) => (
                <span key={s} className="rounded-full border border-line/10 bg-surface px-3.5 py-1.5 text-sm text-fg transition hover:-translate-y-0.5 hover:border-accent hover:text-accent">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
