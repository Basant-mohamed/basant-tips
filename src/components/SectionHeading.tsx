import type { ReactNode } from "react";

/** Small coloured label above a large title; wrap the word to highlight in <em> (see `highlight`). */
export default function SectionHeading({
  eyebrow,
  title,
  text,
  center = false,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: string;
  center?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : ""}>
      {eyebrow && <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">{eyebrow}</p>}
      <Tag className="mt-3 text-3xl font-bold leading-tight tracking-tight md:text-4xl">{title}</Tag>
      {text && <p className="mt-4 text-lg text-muted">{text}</p>}
    </div>
  );
}

/** Rich-text tag map for next-intl: `t.rich("key", highlight)` turns <em>word</em> into a gradient word. */
export const highlight = {
  em: (chunks: ReactNode) => <em className="highlight">{chunks}</em>,
};
