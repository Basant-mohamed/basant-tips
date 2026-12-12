import type { Locale } from "@/i18n/routing";

type L = Record<Locale, string>;

export type Testimonial = {
  /** The student's name as they agreed to have it shown. */
  name: string;
  /** Short line under the name, e.g. "Front-end developer" or "Student, OOP & SOLID course". */
  role: L;
  /** Their words. Keep the original language in both fields if there is no translation. */
  quote: L;
};

/**
 * Real feedback from students only, shared with their permission
 * (for example from Udemy reviews, YouTube comments or LinkedIn recommendations).
 * The home page shows the "What they think" section only when this list has entries.
 *
 * Example entry:
 * {
 *   name: "Ahmed Ali",
 *   role: { ar: "طالب في كورس OOP و SOLID", en: "Student, OOP & SOLID course" },
 *   quote: { ar: "...", en: "..." },
 * },
 */
export const testimonials: Testimonial[] = [];
