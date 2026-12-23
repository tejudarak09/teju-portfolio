"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import SectionLabel from "./SectionLabel";
import { testingCategories } from "@/lib/data";

/**
 * Testing & validation evidence from the personal projects on this page.
 * Tabs by test type; every count is a real result from a built project.
 */
export default function TestingValidation() {
  const [activeId, setActiveId] = useState(testingCategories[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = testingCategories.find((c) => c.id === activeId) ?? testingCategories[0];

  const onTabKeyDown = (event: React.KeyboardEvent, index: number) => {
    let next: number | null = null;
    if (event.key === "ArrowRight") next = (index + 1) % testingCategories.length;
    if (event.key === "ArrowLeft")
      next = (index - 1 + testingCategories.length) % testingCategories.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = testingCategories.length - 1;
    if (next === null) return;
    event.preventDefault();
    setActiveId(testingCategories[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="testing" aria-labelledby="testing-heading" className="mt-24">
      <SectionLabel>Testing &amp; Validation</SectionLabel>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <h2
          id="testing-heading"
          className="max-w-xl text-3xl font-bold tracking-tight text-navy sm:text-4xl"
        >
          Tested, reconciled, checked against baselines
        </h2>
        <p className="max-w-sm text-sm leading-relaxed text-muted">
          The tests and checks inside my projects — automated data tests, SQL reconciliation, model
          holdouts and streaming recovery, each with its actual result.
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Testing evidence by type"
        className="mt-8 flex gap-1 overflow-x-auto rounded-2xl border border-line bg-white p-1.5 shadow-soft sm:inline-flex sm:flex-wrap"
      >
        {testingCategories.map((category, i) => {
          const selected = category.id === activeId;
          return (
            <button
              key={category.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`testing-tab-${category.id}`}
              aria-selected={selected}
              aria-controls={`testing-panel-${category.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(category.id)}
              onKeyDown={(event) => onTabKeyDown(event, i)}
              className={`whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-bold transition-colors sm:px-5 ${
                selected ? "bg-navy text-white" : "text-muted hover:bg-tealsoft hover:text-navy"
              }`}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          role="tabpanel"
          id={`testing-panel-${active.id}`}
          aria-labelledby={`testing-tab-${active.id}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.3 }}
          className="mt-6"
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-tealsoft text-tealdeep">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-xl font-bold tracking-tight text-navy">{active.title}</h3>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">{active.summary}</p>
            </div>
          </div>

          <ul className="mt-7 grid gap-5 md:grid-cols-2" aria-label={`${active.label} evidence`}>
            {active.evidence.map((item) => (
              <li
                key={item.title}
                className="flex flex-col rounded-3xl border border-line bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-lineteal hover:shadow-lift"
              >
                <div className="flex items-start justify-between gap-3">
                  <h4 className="flex items-start gap-2.5 font-bold leading-snug text-navy">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-teal"
                      aria-hidden="true"
                    />
                    {item.title}
                  </h4>
                  <span className="shrink-0 rounded-full bg-tealsoft px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-tealdeep">
                    {item.result}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.detail}</p>
              </li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>

      <p className="mt-6 text-xs leading-relaxed text-muted">
        Personal project work: results above are from the builds on this page, reported with their
        baselines and limitations — no coverage percentages, no simulated test runs.
      </p>
    </section>
  );
}
