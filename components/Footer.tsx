import { ArrowUp } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-5 pt-14 sm:px-8">
        <div className="flex flex-col gap-6 text-sm text-stone-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Designed &amp; built by <span className="text-cream">Deepanshu Jangid</span> · Next.js, Tailwind &amp; Framer Motion
          </p>
          <div className="flex items-center gap-6">
            <p>© {new Date().getFullYear()}</p>
            <a href="#hero" className="inline-flex items-center gap-2 text-cream hover:text-sand">
              Back to top <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <p
        aria-hidden
        className="text-outline pointer-events-none mt-8 select-none whitespace-nowrap text-center text-[15vw] font-black leading-[0.8] tracking-[-0.05em]"
      >
        DEEPANSHU
      </p>
    </footer>
  );
}
