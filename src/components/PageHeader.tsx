export default function PageHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="bg-gradient-to-br from-brand to-brand-deep text-white">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <h1 className="text-3xl font-extrabold md:text-5xl">{title}</h1>
        {intro && <p className="mt-3 max-w-2xl text-lg text-white/90">{intro}</p>}
      </div>
    </div>
  );
}
