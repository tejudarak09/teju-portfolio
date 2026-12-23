"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { capabilities } from "@/lib/data";

/** Two equal capability cards — analytics and engineering. */
export default function Capabilities() {
  return (
    <section aria-labelledby="capabilities-heading" className="pt-16">
      <h2 id="capabilities-heading" className="sr-only">
        What I do
      </h2>
      <div className="grid gap-5 lg:grid-cols-2">
        {capabilities.map((cap, i) => {
          const Icon = cap.icon;
          return (
            <motion.article
              key={cap.track}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="rounded-3xl border border-line bg-white p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-lineteal hover:shadow-lift sm:p-8"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-tealsoft text-tealdeep">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="text-2xl font-bold tracking-tight text-navy">{cap.title}</h3>
              </div>
              <p className="mt-4 leading-relaxed text-muted">{cap.description}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${cap.title} skills`}>
                {cap.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-lineteal bg-paper px-3 py-1.5 text-[13px] font-medium text-navy"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
              <a
                href="#projects"
                className="mt-7 inline-flex items-center gap-1.5 text-sm font-bold text-tealdeep transition-colors hover:text-navy"
              >
                See {cap.track === "analytics" ? "analytics" : "engineering"} projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
