'use client';

import { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';

const stack = ['Next.js', 'React', 'TypeScript', 'Node.js', 'FastAPI', 'Python', 'Scikit-learn', 'PostgreSQL', 'React Native', 'Tailwind', 'LangChain', 'Docker', 'Power BI', 'SEO'];

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

/** A marquee row that speeds up, flips direction and skews with scroll velocity. */
function Row({ items, baseVelocity }: { items: string[]; baseVelocity: number }) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [0, 1000], [0, 5], { clamp: false });
  const skew = useTransform(velocity, [-2500, 2500], [-10, 10]);
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const dir = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let move = dir.current * baseVelocity * (delta / 1000);
    if (factor.get() < 0) dir.current = -1;
    else if (factor.get() > 0) dir.current = 1;
    move += dir.current * move * factor.get();
    baseX.set(baseX.get() + move);
  });

  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <motion.div style={{ x, skewX: skew }} className="flex w-max items-center gap-8 py-1">
        {[...items, ...items].map((s, i) => (
          <span key={i} className="flex items-center gap-8 whitespace-nowrap font-display text-3xl font-semibold tracking-tight text-fg/80 sm:text-5xl">
            {i % 3 === 1 ? <span className="accent-serif">{s}</span> : s}
            <span className="text-xl text-accent sm:text-2xl">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function Marquee() {
  return (
    <div className="relative space-y-3 border-y border-line/[0.08] bg-surface/60 py-8 backdrop-blur">
      <Row items={stack} baseVelocity={-2} />
      <Row items={[...stack].reverse()} baseVelocity={2} />
    </div>
  );
}
