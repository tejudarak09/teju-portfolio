"use client";

import { motion } from "framer-motion";
import SectionLabel from "./SectionLabel";
import { workflowSteps } from "@/lib/data";

/** Static "How I work" strip — replaces the old journey timeline. */
export default function HowIWork() {
  return (
    <section aria-labelledby="workflow-heading" className="mt-24">
      <SectionLabel>How I Work</SectionLabel>
      <h2
        id="workflow-heading"
        className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl"
      >
        From raw data to a decision
      </h2>

      <ol className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {workflowSteps.map((s, i) => (
          <motion.li
            key={s.step}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: i * 0.07 }}
            className="relative rounded-3xl border border-line bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-lineteal hover:shadow-lift"
          >
            <span className="font-mono text-sm font-bold text-teal">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 text-lg font-bold text-navy">{s.step}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
