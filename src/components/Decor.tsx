/** Decorative shapes for the home banner, drawn in the brand palette. All are hidden from screen readers. */

const PEACH = "#f7c59f";
const ORANGE = "#dd6200";
const DEEP = "#c8441a";

/** Half-circle of thin concentric rings, meant to sit against the left edge of a section. */
export function ConcentricArcs({ className = "" }: { className?: string }) {
  const radii = Array.from({ length: 15 }, (_, i) => 14 + i * 14.3);
  return (
    <svg viewBox="0 0 216 432" width="216" height="432" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="arcs-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={ORANGE} />
          <stop offset="1" stopColor={PEACH} />
        </linearGradient>
      </defs>
      {radii.map((r) => (
        <circle key={r} cx="0" cy="216" r={r} fill="none" stroke="url(#arcs-g)" strokeWidth="1.2" strokeOpacity="0.55" />
      ))}
    </svg>
  );
}

/** A disc made of dots in rings, fading from peach to orange. */
export function DotCircle({ className = "" }: { className?: string }) {
  const dots: { x: number; y: number }[] = [{ x: 190, y: 190 }];
  for (let r = 14; r <= 182; r += 14) {
    const n = Math.round((2 * Math.PI * r) / 14);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 2 * Math.PI + r; // offset each ring a little so the pattern spirals
      dots.push({ x: 190 + r * Math.cos(a), y: 190 + r * Math.sin(a) });
    }
  }
  return (
    <svg viewBox="0 0 380 380" width="380" height="380" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="dots-g" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor={PEACH} />
          <stop offset="1" stopColor={ORANGE} />
        </linearGradient>
      </defs>
      <g fill="url(#dots-g)" fillOpacity="0.6">
        {dots.map((d, i) => (
          <circle key={i} cx={d.x.toFixed(1)} cy={d.y.toFixed(1)} r="3.2" />
        ))}
      </g>
    </svg>
  );
}

/** Portrait cut into an organic blob, with two softer gradient blobs layered behind it. */
export function BlobPortrait({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const back =
    "M58 168C96 78 214 74 300 60C392 45 482 102 486 214C490 300 470 360 488 430C506 500 420 548 330 532C240 516 168 548 92 512C16 476 24 400 30 330C36 260 28 238 58 168Z";
  const middle =
    "M96 120C170 52 262 92 352 84C446 76 494 168 470 262C450 340 478 400 430 462C382 524 300 516 224 520C140 524 70 500 52 420C34 340 62 300 58 238C54 186 60 152 96 120Z";
  const front =
    "M118 110C186 54 268 96 344 104C424 112 462 186 446 266C432 336 456 396 412 452C368 508 292 500 222 502C150 504 92 478 80 404C68 330 94 296 88 238C82 182 76 144 118 110Z";
  return (
    <svg viewBox="0 0 520 560" className={className} role="img" aria-label={alt}>
      <defs>
        <linearGradient id="blob-back" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor={PEACH} stopOpacity="0.7" />
          <stop offset="1" stopColor={ORANGE} stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="blob-mid" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor={PEACH} />
          <stop offset="0.55" stopColor={ORANGE} />
          <stop offset="1" stopColor={DEEP} />
        </linearGradient>
        <clipPath id="blob-photo">
          <path d={front} />
        </clipPath>
      </defs>
      <path d={back} fill="url(#blob-back)" />
      <path d={middle} fill="url(#blob-mid)" />
      <image
        href={src}
        x="60"
        y="40"
        width="410"
        height="480"
        preserveAspectRatio="xMidYMin slice"
        clipPath="url(#blob-photo)"
      />
    </svg>
  );
}

/** A ribbon of dots rising in a wave and fading out, like a soft dotted mesh. */
export function DotWave({ className = "" }: { className?: string }) {
  const cols = 44;
  const rows = 12;
  const dots: { x: number; y: number; r: number; o: number }[] = [];
  for (let u = 0; u < cols; u++) {
    const fade = 1 - u / cols;
    for (let v = 0; v < rows; v++) {
      dots.push({
        x: 8 + u * 13.5,
        y: 170 + 70 * Math.sin(u / 8 + v / 7) + v * 9 - u * 2.2,
        r: 0.9 + 1.2 * fade,
        o: 0.05 + 0.28 * fade,
      });
    }
  }
  return (
    <svg viewBox="0 0 600 352" width="600" height="352" className={className} aria-hidden="true" focusable="false">
      <g fill={ORANGE}>
        {dots.map((d, i) => (
          <circle key={i} cx={d.x.toFixed(1)} cy={d.y.toFixed(1)} r={d.r.toFixed(2)} fillOpacity={d.o.toFixed(2)} />
        ))}
      </g>
    </svg>
  );
}
