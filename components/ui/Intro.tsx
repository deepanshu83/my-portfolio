'use client';

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, animate, motion } from 'framer-motion';

import { ease } from './Reveal';

const IntroCtx = createContext(true);

/** True once the preloader curtain starts lifting, so the hero can animate in. */
export function useIntroDone() {
  return useContext(IntroCtx);
}

const words = ['Design', 'Build', 'Ship', 'Grow'];

function Preloader({ onDone }: { onDone: () => void }) {
  const [show, setShow] = useState(true);
  const [word, setWord] = useState(0);
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShow(false);
      onDone();
      return;
    }
    document.body.style.overflow = 'hidden';
    const wordTimer = setInterval(() => setWord((w) => Math.min(w + 1, words.length - 1)), 400);
    const controls = animate(0, 100, {
      duration: 1.5,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => {
        if (countRef.current) countRef.current.textContent = String(Math.round(v)).padStart(3, '0');
      },
      onComplete: () => {
        setTimeout(() => {
          setShow(false);
          document.body.style.overflow = '';
          onDone();
        }, 250);
      },
    });
    return () => {
      controls.stop();
      clearInterval(wordTimer);
      document.body.style.overflow = '';
    };
  }, [onDone]);

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          key="preloader"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-fg p-6 text-bg sm:p-10"
        >
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.25em] text-bg/60">
            <span>Deepanshu Jangid</span>
            <span>Portfolio ©{new Date().getFullYear()}</span>
          </div>

          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={words[word]}
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                exit={{ y: '-100%', transition: { duration: 0.14, ease: 'easeIn' } }}
                transition={{ duration: 0.22, ease }}
                className="font-display text-6xl font-semibold tracking-[-0.04em] sm:text-8xl"
              >
                {words[word]}
                <span className="text-accent">.</span>
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="flex items-end justify-between gap-6">
            <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-bg/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.5, ease: [0.65, 0, 0.35, 1] }}
                className="bg-accent-gradient h-full origin-left"
              />
            </div>
            <span ref={countRef} className="font-display text-6xl font-semibold tabular-nums leading-none sm:text-8xl">
              000
            </span>
          </div>

          {/* curved bottom edge while lifting */}
          <svg aria-hidden className="absolute left-0 top-full h-24 w-full fill-fg" viewBox="0 0 100 10" preserveAspectRatio="none">
            <path d="M0 0 Q50 10 100 0 Z" />
          </svg>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function IntroProvider({ children }: { children: ReactNode }) {
  const [done, setDone] = useState(false);
  const finish = useRef(() => setDone(true)).current;
  return (
    <IntroCtx.Provider value={done}>
      <Preloader onDone={finish} />
      {children}
    </IntroCtx.Provider>
  );
}
