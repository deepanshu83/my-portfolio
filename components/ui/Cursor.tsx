'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * A soft ring that trails the native cursor. It grows over links/buttons and
 * shows a label over elements with data-cursor="Label". Desktop pointers only.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState(false);
  const [label, setLabel] = useState('');
  const [down, setDown] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 450, damping: 35, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 450, damping: 35, mass: 0.5 });

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setEnabled(true);
    let last = { x: -100, y: -100 };
    const update = (el: Element | null) => {
      const target = el?.closest?.('a, button, [data-cursor]');
      setHover(Boolean(target));
      setLabel(target?.getAttribute('data-cursor') ?? '');
    };
    const move = (e: MouseEvent) => {
      last = { x: e.clientX, y: e.clientY };
      x.set(e.clientX);
      y.set(e.clientY);
      update(e.target as Element | null);
    };
    // content moves under a still cursor while scrolling, so re-check what it is over
    const scroll = () => update(document.elementFromPoint(last.x, last.y));
    const press = () => setDown(true);
    const release = () => setDown(false);
    window.addEventListener('mousemove', move);
    window.addEventListener('mousedown', press);
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('mouseup', release);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', press);
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('mouseup', release);
    };
  }, [x, y]);

  if (!enabled) return null;

  const size = label ? 84 : hover ? 52 : 26;

  return (
    <motion.div aria-hidden style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[90]">
      <motion.div
        animate={{ width: size, height: size, scale: down ? 0.8 : 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
        className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-colors duration-300 ${
          label
            ? 'bg-accent-gradient border-transparent text-white shadow-glow'
            : hover
              ? 'border-accent bg-accent/10'
              : 'border-fg/40 bg-transparent'
        }`}
      >
        {label ? (
          <motion.span initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} className="font-mono text-[11px] font-medium uppercase tracking-widest">
            {label}
          </motion.span>
        ) : null}
      </motion.div>
    </motion.div>
  );
}
