"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, ExternalLink, Play } from "lucide-react";
import { GithubIcon } from "./icons";
import SectionLabel from "./SectionLabel";
import { liveDemo, profile } from "@/lib/data";

/**
 * Live project demo showcase — DashEats Streamlit dashboard.
 * The panel on the right is a labelled KPI motif (real values),
 * not a screenshot; the button opens the actual running app.
 */
export default function LiveDemo() {
  return (
    <section id="demo" aria-labelledby="demo-heading" className="mt-24">
      <SectionLabel>{liveDemo.eyebrow}</SectionLabel>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <h2
          id="demo-heading"
          className="max-w-xl text-3xl font-bold tracking-tight text-navy sm:text-4xl"
        >
          Don&apos;t just read about it — open it
        </h2>
        <p className="max-w-sm text-sm leading-relaxed text-muted">
          One project from the grid above is deployed and running. This is the fastest way to see
          the engineering and the analytics working together.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.45 }}
        className="mt-9 overflow-hidden rounded-3xl bg-navy text-white shadow-lift"
      >
        <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          {/* Copy + pipeline + actions */}
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-tealsoft">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
              </span>
              Live on Streamlit
            </p>
            <h3 className="mt-5 text-2xl font-bold leading-snug tracking-tight sm:text-3xl">
              {liveDemo.title}
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
              {liveDemo.description}
            </p>

            <ol
              className="mt-7 flex flex-wrap items-center gap-y-2"
              aria-label="DashEats pipeline: PostgreSQL to dbt medallion models to Streamlit dashboard"
            >
              {liveDemo.pipeline.map((step, i) => (
                <li key={step} className="flex items-center">
                  <span className="rounded-lg bg-white/10 px-2.5 py-1.5 font-mono text-[12px] font-semibold text-white">
                    {step}
                  </span>
                  {i < liveDemo.pipeline.length - 1 && (
                    <ArrowRight className="mx-1.5 h-3.5 w-3.5 shrink-0 text-teal" aria-hidden="true" />
                  )}
                </li>
              ))}
            </ol>

            <h4 className="mt-8 text-[11px] font-bold uppercase tracking-[0.2em] text-tealsoft">
              What to explore
            </h4>
            <ul className="mt-3 space-y-2">
              {liveDemo.explore.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-white/90">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={liveDemo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl bg-teal px-6 py-3.5 text-base font-bold text-white shadow-lift transition-colors hover:bg-tealdeep"
                aria-label="Open the live DashEats food-delivery analytics dashboard (opens in a new tab)"
              >
                <Play className="h-5 w-5" aria-hidden="true" />
                Open Live Demo
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3.5 text-sm font-bold text-white transition-colors hover:border-teal hover:text-tealsoft"
                aria-label="Tejasvi Darak on GitHub (opens in a new tab)"
              >
                <GithubIcon className="h-4 w-4" />
                GitHub Profile
              </a>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-white/60">{liveDemo.note}</p>
          </div>

          {/* KPI dashboard motif — real values, clearly labelled */}
          <div
            className="self-center rounded-3xl bg-white p-6 text-navy shadow-lift sm:p-7"
            role="img"
            aria-label="DashEats dashboard headline KPIs: 48,029 orders, 3.67 crore rupees revenue, 766 rupees average order value, 88.3 percent on-time delivery"
          >
            <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-line" />
                <span className="h-2.5 w-2.5 rounded-full bg-line" />
                <span className="h-2.5 w-2.5 rounded-full bg-teal" />
              </div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                DashEats · Executive KPIs
              </p>
            </div>

            <dl className="mt-5 grid grid-cols-2 gap-3">
              {liveDemo.kpis.map((kpi) => (
                <div key={kpi.label} className="rounded-2xl bg-paper px-4 py-4">
                  <dd className="text-2xl font-bold tracking-tight text-navy">{kpi.value}</dd>
                  <dt className="mt-1 text-[11px] font-medium uppercase tracking-[0.08em] text-muted">
                    {kpi.label}
                  </dt>
                </div>
              ))}
            </dl>

            <svg
              viewBox="0 0 320 96"
              className="mt-6 w-full"
              aria-hidden="true"
              focusable="false"
            >
              <line x1="0" y1="88" x2="320" y2="88" stroke="#E2DCD0" strokeWidth="1.5" />
              {[26, 40, 34, 52, 46, 64, 58, 76].map((h, i) => (
                <rect
                  key={i}
                  x={10 + i * 39}
                  y={88 - h}
                  width="22"
                  height={h}
                  rx="4"
                  fill={i === 7 ? "#0E7C86" : "#0F2A44"}
                  opacity={i === 7 ? 1 : 0.18 + i * 0.09}
                />
              ))}
              <polyline
                points="21,58 60,46 99,52 138,34 177,40 216,22 255,28 294,12"
                fill="none"
                stroke="#0E7C86"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className="mt-3 text-center text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
              Headline KPIs from the live dashboard
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
