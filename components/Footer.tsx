'use client';

import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-line/[0.08]">
      <div className="container-x pt-14">
        <div className="flex flex-col gap-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            Designed &amp; built by <span className="font-medium text-fg">Deepanshu Jangid</span> · Next.js, Tailwind &amp; Framer Motion
          </p>
          <div className="flex items-center gap-6">
            <p>© {new Date().getFullYear()}</p>
            <a href="#hero" className="group inline-flex items-center gap-2 font-medium text-fg hover:text-accent">
              Back to top <ArrowUp className="h-4 w-4 transition group-hover:-translate-y-1" />
            </a>
          </div>
        </div>
      </div>
      {/* giant name: letters rise in, and lift/fill on hover */}
      <p aria-hidden className="text-outline mt-8 flex select-none justify-center whitespace-nowrap font-display text-[15vw] font-black leading-[0.8] tracking-[-0.05em]">
        {'DEEPANSHU'.split('').map((c, i) => (
          <motion.span
            key={i}
            initial={{ y: '60%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block transition-[color,transform] duration-500 hover:-translate-y-[6%] hover:text-accent"
          >
            {c}
          </motion.span>
        ))}
      </p>
    </footer>
  );
}
