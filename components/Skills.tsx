"use client";

import { motion } from "framer-motion";
import SectionLabel from "./SectionLabel";
import { skillCategories } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="mt-24">
      <SectionLabel>Technical Skills</SectionLabel>
      <h2
        id="skills-heading"
        className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl"
      >
        Tools I can discuss and demonstrate
      </h2>

      <div className="mt-9 grid gap-5 lg:grid-cols-3">
        {skillCategories.map((cat, i) => (
          <motion.article
            key={cat.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: i * 0.07 }}
            className="rounded-3xl border border-line bg-white p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-lineteal hover:shadow-lift"
          >
            <h3 className="text-lg font-bold text-navy">{cat.title}</h3>
            <p className="mt-1 text-sm text-muted">{cat.description}</p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${cat.title} skills`}>
              {cat.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-lineteal bg-paper px-3 py-1.5 text-[13px] font-medium text-navy"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
