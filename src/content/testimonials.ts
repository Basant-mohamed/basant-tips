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

/**
 * Made-up EXAMPLES for testing the layout only. They are never real reviews.
 * They show only when the real list above is empty AND the site is built with
 * SHOW_SAMPLE_TESTIMONIALS=1, and every card then carries an "Example" badge.
 */
export const sampleTestimonials: Testimonial[] = [
  {
    name: "Example student 1",
    role: { ar: "مثال: طالب في كورس OOP و SOLID", en: "Example: student, OOP & SOLID course" },
    quote: {
      ar: "أول مرة أفهم مبادئ SOLID بأمثلة من كود حقيقي. بقيت بشوف المشاكل في الكود بتاعي قبل ما تكبر.",
      en: "The first time SOLID made sense to me, with examples from real code. Now I spot problems in my own code before they grow.",
    },
  },
  {
    name: "Example student 2",
    role: { ar: "مثال: مطور Front-end جونيور", en: "Example: junior front-end developer" },
    quote: {
      ar: "نصيحة الـ useEffect وفرت عليا ساعات debugging. الشرح بسيط ومباشر وبالعربي.",
      en: "The useEffect tip saved me hours of debugging. Clear and direct, and in Arabic.",
    },
  },
  {
    name: "Example student 3",
    role: { ar: "مثال: طالبة بتجهز لإنترفيوهات", en: "Example: student preparing for interviews" },
    quote: {
      ar: "الكورس ساعدني أجاوب أسئلة الـ OOP في الإنترفيو بثقة، مش مجرد تعريفات محفوظة.",
      en: "The course helped me answer OOP interview questions with confidence, not just memorised definitions.",
    },
  },
  {
    name: "Example student 4",
    role: { ar: "مثال: مطور Back-end", en: "Example: back-end developer" },
    quote: {
      ar: "خواطر الليد عن الشغل مع الفريق فرقت معايا جدًا في الـ Code Review.",
      en: "The lead notes on working with a team made a real difference in my code reviews.",
    },
  },
  {
    name: "Example student 5",
    role: { ar: "مثال: متابع على يوتيوب", en: "Example: YouTube subscriber" },
    quote: {
      ar: "فيديوهات قصيرة ومفيدة، بتفرج عليها مع قهوة الصبح",
      en: "Short, useful videos. I watch them with my morning coffee",
    },
  },
];

/**
 * Real quotes (from the admin panel) win. The made-up examples only appear in a test build
 * (SHOW_SAMPLE_TESTIMONIALS=1) while there are no real ones.
 */
export function homeTestimonials(real: Testimonial[]): { quotes: Testimonial[]; samples: boolean } {
  const samples = real.length === 0 && process.env.SHOW_SAMPLE_TESTIMONIALS === "1";
  return { quotes: samples ? sampleTestimonials : real, samples };
}
