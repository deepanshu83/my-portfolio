'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, MapPin } from 'lucide-react';

import { agency, projects, socialLinks } from '@/lib/content';

const ease = [0.22, 1, 0.36, 1] as const;

const line = {
  hidden: { y: '110%' },
  show: (i: number) => ({ y: '0%', transition: { duration: 0.9, delay: 0.1 + i * 0.1, ease } }),
};

const pop = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.5 + i * 0.1, ease } }),
};

export function Hero() {
  return (
    <section id="hero" className="relative pb-16 pt-36 sm:pt-44">
      <motion.div initial="hidden" animate="show" custom={0} variants={pop} className="flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest text-emerald-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Available for projects
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-stone-500">
          <MapPin className="h-3 w-3" /> Rajasthan, India
        </span>
      </motion.div>

      <h1 className="mt-8 text-[13vw] font-semibold leading-[0.92] tracking-[-0.04em] text-cream sm:text-7xl md:text-8xl lg:text-[7.5rem]">
        {[
          <>I build <span className="font-serif font-normal italic text-sand">products</span></>,
          <>that grow</>,
          <>
            businesses<span className="text-rust">.</span>
          </>,
        ].map((content, i) => (
          <span key={i} className="block overflow-hidden pb-2">
            <motion.span className="block" initial="hidden" animate="show" custom={i} variants={line}>
              {content}
            </motion.span>
          </span>
        ))}
      </h1>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <motion.div initial="hidden" animate="show" custom={1} variants={pop}>
          <p className="max-w-xl text-lg leading-8 text-stone-300">
            I&apos;m <span className="text-cream">Deepanshu Jangid</span> — a full-stack developer &amp; ML builder studying CS at BKBIET Pilani,
            and the founder of <a href="#agency" className="link-underline text-sand">ONLINEAJAO</a>, a digital growth studio serving 10+ clients.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3.5 text-sm font-semibold text-ink shadow-glow transition hover:bg-sand-light"
            >
              See my work
              <ArrowDownRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-cream transition hover:border-sand/60 hover:text-sand-light"
            >
              Get in touch
            </a>
            <div className="flex gap-2">
              <a href={socialLinks[0].href} target="_blank" rel="noreferrer" aria-label="GitHub" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 text-stone-300 transition hover:border-sand/50 hover:text-sand">
                <Github className="h-4 w-4" />
              </a>
              <a href={socialLinks[1].href} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 text-stone-300 transition hover:border-sand/50 hover:text-sand">
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* bento mini cards */}
        <div className="grid grid-cols-2 gap-3 sm:w-[26rem]">
          <motion.a
            href="#agency"
            initial="hidden"
            animate="show"
            custom={2}
            variants={pop}
            className="group col-span-2 flex items-center gap-4 rounded-3xl border border-sand/20 bg-gradient-to-br from-sand/[0.12] to-rust/[0.06] p-4 transition hover:border-sand/50"
          >
            <Image src={agency.logo} alt="ONLINEAJAO" width={64} height={64} className="h-14 w-14 rounded-2xl object-cover" />
            <div className="flex-1">
              <p className="eyebrow text-[10px]">Founder</p>
              <p className="mt-1 font-semibold tracking-[0.08em] text-cream">ONLINEAJAO</p>
              <p className="text-xs text-stone-400">Web · Apps · SEO · Social</p>
            </div>
            <ArrowUpRight className="h-5 w-5 text-sand transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </motion.a>
          <motion.div initial="hidden" animate="show" custom={3} variants={pop} className="rounded-3xl border border-white/[0.07] bg-ink-800/80 p-5">
            <p className="font-serif text-5xl italic text-cream">10+</p>
            <p className="mt-1 text-xs text-stone-400">clients served</p>
          </motion.div>
          <motion.div initial="hidden" animate="show" custom={4} variants={pop} className="rounded-3xl border border-white/[0.07] bg-ink-800/80 p-5">
            <p className="font-serif text-5xl italic text-cream">{projects.length}+</p>
            <p className="mt-1 text-xs text-stone-400">projects shipped</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
