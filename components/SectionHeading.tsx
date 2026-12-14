import { Reveal } from './Reveal';

type SectionHeadingProps = {
  index: string;
  label: string;
  title: string;
  accent?: string;
  aside?: string;
};

export function SectionHeading({ index, label, title, accent, aside }: SectionHeadingProps) {
  return (
    <Reveal className="mb-12">
      <div className="flex items-center gap-4">
        <span className="font-mono text-xs text-sand">({index})</span>
        <span className="eyebrow text-stone-400">{label}</span>
        <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
      </div>
      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 className="text-4xl font-semibold tracking-tight text-cream sm:text-5xl md:text-6xl">
          {title}{' '}
          {accent ? <span className="font-serif font-normal italic text-sand">{accent}</span> : null}
        </h2>
        {aside ? <p className="max-w-xs text-sm leading-6 text-stone-400 md:text-right">{aside}</p> : null}
      </div>
    </Reveal>
  );
}
