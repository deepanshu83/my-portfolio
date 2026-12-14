type SkillCardProps = {
  category: string;
  items: string[];
  index: number;
  highlight?: boolean;
  className?: string;
};

export function SkillCard({ category, items, index, highlight, className = '' }: SkillCardProps) {
  return (
    <div
      className={`group relative h-full overflow-hidden rounded-3xl border p-6 transition duration-500 hover:-translate-y-1 ${
        highlight
          ? 'border-rust/30 bg-gradient-to-br from-rust/[0.14] via-ink-800 to-ink-800 hover:border-rust/60'
          : 'border-white/[0.07] bg-ink-800/80 hover:border-sand/30'
      } ${className}`}
    >
      <div className="flex items-start justify-between">
        <span className="font-mono text-[11px] text-stone-500">0{index + 1}</span>
        <span className="font-mono text-[11px] text-stone-500">{items.length} items</span>
      </div>
      <h3 className="mt-8 text-2xl font-semibold tracking-tight text-cream">
        {highlight ? <span className="font-serif font-normal italic text-rust-light">{category}</span> : category}
      </h3>
      <div className="mt-5 flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className="chip transition group-hover:border-white/10">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
