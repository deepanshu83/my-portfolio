'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';

import { navLinks } from '@/lib/content';
import { useIntroDone } from './ui/Intro';
import { ThemeToggle } from './ui/ThemeToggle';

export function Navbar() {
  const done = useIntroDone();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 40));

  // highlight the section currently in view
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`));
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-accent via-sand to-accent" />
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={done ? { y: 0, opacity: 1 } : undefined}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-4 z-50 px-4"
      >
        <div
          className={`mx-auto flex max-w-5xl items-center justify-between rounded-full border py-2 pl-2 pr-2 backdrop-blur-xl transition-all duration-500 ${
            scrolled ? 'border-line/10 bg-surface/80 shadow-lift' : 'border-transparent bg-surface/40'
          }`}
        >
          <a href="#hero" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-fg font-serif text-lg italic text-bg">dj</span>
            <span className="hidden font-display text-sm font-semibold tracking-tight text-fg sm:block">Deepanshu Jangid</span>
          </a>

          <nav className="hidden items-center lg:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="relative rounded-full px-3.5 py-2 text-[13px] font-medium text-muted transition-colors hover:text-fg">
                {active === link.href ? (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-surface-2" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                ) : null}
                <span className={active === link.href ? 'text-fg' : ''}>{link.label}</span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a href="#contact" className="bg-accent-gradient group hidden items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold text-white transition hover:brightness-110 sm:inline-flex">
              Let&apos;s talk
              <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line/10 text-fg lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle navigation"
              aria-expanded={open}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open ? (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="mx-auto mt-3 max-w-5xl rounded-3xl border border-line/10 bg-surface/95 p-3 shadow-lift backdrop-blur-xl lg:hidden"
            >
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-fg hover:bg-surface-2"
                >
                  <span className="font-display text-lg">{link.label}</span>
                  <span className="font-mono text-xs text-subtle">0{i + 1}</span>
                </motion.a>
              ))}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
