export default function SectionHeading({
  index,
  label,
  title,
  lead,
}: {
  index: string;
  label: string;
  title: string;
  lead?: string;
}) {
  return (
    <div data-reveal className="max-w-3xl">
      <p className="flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-copper">
        <span className="font-mono text-paper/40">{index}</span>
        <span className="h-px w-8 bg-copper/50" />
        {label}
      </p>
      <h2 className="mt-4 font-display text-4xl font-bold leading-[1.02] tracking-tight text-paper md:text-6xl">{title}</h2>
      {lead && <p className="mt-5 max-w-xl text-lg leading-relaxed text-paper/55">{lead}</p>}
    </div>
  );
}
