"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { PROJECTS } from "@/types/portfolio";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 px-5 sm:px-10 lg:px-16 max-w-7xl mx-auto overflow-hidden w-full"
    >
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-xs text-text-muted uppercase tracking-widest">
          03 / Selected Works
        </span>
        <div className="h-[1px] flex-1 bg-border" />
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16">
        <div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-text font-normal tracking-tight">
            Engineered with intent.
          </h2>
        </div>
        <p className="text-sm text-text-muted max-w-md font-sans">
          A showcase of full-stack web applications, AI automation agents, and silicon verification tooling.
        </p>
      </div>

      {/* 2x2 Grid of Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        {PROJECTS.map((proj, idx) => (
          <motion.div
            key={proj.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="group relative flex flex-col justify-between rounded-3xl glass-panel border border-border overflow-hidden hover:border-[var(--accent)] hover:shadow-2xl transition-all duration-300"
          >
            {/* Visual Header / Project Banner with 16/10 aspect ratio */}
            <div
              className="relative w-full aspect-[16/10] p-6 flex flex-col justify-between overflow-hidden"
              style={proj.coverImage ? undefined : { background: proj.colorTheme.gradient }}
            >
              {proj.coverImage ? (
                <>
                  {/* Primary Cover Image */}
                  <Image
                    src={proj.coverImage}
                    alt={proj.imageAlt || `${proj.title} preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top"
                    priority={idx < 2}
                  />

                  {/* Desktop Hover Second Image (smooth crossfade, hidden on touch devices) */}
                  {proj.secondImage && (
                    <Image
                      src={proj.secondImage}
                      alt=""
                      aria-hidden="true"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-top opacity-0 [@media(hover:hover)]:group-hover:opacity-100 transition-opacity duration-500 ease-in-out pointer-events-none"
                    />
                  )}

                  {/* Subtle dark gradient overlay for text readability */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/30 pointer-events-none"
                    aria-hidden="true"
                  />
                </>
              ) : (
                /* Subtle ambient warmth for cards without screenshots (RegSpectre) */
                <div
                  className="absolute -top-12 -right-12 w-48 h-48 rounded-full blur-3xl opacity-40 group-hover:scale-125 transition-transform duration-700 pointer-events-none"
                  style={{ backgroundColor: proj.colorTheme.glow }}
                />
              )}

              {/* Number and Plain Status Text (strictly no dots) */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/10">
                  {proj.number}
                </span>

                <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white/80 border border-white/10">
                  {proj.status}
                </span>
              </div>

              {/* Project title inside banner */}
              <div className="relative z-10">
                <h3 className="font-serif text-3xl sm:text-4xl text-white font-normal tracking-tight group-hover:translate-x-1 transition-transform duration-300 drop-shadow-sm">
                  {proj.title}
                </h3>
              </div>
            </div>

            {/* Project Body */}
            <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between gap-6">
              <div>
                {/* Tag chips: neutral grey outlines with muted text, no coloured text */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-2.5 py-0.5 rounded-full border border-border bg-surface/50 text-text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Description */}
                <p className="text-sm text-text-muted leading-relaxed">
                  {proj.description}
                </p>
              </div>

              {/* Action Links */}
              <div className="flex items-center gap-3 pt-4 border-t border-border flex-wrap">
                {proj.liveUrl && (
                  <a
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-[var(--accent)] text-black hover:opacity-90 transition-opacity shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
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
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium border border-border bg-surface hover:border-[var(--accent)] text-text transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    <Github className="w-3.5 h-3.5 text-text-muted" />
                    <span>Source Code</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
