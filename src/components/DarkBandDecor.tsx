/**
 * Decoration for the dark sections: wavy edges and a large, faint logo mark (cup, steam and lamp)
 * with a softly glowing lamp. The wave is drawn in the dark color just outside the section, so it fits
 * whatever section is next to it. The section must not clip its overflow.
 */
const WAVE = "M0 40C220 8 420 0 640 18 860 36 1040 58 1240 44 1400 33 1520 14 1600 6V61H0Z";

export function WaveEdge({ position }: { position: "top" | "bottom" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1600 60"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 h-8 w-full text-ink md:h-14 ${
        position === "top" ? "bottom-[calc(100%-3px)] rtl:-scale-x-100" : "top-[calc(100%-3px)] -scale-y-100 rtl:scale-x-[-1]"
      }`}
    >
      <path d={WAVE} fill="currentColor" />
    </svg>
  );
}

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <span className={`logo-mark absolute ${className}`}>
        <span className="logo-mark-glow" />
        <span className="cup-icon logo-mark-cup" />
      </span>
    </span>
  );
}
