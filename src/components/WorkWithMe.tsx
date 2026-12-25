"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import ContactForm from "@/components/ContactForm";
import SectionHeading, { highlight } from "@/components/SectionHeading";

const offers = ["mentoring", "training", "talk"] as const;

/** The three offers and the request form; choosing an offer preselects it in the form. */
export default function WorkWithMe() {
  const t = useTranslations("work");
  const [topic, setTopic] = useState<string>(offers[0]);

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-20">
        <SectionHeading eyebrow={t("eyebrow")} title={t.rich("heading", highlight)} />
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {offers.map((o) => (
            <li key={o} className="card-lift flex flex-col rounded-xl border border-line bg-white p-7">
              <h3 className="text-xl font-bold">{t(`offers.${o}.title`)}</h3>
              <p className="mt-2 text-muted">{t(`offers.${o}.text`)}</p>
              <ul className="mt-5 mb-7 list-disc space-y-2 ps-5 marker:text-brand">
                {(t.raw(`offers.${o}.points`) as string[]).map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <a href="#request" onClick={() => setTopic(o)} className="btn-outline mt-auto self-start">
                {t("ask")}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="request" className="scroll-mt-24 border-t border-line bg-cream py-20">
        <div className="mx-auto max-w-2xl px-4">
          <SectionHeading center title={t.rich("formTitle", highlight)} text={t("formText")} />
          <div className="mt-10">
            <ContactForm
              topics={offers.map((o) => ({ value: o, label: t(`offers.${o}.title`) }))}
              topic={topic}
              onTopicChange={setTopic}
            />
          </div>
        </div>
      </section>
    </>
  );
}
