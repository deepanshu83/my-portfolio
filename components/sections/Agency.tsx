'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { animate, motion, useInView } from 'framer-motion';
import { ArrowUpRight, Code2, MapPin, Megaphone, MessageCircle, Search, Sparkles, type LucideIcon } from 'lucide-react';

import { agency } from '@/lib/content';
import { spotlight } from '../ui/Magnetic';
import { ease, Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

const serviceIcons: Record<string, LucideIcon> = { web: Code2, seo: Search, gbp: MapPin, social: Megaphone };

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: i * 0.08, ease } }),
};

function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : value;
  const hasNumber = Boolean(match);

  useEffect(() => {
    if (!inView || !ref.current || !hasNumber) return;
    const node = ref.current;
    const controls = animate(0, target, {
      duration: 1.6,
      ease: 'easeOut',
      onUpdate: (v) => (node.textContent = `${Math.round(v)}${suffix}`),
    });
    return () => controls.stop();
  }, [inView, target, suffix, hasNumber]);

  return (
    <span ref={ref} className="tabular-nums">
      {hasNumber ? `0${suffix}` : value}
    </span>
  );
}

export function Agency() {
  return (
    <section id="agency" className="container-x pt-32">
      <SectionHeading index="03" label="Venture" title="My agency," accent="ONLINEAJAO." aside="A digital growth studio I founded and run — websites, apps, SEO and social for real businesses." />

      {/* hero card */}
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} variants={fadeUp} className="conic-border rounded-[2rem] p-[1.5px] shadow-lift">
        <div className="relative grid gap-10 overflow-hidden rounded-[calc(2rem-1.5px)] bg-surface p-7 sm:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:p-12">
          <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_30%_30%,black_10%,transparent_65%)]" />
          <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-accent/15 blur-[100px]" />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
              <Sparkles className="h-3.5 w-3.5" /> {agency.eyebrow}
            </span>

            <h3 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-fg sm:text-5xl">
              <span className="tracking-[0.08em]">ONLINE</span>
              <span className="tracking-[0.08em] text-accent">AJAO</span>
              <span className="mt-3 block font-serif text-3xl font-normal italic tracking-normal text-muted sm:text-4xl">{agency.headline}</span>
            </h3>

            <p className="mt-6 max-w-xl text-base leading-8 text-muted">{agency.summary}</p>

            <div className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-line/10 bg-surface-2/70 px-4 py-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-fg text-sm font-bold text-bg">DJ</div>
              <div>
                <p className="text-sm font-semibold text-fg">Deepanshu Jangid</p>
                <p className="text-xs text-muted">{agency.role}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={agency.url} target="_blank" rel="noreferrer" data-cursor="Visit" className="btn-primary group justify-center">
                Visit onlineajao.in
                <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a href={agency.whatsapp} target="_blank" rel="noreferrer" className="btn-ghost justify-center">
                <MessageCircle className="h-4 w-4" /> Free growth audit
              </a>
            </div>
          </div>

          {/* logo showcase */}
          <div className="relative flex items-center justify-center py-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease }}
              className="relative"
            >
              <div aria-hidden className="absolute -inset-6 animate-spin-slow rounded-full border-2 border-dashed border-accent/25" />
              <div className="relative overflow-hidden rounded-[2rem] border border-line/10 bg-white shadow-lift">
                <Image src={agency.logo} alt="ONLINEAJAO logo" width={360} height={360} className="h-60 w-60 object-cover sm:h-72 sm:w-72" />
              </div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-8 top-6 rounded-2xl border border-line/10 bg-surface/95 px-4 py-3 shadow-lift backdrop-blur"
              >
                <p className="font-display text-2xl font-bold text-accent">10+</p>
                <p className="text-[11px] uppercase tracking-widest text-muted">Happy clients</p>
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-5 -right-5 flex items-center gap-2 rounded-2xl border border-line/10 bg-surface/95 px-4 py-3 shadow-lift backdrop-blur"
              >
                <span className="h-2 w-2 animate-pulse rounded-full bg-mint" />
                <p className="text-xs font-medium text-fg">Taking new clients</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* stats */}
      <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
        {agency.stats.map((stat, i) => (
          <motion.div key={stat.label} custom={i} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="card p-6 text-center">
            <p className="font-display text-4xl font-bold text-fg sm:text-5xl">
              <Counter value={stat.value} />
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* services */}
      <div className="mt-16">
        <Reveal className="mb-6 flex items-end justify-between gap-4">
          <h3 className="font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">What we deliver</h3>
          <span className="hidden text-sm text-subtle sm:block">One team. Every channel.</span>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          {agency.services.map((service, i) => {
            const Icon = serviceIcons[service.key] ?? Sparkles;
            return (
              <motion.article
                key={service.key}
                custom={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-40px' }}
                variants={fadeUp}
                onMouseMove={spotlight}
                className="spotlight shine card group relative overflow-hidden p-7 transition duration-500 hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="relative flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent transition duration-500 group-hover:bg-accent group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="font-mono text-xs text-subtle">0{i + 1}</span>
                </div>
                <h4 className="relative mt-6 font-display text-xl font-semibold text-fg">{service.title}</h4>
                <p className="relative mt-3 text-sm leading-7 text-muted">{service.description}</p>
                <div className="relative mt-5 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* selected work */}
      <div className="mt-16">
        <Reveal className="mb-6 flex items-end justify-between gap-4">
          <h3 className="font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">Selected client work</h3>
          <a href={agency.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-medium text-accent">
            View all <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {agency.work.map((item, i) => (
            <motion.div
              key={item.name}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              className="card group relative flex flex-col overflow-hidden p-6 transition duration-500 hover:-translate-y-1 hover:border-accent/40"
            >
              <div aria-hidden className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-accent/0 blur-2xl transition duration-500 group-hover:bg-accent/25" />
              <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-fg font-display text-lg font-black text-bg">
                {item.name.replace(/^The /, '').charAt(0)}
              </div>
              <h4 className="relative mt-5 font-display text-lg font-semibold text-fg">{item.name}</h4>
              <p className="relative mt-1 text-xs uppercase tracking-widest text-subtle">{item.industry}</p>
              <ul className="relative mt-5 space-y-2 text-sm text-muted">
                {item.delivered.map((d) => (
                  <li key={d} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {d}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      {/* process */}
      <div className="card mt-16 p-7 sm:p-10">
        <h3 className="font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">How it works</h3>
        <div className="relative mt-10 grid gap-8 md:grid-cols-4 md:gap-6">
          <motion.div
            aria-hidden
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease }}
            className="absolute left-5 right-5 top-5 hidden h-px origin-left bg-gradient-to-r from-accent via-sand to-accent/0 md:block"
          />
          {agency.process.map((p, i) => (
            <motion.div key={p.step} custom={i + 2} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="relative">
              <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 bg-surface font-mono text-xs font-semibold text-accent">
                {p.step}
              </div>
              <h4 className="mt-4 font-display text-base font-semibold text-fg">{p.title}</h4>
              <p className="mt-2 text-sm leading-6 text-muted">{p.text}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* areas */}
      <div className="mt-6 overflow-hidden rounded-full border border-line/[0.08] bg-surface py-3 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-marquee-fast gap-3">
          {[...agency.areas, ...agency.areas].map((area, i) => (
            <span key={`${area}-${i}`} className="inline-flex items-center gap-2 whitespace-nowrap px-3 text-sm text-muted">
              <MapPin className="h-3.5 w-3.5 text-accent" /> {area}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
