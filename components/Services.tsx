"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import SectionLabel from "./SectionLabel";
import { coreStack, services } from "@/lib/data";

/** What I do — services grounded in the built projects on this page. */
export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="mt-24">
      <SectionLabel>What I Do</SectionLabel>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <h2
          id="services-heading"
          className="max-w-xl text-3xl font-bold tracking-tight text-navy sm:text-4xl"
        >
          Services across the data stack
        </h2>
        <p className="max-w-sm text-sm leading-relaxed text-muted">
          From raw ingestion to a stakeholder-ready dashboard — each service below is backed by
          a built project further down this page.
        </p>
      </div>

      <div className="mt-9 grid gap-5 sm:grid-cols-2">
        {services.map((service, i) => {
          const Icon = service.icon;
          return (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: (i % 2) * 0.07 }}
              className="rounded-3xl border border-line bg-white p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-lineteal hover:shadow-lift"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-white">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-bold tracking-tight text-navy">{service.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{service.description}</p>
              <ul className="mt-5 space-y-2" aria-label={`${service.title} deliverables`}>
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-navy">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.article>
          );
        })}
      </div>

      <div className="mt-8 rounded-3xl border border-line bg-white px-7 py-6 shadow-soft">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-tealdeep">
          Core stack
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3" aria-label="Core technologies">
          {coreStack.map((tool) => (
            <li key={tool} className="text-base font-bold tracking-tight text-navy/80">
              {tool}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
