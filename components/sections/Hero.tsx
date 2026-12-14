'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, MapPin } from 'lucide-react';

import { agency, contactInfo, projects, socialLinks } from '@/lib/content';
import { useIntroDone } from '../ui/Intro';
import { Magnetic } from '../ui/Magnetic';
import { ease } from '../ui/Reveal';

const roles = ['Full stack developer', 'ML researcher @ BITS Pilani', 'Founder, ONLINEAJAO', 'CS undergrad'];
const glyphs = '!<>-_\\/[]{}—=+*^?#01';

/** Cycles through roles, decoding each one from random glyphs. */
function ScrambleRole() {
  const [i, setI] = useState(0);
  const [text, setText] = useState(roles[0]);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % roles.length), 2800);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const target = roles[i];
    let frame = 0;
    const id = setInterval(() => {
      frame++;
      const revealed = Math.floor(frame / 1.6);
      setText(
        target
          .split('')
          .map((c, k) => (k < revealed || c === ' ' ? c : glyphs[Math.floor(Math.random() * glyphs.length)]))
          .join(''),
      );
      if (revealed >= target.length) clearInterval(id);
    }, 32);
    return () => clearInterval(id);
  }, [i]);

  return <span className="whitespace-nowrap font-mono text-[0.95em] font-medium text-accent">{text}</span>;
}

/** Splits text into letters that rise in with a slight 3D flip. */
function Letters({ text, start, done }: { text: string; start: number; done: boolean }) {
  let n = 0; // running letter index for the stagger
  return (
    <>
      {text.split(/(\s+)/).map((word, w) =>
        /^\s+$/.test(word) ? (
          ' '
        ) : (
          <span key={w} className="inline-block whitespace-nowrap">
            {word.split('').map((c) => {
              const i = n++;
              return (
                <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                  <motion.span
                    className="inline-block origin-bottom transition-colors duration-300 hover:text-accent"
                    initial={{ y: '110%', rotateX: -80 }}
                    animate={done ? { y: '0%', rotateX: 0 } : undefined}
                    transition={{ duration: 0.9, delay: start + i * 0.03, ease }}
                  >
                    {c}
                  </motion.span>
                </span>
              );
            })}
          </span>
        ),
      )}
    </>
  );
}

