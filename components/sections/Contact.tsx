'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';

import { agency, contactInfo, socialLinks } from '@/lib/content';
import { Magnetic } from '../ui/Magnetic';
import { Reveal, SplitWords } from '../ui/Reveal';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <section id="contact" className="container-x pt-32">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-fg p-8 text-bg shadow-lift sm:p-14">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 animate-blob rounded-full bg-accent/50 blur-[120px]" />
          <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-10 h-80 w-80 animate-blob rounded-full bg-sand/30 blur-[120px] [animation-delay:-8s]" />

          {/* spinning badge */}
          <a
            href={`mailto:${contactInfo.email}`}
            data-cursor="Say hi"
            aria-label="Email me"
            className="group absolute right-10 top-10 hidden h-36 w-36 items-center justify-center lg:flex"
          >
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow fill-current text-bg/70">
              <defs>
                <path id="badge-circle" d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
              </defs>
              <text className="font-mono text-[9px] uppercase">
                <textPath href="#badge-circle" textLength="249" lengthAdjust="spacing">
                  Open to work • Let&apos;s talk •
                </textPath>
              </text>
            </svg>
            <span className="bg-accent-gradient flex h-14 w-14 items-center justify-center rounded-full text-white shadow-glow transition duration-500 group-hover:rotate-45 group-hover:scale-110">
              <ArrowUpRight className="h-6 w-6" />
            </span>
          </a>

          <div className="relative">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-bg/60">(06) Contact</p>
            <h2 className="mt-6 font-display text-5xl font-semibold leading-[0.95] tracking-[-0.04em] sm:text-7xl md:text-8xl">
              <SplitWords text="Let's build" />
              <br />
              <SplitWords text="something" delay={0.1} />{' '}
              <SplitWords text="remarkable." delay={0.2} className="accent-serif" />
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-8 text-bg/70">
              Open to internships, freelance builds and collaborations. Need a website, app or growth for your business? Let&apos;s talk.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a href={`mailto:${contactInfo.email}`} className="link-underline break-all font-display text-2xl font-medium tracking-tight sm:text-4xl">
                {contactInfo.email}
              </a>
              <button
                type="button"
                onClick={copy}
                aria-label="Copy email address"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-bg/20 transition hover:border-accent hover:text-accent"
              >
                <motion.span key={copied ? 'y' : 'n'} initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                  {copied ? <Check className="h-4 w-4 text-mint" /> : <Copy className="h-4 w-4" />}
                </motion.span>
              </button>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Magnetic>
                <a href={`mailto:${contactInfo.email}`} className="bg-accent-gradient inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:brightness-110">
                  <Mail className="h-4 w-4" /> Send an email
                </a>
              </Magnetic>
              <Magnetic>
                <a href={agency.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-bg/20 px-6 py-3.5 text-sm font-semibold transition hover:border-accent hover:text-accent">
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
              </Magnetic>
              {socialLinks.slice(0, 2).map((s) => (
                <Magnetic key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1.5 rounded-full border border-bg/20 px-6 py-3.5 text-sm font-semibold transition hover:border-accent hover:text-accent">
                    {s.label} <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </Magnetic>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-bg/10 pt-8 text-sm text-bg/70">
              <span className="inline-flex items-center gap-2">
                <Phone className="h-4 w-4 text-accent" /> {contactInfo.phone}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent" /> {contactInfo.location}
              </span>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
