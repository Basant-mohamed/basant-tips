/** Centered page banner with a small label above the title, rounded at the bottom. */
export default function PageHeader({ title, intro, eyebrow = "Basant's Tips" }: { title: string; intro?: string; eyebrow?: string }) {
  return (
    <div className="relative isolate overflow-hidden rounded-b-[3rem] bg-linear-to-br from-brand to-brand-deep text-white">
      <span aria-hidden="true" className="absolute -top-24 -left-20 -z-10 h-72 w-72 rounded-full bg-white/10" />
      <span aria-hidden="true" className="absolute -right-16 -bottom-28 -z-10 h-80 w-80 rounded-full bg-white/10" />
      <span aria-hidden="true" className="absolute top-10 right-1/4 -z-10 h-6 w-6 rounded-full bg-white/30" />
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-white/80">{eyebrow}</p>
        <h1 className="font-script mt-3 text-5xl leading-tight md:text-7xl">{title}</h1>
        {intro && <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">{intro}</p>}
      </div>
    </div>
  );
}
