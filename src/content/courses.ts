import type { Locale } from "@/i18n/routing";

type L = Record<Locale, string>;

export type Course = {
  slug: string;
  /** Show on the home page. */
  featured: boolean;
  pillar: "front-end" | "code-quality" | "career" | "other";
  image?: string;
  /** Small copy of the picture for link previews (about 1200px wide). */
  shareImage?: string;
  udemyUrl: string;
  title: L;
  summary: L;
  audience: Record<Locale, string[]>;
  outcomes: Record<Locale, string[]>;
  faq: Record<Locale, { q: string; a: string }[]>;
};

export const courses: Course[] = [
  {
    slug: "oop-solid",
    featured: true,
    pillar: "code-quality",
    image: "/brand/course-oop-solid-banner.png",
    shareImage: "/brand/course-oop-solid-banner.jpg",
    udemyUrl: "https://www.udemy.com/course/object-oriented-programming-solid-principles/",
    title: {
      ar: "البرمجة كائنية التوجه ومبادئ SOLID",
      en: "Object-Oriented Programming & SOLID Principles",
    },
    summary: {
      ar: "افهم البرمجة كائنية التوجه ومبادئ SOLID بأمثلة عملية، علشان تكتب كود نظيف وسهل التعديل ويكبر مع المشروع.",
      en: "Understand OOP and the SOLID principles through practical examples, so you write clean code that is easy to change and grows with your project.",
    },
    audience: {
      ar: [
        "مبرمج مبتدئ أو جونيور عايز يفهم الأساسيات صح",
        "طالب بيجهز لإنترفيوهات الشغل",
        "أي حد بيكتب كود شغال بس صعب يتعدل",
      ],
      en: [
        "Beginner and junior developers who want solid fundamentals",
        "Students preparing for technical interviews",
        "Anyone whose code works but is hard to change",
      ],
    },
    outcomes: {
      ar: [
        "الأعمدة الأربعة: Encapsulation و Abstraction و Inheritance و Polymorphism",
        "مبادئ SOLID الخمسة ومتى تستخدم كل مبدأ",
        "إزاي تكتشف الكود اللي محتاج Refactoring وتصلحه",
        "تفكير تصميمي يساعدك في الإنترفيوهات والشغل اليومي",
      ],
      en: [
        "The four pillars: encapsulation, abstraction, inheritance and polymorphism",
        "The five SOLID principles and when each one applies",
        "How to spot code that needs refactoring, and how to fix it",
        "Design thinking that helps in interviews and day-to-day work",
      ],
    },
    faq: {
      ar: [
        { q: "الكورس بأي لغة؟", a: "الشرح بالعربي، والمصطلحات التقنية بالإنجليزي زي ما هتقابلها في الشغل." },
        { q: "محتاج خبرة قبل ما أبدأ؟", a: "محتاج تكون عارف أساسيات أي لغة برمجة. مش محتاج خبرة في الـ OOP." },
        { q: "إزاي أشترك؟", a: "الكورس متاح على Udemy، اضغط على زر الاشتراك وهيوديك لصفحة الكورس." },
      ],
      en: [
        { q: "What language is the course in?", a: "It is explained in Arabic, with technical terms in English as you will meet them at work." },
        { q: "Do I need experience first?", a: "You need the basics of any programming language. No OOP experience is needed." },
        { q: "How do I enroll?", a: "The course is on Udemy. The enroll button takes you to the course page." },
      ],
    },
  },
  {
    slug: "pl-900-power-platform",
    featured: false,
    pillar: "other",
    udemyUrl: "https://www.udemy.com/course/pl-900-power-platform-fundamentals/",
    title: {
      ar: "PL-900: أساسيات Microsoft Power Platform",
      en: "PL-900: Microsoft Power Platform Fundamentals",
    },
    summary: {
      ar: "تحضير لشهادة PL-900 وفهم مكونات Power Platform: Power Apps و Power Automate و Power BI.",
      en: "Prepare for the PL-900 certification and learn the parts of Power Platform: Power Apps, Power Automate and Power BI.",
    },
    audience: {
      ar: ["أي حد بيجهز لامتحان PL-900", "اللي عايز يفهم Low-code وإزاي بيتستخدم في الشركات"],
      en: ["Anyone preparing for the PL-900 exam", "People who want to understand low-code in companies"],
    },
    outcomes: {
      ar: [
        "مكونات Power Platform ودور كل جزء",
        "أساسيات Power Apps و Power Automate و Power BI",
        "التجهيز لأسئلة امتحان PL-900",
      ],
      en: [
        "The parts of Power Platform and what each one does",
        "Basics of Power Apps, Power Automate and Power BI",
        "Getting ready for PL-900 exam questions",
      ],
    },
    faq: {
      ar: [{ q: "إزاي أشترك؟", a: "الكورس متاح على Udemy، اضغط على زر الاشتراك." }],
      en: [{ q: "How do I enroll?", a: "The course is on Udemy. Use the enroll button." }],
    },
  },
];

export function getCourse(slug: string) {
  return courses.find((c) => c.slug === slug);
}
