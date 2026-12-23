"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ExternalLink } from "lucide-react";
import { GithubIcon } from "./icons";
import SectionLabel from "./SectionLabel";
import { projects, type Project } from "@/lib/data";

type Filter = "all" | "analytics" | "engineering";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All Work" },
  { id: "analytics", label: "Data Analytics" },
  { id: "engineering", label: "Data Engineering" },
];

function CaseStudyBlock({ project }: { project: Project }) {
  const cs = project.caseStudy;
  if (!cs) return null;
  return (
    <div className="mt-5 space-y-5 border-t border-line pt-5 text-sm leading-relaxed text-muted">
      <div>
        <h4 className="font-bold text-navy">Overview</h4>
        <p className="mt-1">{cs.overview}</p>
      </div>
      <div>
        <h4 className="font-bold text-navy">Problem</h4>
        <p className="mt-1">{cs.problem}</p>
      </div>
      <div>
        <h4 className="font-bold text-navy">Architecture</h4>
        <ol className="mt-2 space-y-1.5">
          {cs.architecture.map((step, i) => (
            <li key={step} className="flex gap-2.5">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-tealsoft text-[11px] font-bold text-tealdeep">
                {i + 1}
              </span>
              <span className="font-mono text-[13px]">{step}</span>
            </li>
          ))}
        </ol>
      </div>
      <div>
        <h4 className="font-bold text-navy">Outputs</h4>
        <ul className="mt-1.5 list-disc space-y-1 pl-5">
          {cs.outputs.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="font-bold text-navy">Data-quality checks</h4>
        <ul className="mt-1.5 list-disc space-y-1 pl-5">
          {cs.dqChecks.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false);
  const isAnalytics = project.track === "analytics";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.35 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-white p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-lineteal hover:shadow-lift"
    >
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-1 ${isAnalytics ? "bg-teal" : "bg-navy"}`}
      />
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] ${
            isAnalytics ? "bg-tealsoft text-tealdeep" : "bg-navy text-white"
          }`}
        >
          {isAnalytics ? "Data Analytics" : "Data Engineering"}
        </span>
        <span className="text-xs font-medium text-muted">{project.category}</span>
      </div>

      <h3 className="mt-4 text-xl font-bold leading-snug tracking-tight text-navy">
        {project.title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

      <dl className="mt-6 grid grid-cols-2 gap-3">
        {project.results.map((r) => (
          <div key={r.label} className="rounded-2xl bg-paper px-4 py-3">
            <dd className="text-lg font-bold tracking-tight text-navy">{r.value}</dd>
            <dt className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-muted">
              {r.label}
            </dt>
          </div>
        ))}
      </dl>

      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies used">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-md border border-line px-2 py-1 font-mono text-[11px] font-medium text-muted"
          >
            {tag}
          </li>
        ))}
      </ul>

      {(project.link || project.caseStudy) && (
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-5">
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-tealdeep"
              aria-label={`${project.linkLabel ?? "GitHub"}: ${project.title}`}
            >
              {project.linkLabel === "Live Demo" ? (
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              ) : (
                <GithubIcon className="h-4 w-4" />
              )}
              {project.linkLabel ?? "GitHub"}
            </a>
          )}
          {project.caseStudy && (
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-1.5 rounded-xl border border-navy/25 px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-tealdeep"
            >
              Case study
              <ChevronDown
                className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
          )}
        </div>
      )}

      {expanded && <CaseStudyBlock project={project} />}
    </motion.article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("all");

  const visible = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.track === filter)),
    [filter]
  );
  const counts = useMemo(
    () => ({
      all: projects.length,
      analytics: projects.filter((p) => p.track === "analytics").length,
      engineering: projects.filter((p) => p.track === "engineering").length,
    }),
    []
  );

  return (
    <section id="projects" aria-labelledby="projects-heading" className="mt-24">
      <SectionLabel>Selected Projects</SectionLabel>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <h2
          id="projects-heading"
          className="max-w-xl text-3xl font-bold tracking-tight text-navy sm:text-4xl"
        >
          Analytics and engineering, side by side
        </h2>
        <p className="max-w-sm text-sm leading-relaxed text-muted">
          Ten end-to-end builds with verified results and GitHub or live-demo links where public.
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Filter projects by track"
        className="mt-8 inline-flex flex-wrap gap-1 rounded-2xl border border-line bg-white p-1.5 shadow-soft"
      >
        {filters.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f.id)}
              className={`rounded-xl px-4 py-2.5 text-sm font-bold transition-colors sm:px-5 ${
                active ? "bg-navy text-white" : "text-muted hover:bg-tealsoft hover:text-navy"
              }`}
            >
              {f.label}
              <span className={`ml-2 text-xs font-semibold ${active ? "text-tealsoft" : "text-tealdeep"}`}>
                {counts[f.id]}
              </span>
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="mt-4 text-sm font-medium text-muted">
        Showing {visible.length} of {projects.length} projects
        {filter !== "all" ? ` in ${filter === "analytics" ? "Data Analytics" : "Data Engineering"}` : ""}
      </p>

      <motion.div layout className="mt-6 grid gap-5 lg:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
