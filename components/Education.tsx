"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";
import SectionLabel from "./SectionLabel";
import { certifications, education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="mt-24">
      <SectionLabel>Education &amp; Certifications</SectionLabel>
      <h2
        id="education-heading"
        className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl"
      >
        Foundation
      </h2>

      <div className="mt-9 grid gap-5 lg:grid-cols-2">
        <motion.article
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4 }}
          className="rounded-3xl border border-line bg-white p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-lineteal hover:shadow-lift sm:p-8"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-tealsoft text-tealdeep">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-tealdeep">
              Education
            </p>
          </div>
          <h3 className="mt-5 text-xl font-bold text-navy">
            {education.degree} — {education.field}
          </h3>
          <p className="mt-2 text-muted">
            {education.school} · {education.years}
          </p>
          <p className="mt-4 inline-flex rounded-full border border-lineteal bg-tealsoft px-3.5 py-1.5 text-sm font-bold text-tealdeep">
            {education.gpa}
          </p>
        </motion.article>

        <motion.article
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, delay: 0.07 }}
          className="rounded-3xl border border-line bg-white p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-lineteal hover:shadow-lift sm:p-8"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-tealsoft text-tealdeep">
              <Award className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-tealdeep">
              Certifications
            </p>
          </div>
          <ul className="mt-5 space-y-2.5">
            {certifications.map((cert) => (
              <li
                key={cert.name}
                className="flex items-center gap-3 rounded-2xl border border-line bg-paper px-4 py-3 transition-colors hover:border-lineteal hover:bg-tealsoft/50"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-teal" aria-hidden="true" />
                <span>
                  <span className="block text-sm font-semibold text-navy">{cert.name}</span>
                  <span className="block text-xs font-medium text-muted">{cert.issuer}</span>
                </span>
              </li>
            ))}
          </ul>
        </motion.article>
      </div>
    </section>
  );
}
