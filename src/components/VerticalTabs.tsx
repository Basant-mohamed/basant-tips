"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

/**
 * A vertical tab list beside one panel at a time. Every panel is rendered (hidden ones too),
 * so the content stays in the page for search engines. Arrow keys move between tabs.
 */
export default function VerticalTabs({ labels, panels, label }: { labels: ReactNode[]; panels: ReactNode[]; label?: string }) {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  function onKeyDown(e: KeyboardEvent) {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (index + step + labels.length) % labels.length;
    setIndex(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_3fr]">
      <div role="tablist" aria-label={label} aria-orientation="vertical" className="flex flex-col gap-3" onKeyDown={onKeyDown}>
        {labels.map((content, i) => {
          const selected = i === index;
          return (
            <button
              key={i}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`${id}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`${id}-panel-${i}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setIndex(i)}
              className={`rounded-2xl p-[2px] text-start transition ${
                selected ? "bg-linear-to-r from-brand to-brand-deep shadow-md" : "bg-sand hover:bg-brand/40"
              }`}
            >
              <span className={`block rounded-[14px] px-5 py-4 font-bold ${selected ? "text-white" : "bg-white"}`}>{content}</span>
            </button>
          );
        })}
      </div>

      {panels.map((panel, i) => (
        <div
          key={i}
          id={`${id}-panel-${i}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${i}`}
          hidden={i !== index}
          className="animate-fade-in grid items-center gap-8 rounded-3xl bg-white p-6 shadow-sm md:grid-cols-2 md:p-8"
        >
          {panel}
        </div>
      ))}
    </div>
  );
}
