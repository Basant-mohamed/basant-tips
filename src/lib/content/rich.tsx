import type { ReactNode } from "react";
import { highlight } from "@/components/SectionHeading";

/** Turns "Make it <em>easier</em>" from the admin panel into text with the highlighted script word. Nothing else is treated as HTML. */
export function withHighlight(value: string): ReactNode[] {
  return value.split(/(<em>[\s\S]*?<\/em>)/g).map((part, i) => {
    const m = part.match(/^<em>([\s\S]*)<\/em>$/);
    return m ? <span key={i}>{highlight.em(m[1])}</span> : part;
  });
}
