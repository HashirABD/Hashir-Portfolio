"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { PROJECTS } from "@/types/portfolio";

export function ProjectsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto overflow-hidden w-full"
    >
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-xs text-text-muted uppercase tracking-widest">
          03 / Selected Works
        </span>
        <div className="h-[1px] flex-1 bg-border" />
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16 lg:mb-20">
        <div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-text font-normal tracking-tight">
            Engineered with intent.
          </h2>
        </div>
        <p className="text-sm text-text-muted max-w-md font-sans">
          A showcase of full-stack web applications, AI automation agents, and silicon verification tooling.
        </p>
      </div>

      {/* 4 Cards: One per row, full width, stacked vertically with generous spacing */}
      <div className="flex flex-col gap-14 sm:gap-20 lg:gap-24 w-full">
        {PROJECTS.map((proj, idx) => {
          const isReverse = idx % 2 !== 0;

          return (
            <motion.div
              key={proj.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="group relative w-full rounded-3xl glass-panel border border-border overflow-hidden hover:border-[var(--accent)] hover:shadow-2xl transition-all duration-300"
            >
              <div
                className={`flex flex-col ${
                  isReverse ? "lg:flex-row-reverse" : "lg:flex-row"
                } items-center justify-between gap-8 lg:gap-12 p-6 sm:p-8 lg:p-10`}
              >
                {/* Visual Media Side (screenshot's own aspect ratio, whole screenshot visible with no cropping) */}
                <div className="w-full lg:w-[58%] shrink-0">
                  {proj.coverImage && proj.imageWidth && proj.imageHeight ? (
                    <div
                      className="relative w-full rounded-2xl overflow-hidden border border-border bg-surface shadow-sm"
                      style={{ aspectRatio: `${proj.imageWidth} / ${proj.imageHeight}` }}
                    >
                      {/* Primary Cover Image: real width & height, w-full h-auto, no object-cover, scale 1.01 max */}
                      <Image
                        src={proj.coverImage}
                        alt={proj.imageAlt || `${proj.title} preview`}
                        width={proj.imageWidth}
                        height={proj.imageHeight}
                        className="w-full h-auto block rounded-2xl transition-transform duration-500 ease-out group-hover:scale-[1.01]"
                        priority={idx < 2}
                      />

                      {/* Desktop Hover Second Image: object-contain on surface colored background */}
                      {proj.secondImage && (
                        <div className="absolute inset-0 bg-surface flex items-center justify-center opacity-0 [@media(hover:hover)]:group-hover:opacity-100 transition-all duration-500 ease-in-out pointer-events-none rounded-2xl overflow-hidden">
                          <Image
                            src={proj.secondImage}
                            alt=""
                            aria-hidden="true"
                            fill
                            sizes="(max-width: 1024px) 100vw, 55vw"
                            className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.01]"
                          />
                        </div>
                      )}
                    </div>
                  ) : (
                    /* RegSpectre gradient design fallback */
                    <div
                      className="relative w-full aspect-[16/10] rounded-2xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden border border-border bg-surface shadow-sm"
                      style={{ background: proj.colorTheme.gradient }}
                    >
                      <div
                        className="absolute -top-12 -right-12 w-52 h-52 rounded-full blur-3xl opacity-40 group-hover:scale-[1.01] transition-transform duration-700 pointer-events-none"
                        style={{ backgroundColor: proj.colorTheme.glow }}
                      />
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/10">
                          {proj.number}
                        </span>
                        <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white/80 border border-white/10">
                          {proj.status}
                        </span>
                      </div>
                      <div className="relative z-10">
                        <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] block mb-1">
                          Hardware Verification Studio
                        </span>
                        <h4 className="font-serif text-3xl sm:text-4xl text-white font-normal">
                          {proj.title}
                        </h4>
                      </div>
                    </div>
                  )}
                </div>

                {/* Text Details Side */}
                <div className="w-full lg:w-[42%] flex flex-col justify-center gap-5 sm:gap-6 min-w-0">
                  {/* Status label and number badge */}
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-surface border border-border text-text-muted">
                      {proj.number}
                    </span>
                    <span className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-border bg-surface text-text-muted">
                      {proj.status}
                    </span>
                  </div>

                  {/* Project title in big serif */}
                  <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-text font-normal tracking-tight">
                    {proj.title}
                  </h3>

                  {/* ONE sentence description */}
                  <p className="text-sm sm:text-base text-text-muted leading-relaxed font-sans font-light">
                    {proj.description}
                  </p>

                  {/* At most 3 small tags */}
                  <div className="flex flex-wrap gap-2">
                    {proj.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono px-2.5 py-0.5 rounded-full border border-border bg-surface/50 text-text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3 pt-2 flex-wrap">
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-[var(--accent)] text-black hover:opacity-90 active:scale-95 transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                      >
                        <span>{proj.isDemoOnly ? "Live Demo" : "Live Preview"}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {proj.repoUrl && (
                      <a
                        href={proj.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-medium border border-border bg-surface hover:border-[var(--accent)] text-text active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                      >
                        <Github className="w-3.5 h-3.5 text-text-muted" />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
