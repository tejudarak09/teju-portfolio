"use client";

import { motion } from "framer-motion";
import { ArrowUp, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { contact, footerNote, profile } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="mt-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.45 }}
        className="bg-blueprint rounded-3xl bg-navy px-7 py-12 text-center shadow-lift sm:px-12"
      >
        <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-tealsoft">
          Contact
        </p>
        <h2
          id="contact-heading"
          className="mx-auto mt-3 max-w-xl text-3xl font-bold tracking-tight text-white sm:text-4xl"
        >
          {contact.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-white/75">{contact.text}</p>
        <p className="mx-auto mt-3 max-w-xl text-sm text-white/60">
          I also share short Data Analyst insights on LinkedIn — concepts, KPI thinking and
          dashboard design.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            aria-label={`Email: ${profile.email}`}
            className="inline-flex items-center gap-2 rounded-xl bg-teal px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-tealdeep"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {profile.email}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/35 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-tealsoft hover:text-tealsoft"
          >
            <LinkedinIcon className="h-4 w-4" />
            LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/35 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-tealsoft hover:text-tealsoft"
          >
            <GithubIcon className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </motion.div>

      <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
        <p className="text-xs font-medium text-muted">{footerNote}</p>
        <p className="text-xs font-medium text-muted">
          Data Analyst &amp; Data Engineer · SQL · Python · Power BI · dbt · AWS
        </p>
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-bold text-tealdeep transition-colors hover:text-navy"
        >
          Back to top
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </footer>
    </section>
  );
}