export function Hero() {
  const done = useIntroDone();
  const show = done ? 'show' : 'hidden';

  const fade = {
    hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
    show: (i: number) => ({ opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, delay: 0.5 + i * 0.12, ease } }),
  };

  // normalised mouse position for the card tilt, pixel position for the spotlight
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useMotionValue(-500);
  const py = useMotionValue(-500);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 120, damping: 18 });
  const blobX = useSpring(useTransform(mx, [-0.5, 0.5], [-40, 40]), { stiffness: 50, damping: 20 });
  const blobY = useSpring(useTransform(my, [-0.5, 0.5], [-30, 30]), { stiffness: 50, damping: 20 });
  const spot = useMotionTemplate`radial-gradient(520px circle at ${px}px ${py}px, rgb(var(--accent) / 0.12), transparent 65%)`;

  return (
    <section
      id="hero"
      className="relative overflow-hidden pb-28 pt-32 sm:pt-40"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
        px.set(e.clientX - r.left);
        py.set(e.clientY - r.top);
      }}
    >
      {/* ambient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <motion.div style={{ x: blobX, y: blobY }} className="absolute inset-0">
          <div className="absolute -left-20 top-10 h-[28rem] w-[28rem] animate-blob rounded-full bg-accent/20 blur-[110px]" />
          <div className="absolute right-0 top-32 h-[26rem] w-[26rem] animate-blob rounded-full bg-accent-2/15 blur-[120px] [animation-delay:-6s]" />
          <div className="absolute bottom-0 left-1/3 h-72 w-72 animate-blob rounded-full bg-sand/20 blur-[100px] [animation-delay:-12s]" />
        </motion.div>
        <motion.div style={{ background: spot }} className="absolute inset-0" />
      </div>

      <div className="container-x grid items-center gap-16 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <motion.div initial="hidden" animate={show} custom={0} variants={fade} className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-mint/25 bg-mint/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest text-mint">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
              </span>
              Available for projects
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-subtle">
              <MapPin className="h-3 w-3" /> {contactInfo.location}
            </span>
          </motion.div>

          <h1 className="mt-8 font-display text-[12.5vw] font-semibold leading-[0.95] tracking-[-0.045em] text-fg [perspective:600px] sm:text-7xl lg:text-[5.6rem]">
            <span className="block">
              <Letters text="I build" start={0.05} done={done} />{' '}
              <span className="inline-block overflow-hidden pb-[0.1em] align-bottom">
                <motion.span
                  className="accent-serif inline-block"
                  initial={{ y: '110%', rotate: 8 }}
                  animate={done ? { y: '0%', rotate: 0 } : undefined}
                  transition={{ duration: 1, delay: 0.3, ease }}
                >
                  products
                </motion.span>
              </span>
            </span>
            <span className="block">
              <Letters text="that help" start={0.35} done={done} />
            </span>
            <span className="block">
              <Letters text="businesses grow" start={0.55} done={done} />
              <motion.span
                className="inline-block origin-bottom pb-[0.08em] align-bottom text-accent"
                initial={{ scale: 0 }}
                animate={done ? { scale: 1 } : undefined}
                transition={{ type: 'spring', stiffness: 400, damping: 12, delay: 1.1 }}
              >
                .
              </motion.span>
            </span>
          </h1>

          <motion.p initial="hidden" animate={show} custom={2} variants={fade} className="mt-8 max-w-xl text-lg leading-8 text-muted">
            Hi, I&apos;m <span className="font-semibold text-fg">Deepanshu Jangid</span> — <ScrambleRole />
            <br />
            Studying CS at BKBIET Pilani and running{' '}
            <a href="#agency" className="link-underline font-medium text-fg">
              ONLINEAJAO
            </a>
            , a digital growth studio serving 10+ clients.
          </motion.p>

          <motion.div initial="hidden" animate={show} custom={3} variants={fade} className="mt-10 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href="#projects" className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-fg px-6 py-3.5 text-sm font-semibold text-bg shadow-glow">
                <span className="bg-accent-gradient absolute inset-0 translate-y-full rounded-full transition-transform duration-500 ease-out group-hover:translate-y-0" />
                <span className="relative">See my work</span>
                <ArrowDownRight className="relative h-4 w-4 transition group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" className="btn-ghost">
                Get in touch
              </a>
            </Magnetic>
            <div className="flex gap-2">
              {[
                { href: socialLinks[0].href, label: 'GitHub', Icon: Github },
                { href: socialLinks[1].href, label: 'LinkedIn', Icon: Linkedin },
              ].map(({ href, label, Icon }) => (
                <Magnetic key={label} strength={0.4}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-line/10 bg-surface/60 text-muted backdrop-blur transition hover:border-accent hover:text-accent"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </Magnetic>
              ))}
            </div>
          </motion.div>
        </div>

        {/* 3D card stack */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 60, rotate: 6 }}
          animate={done ? { opacity: 1, scale: 1, y: 0, rotate: 0 } : undefined}
          transition={{ duration: 1.2, delay: 0.5, ease }}
          style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
          className="relative mx-auto w-full max-w-sm [transform-style:preserve-3d]"
        >
          {/* back card for depth */}
          <div aria-hidden className="bg-accent-gradient absolute inset-0 translate-x-4 translate-y-4 rotate-3 rounded-[2rem] opacity-30 blur-[2px]" />
          <div className="conic-border relative rounded-[2rem] p-[1.5px] shadow-lift">
            <a href="#agency" data-cursor="Agency" className="shine group relative block overflow-hidden rounded-[calc(2rem-1.5px)] bg-surface p-6">
              <div className="flex items-center gap-4">
                <Image src={agency.logo} alt="ONLINEAJAO logo" width={72} height={72} className="h-16 w-16 rounded-2xl object-cover ring-1 ring-line/10" priority />
                <div className="flex-1">
                  <p className="eyebrow text-[10px] text-accent">Founder</p>
                  <p className="mt-1 font-display text-xl font-bold tracking-[0.06em] text-fg">ONLINEAJAO</p>
                  <p className="text-xs text-muted">Web · Apps · SEO · Social</p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-accent transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-surface-2 p-4">
                  <p className="font-serif text-5xl italic leading-none text-fg">10+</p>
                  <p className="mt-2 text-xs text-muted">clients served</p>
                </div>
                <div className="bg-accent-gradient rounded-2xl p-4 text-white">
                  <p className="font-serif text-5xl italic leading-none">{projects.length}+</p>
                  <p className="mt-2 text-xs text-white/80">projects shipped</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between rounded-2xl border border-dashed border-line/15 px-4 py-3">
                <span className="font-mono text-[11px] uppercase tracking-widest text-subtle">B.Tech CSE</span>
                <span className="font-mono text-[11px] text-fg">’28</span>
              </div>
            </a>
          </div>

          {/* floating chips */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ translateZ: 60 }}
            className="absolute -left-2 -top-6 rounded-2xl border border-line/10 bg-surface/90 px-4 py-2.5 text-sm font-medium text-fg shadow-lift backdrop-blur sm:-left-8"
          >
            ⚡ Next.js · FastAPI
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ translateZ: 80 }}
            className="absolute -bottom-6 -right-2 rounded-2xl border border-line/10 bg-surface/90 px-4 py-2.5 text-sm font-medium text-fg shadow-lift backdrop-blur sm:-right-6"
          >
            🧠 ML Research · BITS Pilani
          </motion.div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={done ? { opacity: 1 } : undefined}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-subtle md:flex"
        aria-label="Scroll to about"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="flex h-9 w-5 justify-center rounded-full border border-line/20 pt-1.5">
          <motion.span animate={{ y: [0, 10, 0] }} transition={{ duration: 1.6, repeat: Infinity }} className="h-1.5 w-1 rounded-full bg-accent" />
        </span>
      </motion.a>
    </section>
  );
}
