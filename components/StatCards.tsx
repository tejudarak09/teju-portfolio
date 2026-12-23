"use client";

import { motion } from "framer-motion";
import { proofStats } from "@/lib/data";

/** Verified numbers from built projects — labelled as project work. */
export default function ProofStrip() {
  return (
    <section aria-labelledby="proof-heading" className="mt-12">
      <div className="rounded-3xl bg-navy px-7 py-8 shadow-soft sm:px-10">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="proof-heading" className="text-sm font-bold uppercase tracking-[0.2em] text-white">
            Project work, verified in code
          </h2>
          <p className="text-xs font-medium text-white/70">
            Personal builds on real datasets — not employer impact claims
          </p>
        </div>
        <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {proofStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <dd className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {stat.value}
              </dd>
              <dt className="mt-1.5 text-sm font-semibold text-tealsoft">{stat.label}</dt>
              <p className="mt-0.5 text-xs text-white/65">{stat.note}</p>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
