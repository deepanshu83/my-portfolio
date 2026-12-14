import { ArrowUpRight, GraduationCap, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';

import { AgencySection } from '@/components/AgencySection';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { Navbar } from '@/components/Navbar';
import { ProjectCard } from '@/components/ProjectCard';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { SkillCard } from '@/components/SkillCard';
import { agency, contactInfo, education, experience, projects, skills, socialLinks, softSkills } from '@/lib/content';

const stack = ['Next.js', 'React', 'TypeScript', 'Node.js', 'FastAPI', 'Python', 'Scikit-learn', 'PostgreSQL', 'React Native', 'Tailwind', 'LangChain', 'Docker', 'Power BI', 'SEO'];

// bento spans for the 7 skill groups
const skillSpans = ['md:col-span-2', '', '', 'md:col-span-2', '', '', ''];

export default function Home() {
  return (
    <main className="min-h-screen text-cream">
      <Navbar />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Hero />
      </div>

      {/* tech marquee */}
      <div className="relative -rotate-1 border-y border-white/[0.06] bg-ink-800/60 py-5 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <div className="marquee-slow flex w-max items-center gap-10">
          {[...stack, ...stack].map((s, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap text-2xl font-semibold tracking-tight text-stone-500 sm:text-3xl">
              {i % 3 === 1 ? <span className="font-serif font-normal italic text-sand">{s}</span> : s}
              <span className="text-rust">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* ABOUT */}
        <section id="about" className="pt-32">
          <SectionHeading index="01" label="About" title="Code, craft &" accent="curiosity." />
          <div className="grid gap-4 md:grid-cols-3">
            <Reveal className="md:col-span-2">
              <div className="h-full rounded-3xl border border-white/[0.07] bg-ink-800/80 p-8 sm:p-10">
                <p className="text-2xl leading-relaxed tracking-tight text-cream sm:text-3xl sm:leading-snug">
                  Computer Science undergrad building <span className="font-serif italic text-sand">end-to-end products</span> across
                  full stack, machine learning and data analytics.
                </p>
                <p className="mt-6 leading-8 text-stone-400">
                  I&apos;ve built and deployed production apps with React, Next.js, Node.js, FastAPI, Python, Scikit-learn, PostgreSQL and Power BI —
                  REST APIs, AI-powered web apps, responsive interfaces and cloud deployments. Right now I&apos;m going deeper into DSA, system
                  design, Linux internals and bootloader development.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="flex h-full flex-col rounded-3xl border border-white/[0.07] bg-gradient-to-b from-sand/[0.1] to-ink-800/80 p-8">
                <p className="eyebrow">Current focus</p>
                <ul className="mt-6 space-y-4 text-sm text-stone-300">
                  {['Full stack apps with Next.js & Node', 'Motion-rich, clean interfaces', 'DSA fundamentals', 'Applied AI / ML'].map((f, i) => (
                    <li key={f} className="flex gap-3">
                      <span className="font-mono text-xs text-sand">0{i + 1}</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-2 pt-8">
                  {softSkills.slice(0, 5).map((s) => (
                    <span key={s} className="chip">{s}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* AGENCY */}
        <section id="agency" className="pt-32">
          <SectionHeading index="02" label="Venture" title="My agency," accent="ONLINEAJAO." aside="A digital growth studio I founded and run — websites, apps, SEO and social for real businesses." />
          <AgencySection />
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="pt-32">
          <SectionHeading index="03" label="Experience" title="Where I've" accent="worked." />
          <div className="relative space-y-4 border-l border-white/[0.08] pl-6 sm:pl-10">
            {experience.map((exp, idx) => (
              <Reveal key={exp.title} delay={idx * 0.08}>
                <div className="relative rounded-3xl border border-white/[0.07] bg-ink-800/80 p-7 transition hover:border-sand/30 sm:p-8">
                  <span className="absolute -left-[31px] top-9 h-3 w-3 rounded-full border-2 border-ink bg-sand ring-4 ring-sand/20 sm:-left-[47px]" />
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-2xl font-semibold tracking-tight text-cream">{exp.title}</h3>
                      <p className="mt-1 text-sm text-stone-400">{exp.company}</p>
                    </div>
                    <span className="w-fit rounded-full border border-sand/25 bg-sand/[0.08] px-3 py-1 font-mono text-[11px] text-sand-light">{exp.duration}</span>
                  </div>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-sm leading-6 text-stone-300">
                        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-rust" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="pt-32">
          <SectionHeading index="04" label="Toolkit" title="What I" accent="work with." />
          <div className="grid gap-4 md:grid-cols-3">
            {skills.map((skill, i) => (
              <Reveal key={skill.category} delay={(i % 3) * 0.06} className={skillSpans[i] ?? ''}>
                <SkillCard index={i} category={skill.category} items={skill.items} highlight={skill.category === 'Currently Learning'} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="pt-32">
          <SectionHeading index="05" label="Selected work" title="Things I've" accent="built." aside="From ML models to bootloaders — a mix of shipped products and deep-dive experiments." />
          <div>
            {projects.map((project, i) => (
              <ProjectCard key={project.title} index={i} title={project.title} description={project.description} tech={project.tech} github={project.github} />
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="pt-32">
          <SectionHeading index="06" label="Education" title="Always" accent="learning." />
          {education.map((edu) => (
            <Reveal key={edu.school}>
              <div className="flex flex-col gap-6 rounded-3xl border border-white/[0.07] bg-ink-800/80 p-8 sm:flex-row sm:items-center">
                <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sand to-rust">
                  <GraduationCap className="h-7 w-7 text-ink" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold tracking-tight text-cream">{edu.degree}</h3>
                  <p className="mt-1 text-stone-400">{edu.school}</p>
                  <p className="mt-3 text-sm text-stone-500">{edu.description}</p>
                </div>
                <span className="w-fit rounded-full border border-white/10 px-4 py-1.5 font-mono text-xs text-stone-300">{edu.duration}</span>
              </div>
            </Reveal>
          ))}
        </section>

        {/* CONTACT */}
        <section id="contact" className="pt-32">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/[0.08] bg-ink-800 p-8 sm:p-14">
              <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-rust/30 blur-[120px]" />
              <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-sand/20 blur-[120px]" />
              <div aria-hidden className="agency-grid pointer-events-none absolute inset-0 opacity-50" />

              <div className="relative">
                <p className="eyebrow">(07) Contact</p>
                <h2 className="mt-6 text-5xl font-semibold leading-[0.95] tracking-[-0.03em] text-cream sm:text-7xl md:text-8xl">
                  Let&apos;s build
                  <br />
                  something <span className="font-serif font-normal italic text-sand">remarkable.</span>
                </h2>
                <p className="mt-8 max-w-xl text-lg leading-8 text-stone-400">
                  Open to internships, freelance builds and collaborations. Need a website, app or growth for your business? Let&apos;s talk.
                </p>

                <a
                  href={`mailto:${contactInfo.email}`}
                  className="link-underline mt-10 inline-block break-all text-2xl font-medium tracking-tight text-cream hover:text-sand-light sm:text-4xl"
                >
                  {contactInfo.email}
                </a>

                <div className="mt-10 flex flex-wrap gap-3">
                  <a href={`mailto:${contactInfo.email}`} className="group inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3.5 text-sm font-semibold text-ink shadow-glow hover:bg-sand-light">
                    <Mail className="h-4 w-4" /> Send an email
                  </a>
                  <a href={agency.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-cream hover:border-sand/60">
                    <MessageCircle className="h-4 w-4" /> WhatsApp
                  </a>
                  {socialLinks.slice(0, 2).map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1.5 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-cream hover:border-sand/60">
                      {s.label} <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  ))}
                </div>

                <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/[0.07] pt-8 text-sm text-stone-400">
                  <span className="inline-flex items-center gap-2"><Phone className="h-4 w-4 text-sand" /> {contactInfo.phone}</span>
                  <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-sand" /> {contactInfo.location}</span>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </div>

      <Footer />
    </main>
  );
}
