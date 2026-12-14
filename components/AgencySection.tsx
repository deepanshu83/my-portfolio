'use client';

import { useEffect, useRef, type MouseEvent } from 'react';
import Image from 'next/image';
import { animate, motion, useInView } from 'framer-motion';
import {
  ArrowUpRight,
  Code2,
  MapPin,
  Megaphone,
  MessageCircle,
  Search,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';

import { agency } from '@/lib/content';

const serviceIcons: Record<string, LucideIcon> = {
  web: Code2,
  seo: Search,
  gbp: MapPin,
  social: Megaphone,
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : value;

  useEffect(() => {
    if (!inView || !ref.current || !match) return;
    const node = ref.current;
    const controls = animate(0, target, {
      duration: 1.4,
      ease: 'easeOut',
      onUpdate: (v) => {
        node.textContent = `${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, target, suffix, match]);

  return (
    <span ref={ref} className="tabular-nums">
      {match ? `0${suffix}` : value}
    </span>
  );
}

function spotlight(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`);
}

export function AgencySection() {
  return (
    <section id="agency" className="relative mt-20">
      {/* warm ambient glows */}
      <div aria-hidden className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-sand/20 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -right-24 top-64 h-72 w-72 rounded-full bg-rust/25 blur-[120px]" />

      {/* Section label */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        variants={fadeUp}
        className="mb-8 flex items-center gap-3"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rust opacity-70" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rust" />
        </span>
        <p className="text-sm uppercase tracking-[0.28em] text-sand-light">My Agency · Founder</p>
      </motion.div>

      {/* Hero card */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        variants={fadeUp}
        className="agency-border relative overflow-hidden rounded-[2rem] p-[1px]"
      >
        <div className="relative grid gap-10 overflow-hidden rounded-[calc(2rem-1px)] bg-[#0d0a08]/95 p-7 sm:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:p-12">
          <div aria-hidden className="agency-grid pointer-events-none absolute inset-0 opacity-40" />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-sand/25 bg-sand/10 px-3 py-1 text-xs font-medium text-sand-light">
              <Sparkles className="h-3.5 w-3.5" /> {agency.eyebrow}
            </span>

            <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-[#fbf6f0] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05]">
              <span className="font-black tracking-[0.12em]">ONLINE</span>
              <span className="font-black tracking-[0.12em] text-sand">AJAO</span>
              <span className="text-rust">.</span>
              <span className="mt-3 block bg-gradient-to-r from-[#fbf6f0] via-sand-light to-sand bg-clip-text text-2xl font-semibold tracking-tight text-transparent sm:text-3xl">
                {agency.headline}
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-stone-300">{agency.summary}</p>

            <div className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.03] px-4 py-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-sand to-rust text-sm font-bold text-white">
                DJ
              </div>
              <div>
                <p className="text-sm font-semibold text-stone-100">Deepanshu Jangid</p>
                <p className="text-xs text-stone-400">{agency.role}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={agency.url}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sand to-[#d4b98c] px-6 py-3 text-sm font-semibold text-[#1a120b] shadow-[0_10px_40px_-10px_rgba(194,165,119,0.7)] hover:brightness-110"
              >
                Visit onlineajao.in
                <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href={agency.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-rust/40 bg-rust/10 px-6 py-3 text-sm font-semibold text-[#f3c9b8] hover:border-rust hover:bg-rust/20"
              >
                <MessageCircle className="h-4 w-4" /> Free growth audit
              </a>
            </div>
          </div>

          {/* Logo showcase */}
          <div className="relative flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div aria-hidden className="agency-ring absolute -inset-3 rounded-[2.2rem] opacity-80 blur-md" />
              <div className="relative overflow-hidden rounded-[2rem] border border-sand/30 bg-[#fbf6f0] shadow-[0_30px_80px_-20px_rgba(184,64,26,0.45)]">
                <Image
                  src={agency.logo}
                  alt="ONLINEAJAO logo"
                  width={360}
                  height={360}
                  className="h-64 w-64 object-cover sm:h-80 sm:w-80"
                  priority={false}
                />
              </div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-6 top-8 rounded-2xl border border-white/10 bg-[#15100c]/90 px-4 py-3 shadow-xl backdrop-blur"
              >
                <p className="text-2xl font-bold text-sand">10+</p>
                <p className="text-[11px] uppercase tracking-widest text-stone-400">Happy clients</p>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-5 -right-4 flex items-center gap-2 rounded-2xl border border-white/10 bg-[#15100c]/90 px-4 py-3 shadow-xl backdrop-blur"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
                <p className="text-xs font-medium text-stone-200">Taking new clients</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        {agency.stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            custom={i}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.04] to-transparent p-5 text-center"
          >
            <p className="text-3xl font-extrabold text-[#fbf6f0] sm:text-4xl">
              <Counter value={stat.value} />
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-stone-400">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Services */}
      <div className="mt-14">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h3 className="text-2xl font-semibold tracking-tight text-stone-100 sm:text-3xl">What we deliver</h3>
          <span className="hidden text-sm text-stone-500 sm:block">One team. Every channel.</span>
        </div>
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
                className="spotlight group relative overflow-hidden rounded-3xl border border-white/[0.06] bg-[#0f0c0a]/80 p-7 transition duration-300 hover:-translate-y-1 hover:border-sand/30"
              >
                <div className="relative flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sand/25 to-rust/20 ring-1 ring-sand/30">
                    <Icon className="h-6 w-6 text-sand-light" />
                  </div>
                  <span className="font-mono text-xs text-stone-600">0{i + 1}</span>
                </div>
                <h4 className="relative mt-6 text-xl font-semibold text-stone-100">{service.title}</h4>
                <p className="relative mt-3 text-sm leading-7 text-stone-400">{service.description}</p>
                <div className="relative mt-5 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-white/5 bg-white/[0.03] px-3 py-1 text-xs text-stone-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Selected work */}
      <div className="mt-14">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h3 className="text-2xl font-semibold tracking-tight text-stone-100 sm:text-3xl">Selected client work</h3>
          <a href={agency.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm text-sand hover:text-sand-light">
            View all <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {agency.work.map((item, i) => (
            <motion.div
              key={item.name}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/[0.06] bg-gradient-to-br from-[#16110d] to-[#0c0a08] p-6 transition hover:border-rust/40"
            >
              <div aria-hidden className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-rust/0 blur-2xl transition duration-500 group-hover:bg-rust/30" />
              <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-[#fbf6f0] text-lg font-black text-[#1a120b]">
                {item.name.replace(/^The /, '').charAt(0)}
              </div>
              <h4 className="relative mt-5 text-lg font-semibold text-stone-100">{item.name}</h4>
              <p className="relative mt-1 text-xs uppercase tracking-widest text-stone-500">{item.industry}</p>
              <ul className="relative mt-5 space-y-2 text-sm text-stone-300">
                {item.delivered.map((d) => (
                  <li key={d} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-sand" /> {d}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Process */}
      <div className="mt-14 rounded-[2rem] border border-white/[0.06] bg-[#0d0a08]/80 p-7 sm:p-10">
        <h3 className="text-2xl font-semibold tracking-tight text-stone-100 sm:text-3xl">How it works</h3>
        <div className="relative mt-8 grid gap-8 md:grid-cols-4 md:gap-6">
          <div aria-hidden className="absolute left-0 right-0 top-5 hidden h-px bg-gradient-to-r from-sand/0 via-sand/40 to-rust/0 md:block" />
          {agency.process.map((p, i) => (
            <motion.div key={p.step} custom={i} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="relative">
              <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-sand/40 bg-[#1a140f] font-mono text-xs font-semibold text-sand">
                {p.step}
              </div>
              <h4 className="mt-4 text-base font-semibold text-stone-100">{p.title}</h4>
              <p className="mt-2 text-sm leading-6 text-stone-400">{p.text}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Areas marquee */}
      <div className="mt-8 overflow-hidden rounded-full border border-white/[0.06] bg-white/[0.02] py-3 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <div className="marquee flex w-max gap-3">
          {[...agency.areas, ...agency.areas].map((area, i) => (
            <span key={`${area}-${i}`} className="inline-flex items-center gap-2 whitespace-nowrap px-3 text-sm text-stone-400">
              <MapPin className="h-3.5 w-3.5 text-rust" /> {area}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
