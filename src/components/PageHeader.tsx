/** Plain page banner: a small label above the title, on a light grey band. */
export default function PageHeader({ title, intro, eyebrow = "Basant's Tips" }: { title: string; intro?: string; eyebrow?: string }) {
  return (
    <div className="border-b border-line bg-cream">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">{eyebrow}</p>
        <h1 className="mt-3 text-4xl leading-tight font-bold tracking-tight md:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-muted">{intro}</p>}
      </div>
    </div>
  );
}
