import type { ReactNode } from "react";

/** The coffee cup with the idea lamp from the logo, drawn in the color of the text around it. */
export default function CupIcon({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`cup-icon ${className}`} />;
}

/**
 * Text with the cup on its left: before the text in English, after it in Arabic
 * (where the end of the line is the left side).
 */
export function WithCup({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <>
      <CupIcon className={`cup-start ${className}`} />
      {children}
      <CupIcon className={`cup-end ${className}`} />
    </>
  );
}
