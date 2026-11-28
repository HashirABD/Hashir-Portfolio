"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { PROJECTS } from "@/types/portfolio";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative py-28 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto"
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
            {/* Visual Header / Project Banner */}
            <div
              className="relative w-full h-48 sm:h-52 p-6 flex flex-col justify-between overflow-hidden"
              style={{ background: proj.colorTheme.gradient }}
            >
              {/* Subtle ambient warmth */}
              <div
                className="absolute -top-12 -right-12 w-48 h-48 rounded-full blur-3xl opacity-40 group-hover:scale-125 transition-transform duration-700"
                style={{ backgroundColor: proj.colorTheme.glow }}
              />

              {/* Number and Plain Status Text (strictly no dots) */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/10">
                  {proj.number}
                </span>

                <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white/80 border border-white/10">
                  {proj.isDemoOnly
                    ? "Demo"
                    : proj.tags.includes("In Progress")
                    ? "In Progress"
                    : "Production"}
                </span>
              </div>

              {/* Project title inside banner */}
              <div className="relative z-10">
                <h3 className="font-serif text-3xl sm:text-4xl text-white font-normal tracking-tight group-hover:translate-x-1 transition-transform duration-300">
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
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                {proj.liveUrl && (
                  <a
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-[var(--accent)] text-black hover:opacity-90 transition-opacity shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    <span>Live Preview</span>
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

                {proj.isDemoOnly && (
                  <div className="inline-flex items-center text-xs text-text-muted font-mono py-2">
                    <span>Hospital Use Case • Prototype</span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
