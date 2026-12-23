"use client";

import { motion } from "framer-motion";
import SectionLabel from "./SectionLabel";
import { aboutParagraphs, principles } from "@/lib/data";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="mt-24">
      <SectionLabel>About</SectionLabel>
      <h2
        id="about-heading"
        className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-navy sm:text-4xl"
      >
        One person, both sides of the data stack
      </h2>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45 }}
          className="space-y-5 text-base leading-relaxed text-muted"
        >
          {aboutParagraphs.map((para) => (
            <p key={para.slice(0, 32)}>{para}</p>
          ))}
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="space-y-4"
          aria-label="Working principles"
        >
          {principles.map((p) => (
            <li key={p.title} className="rounded-2xl border border-line bg-white p-5 shadow-soft">
              <p className="font-bold text-navy">{p.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.text}</p>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
