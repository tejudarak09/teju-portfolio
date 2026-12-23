"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, GraduationCap, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { hero, profile } from "@/lib/data";

function ProfilePhoto() {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        className="flex aspect-[4/5] w-full items-center justify-center rounded-3xl bg-navy text-6xl font-bold text-white"
        role="img"
        aria-label="Tejasvi Darak"
      >
        {profile.initials}
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/profile.jpg"
      alt="Tejasvi Darak"
      onError={() => setFailed(true)}
      className="aspect-[4/5] w-full rounded-3xl object-cover"
    />
  );
}

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="bg-blueprint border-b border-line">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.25fr_0.75fr] lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-tealdeep">
            {hero.label}
          </p>
          <p className="mt-6 text-xl font-semibold text-muted">{profile.name}</p>
          <h1
            id="hero-heading"
            className="mt-2 max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight text-navy sm:text-5xl lg:text-6xl"
          >
            Data Analyst <span className="text-teal">&amp;</span> Data Engineer
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {hero.description}
          </p>

          <ul className="mt-7 flex flex-wrap gap-2" aria-label="Profile highlights">
            <li className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-medium text-navy">
              <MapPin className="h-4 w-4 text-teal" aria-hidden="true" />
              {hero.meta[0]}
            </li>
            <li className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-medium text-navy">
              <GraduationCap className="h-4 w-4 text-teal" aria-hidden="true" />
              {hero.meta[1]}
            </li>
            <li className="inline-flex items-center rounded-full border border-lineteal bg-tealsoft px-3.5 py-1.5 text-sm font-semibold text-tealdeep">
              {hero.meta[2]}
            </li>
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-navy px-6 py-3 text-sm font-bold text-white shadow-soft transition-colors hover:bg-tealdeep"
            >
              View Projects
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-navy/25 bg-white px-6 py-3 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-tealdeep"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-navy/25 bg-white px-6 py-3 text-sm font-semibold text-navy transition-colors hover:border-teal hover:text-tealdeep"
            >
              <LinkedinIcon className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div className="absolute -right-4 -top-4 h-full w-full rounded-3xl border border-lineteal bg-tealsoft" aria-hidden="true" />
          <div className="relative rounded-3xl border border-line bg-white p-3 shadow-lift">
            <ProfilePhoto />
            <div className="flex items-end justify-between gap-4 px-2 pb-2 pt-4">
              <div>
                <p className="text-sm font-bold text-navy">{profile.name}</p>
                <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.14em] text-tealdeep">
                  Analytics · Engineering
                </p>
              </div>
              {/* Decorative bar-chart motif */}
              <svg viewBox="0 0 72 36" className="h-9 w-[72px] shrink-0" aria-hidden="true">
                <rect x="2" y="22" width="8" height="12" rx="2" fill="#CFE0E0" />
                <rect x="16" y="16" width="8" height="18" rx="2" fill="#0E7C86" opacity="0.55" />
                <rect x="30" y="10" width="8" height="24" rx="2" fill="#0E7C86" />
                <rect x="44" y="14" width="8" height="20" rx="2" fill="#0F2A44" opacity="0.75" />
                <rect x="58" y="4" width="8" height="30" rx="2" fill="#0F2A44" />
              </svg>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
