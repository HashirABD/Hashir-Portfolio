"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import { PROJECTS, Project } from "@/types/portfolio";

// Dynamically import 3D canvas with ssr: false
const ThreeHeroCanvas = dynamic(() => import("./ThreeHeroCanvas"), {
  ssr: false,
  loading: () => <CSSGradientFallback />,
});

// Lightweight CSS gradient fallback for mobile or reduced-motion (neutral grey/silver, no purple)
function CSSGradientFallback() {
  return (
    <div
      className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[350px] sm:w-[550px] h-[350px] sm:h-[550px] rounded-full bg-gradient-to-tr from-neutral-800/40 via-neutral-700/20 to-neutral-500/10 blur-[100px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-[280px] h-[280px] rounded-full bg-gradient-to-br from-neutral-700/30 to-amber-500/5 blur-[90px]" />
    </div>
  );
}

export function Hero() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [shouldRender3D, setShouldRender3D] = useState(false);

  useEffect(() => {
    // Check for reduced motion preference and mobile screen width
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.innerWidth < 768;

    if (!reducedMotion && !isMobile) {
      setShouldRender3D(true);
    }
  }, []);

  const handlePillClick = (proj: Project) => {
    if (proj.isDemoOnly) return;
    const targetUrl = proj.liveUrl || proj.repoUrl;
    if (targetUrl) {
      window.open(targetUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section
      id="hero"
      className="relative w-full h-screen min-h-[700px] flex flex-col justify-between px-6 sm:px-10 lg:px-16 pt-28 pb-10 overflow-hidden select-none"
    >
      {/* Background layer: 3D Scene or CSS Gradient Fallback */}
      <div className="absolute inset-0 z-0">
        {shouldRender3D ? <ThreeHeroCanvas /> : <CSSGradientFallback />}
      </div>

      {/* Crossfade Project Background Overlay on hover/focus */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: "easeInOut" }}
            className="absolute inset-0 z-10 pointer-events-none"
            style={{ background: activeProject.colorTheme.gradient }}
          >
            {/* Ambient project subtle warm glow */}
            <div
              className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full blur-[140px] opacity-60"
              style={{ backgroundColor: activeProject.colorTheme.glow }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Header Area: Headline & Sub-Paragraph */}
      <div className="relative z-20 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2 sm:pt-6">
        {/* Large Light Serif Headline (Exactly two lines on screens 1280px and wider) */}
        <div className="lg:col-span-8 flex flex-col relative">
          {/* Soft dark gradient behind headline for enhanced readability against 3D shape */}
          <div
            className="absolute -inset-8 -z-10 rounded-3xl bg-gradient-to-r from-background/95 via-background/70 to-transparent blur-xl pointer-events-none"
            aria-hidden="true"
          />

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[clamp(2.1rem,3.4vw,3.8rem)] tracking-tight leading-[1.12] text-text"
          >
            <span className="block font-normal xl:whitespace-nowrap">
              I build AI agents and web products,
            </span>
            <span className="block font-normal italic ml-6 sm:ml-12 md:ml-16 lg:ml-20 xl:ml-24 text-text/90 xl:whitespace-nowrap">
              and work close to the <span className="text-[var(--accent)] font-normal not-italic">silicon</span>.
            </span>
          </motion.h1>
        </div>

        {/* Small paragraph near top right of headline */}
        <div className="lg:col-span-4 lg:pt-2 flex flex-col">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel p-5 sm:p-6 rounded-2xl max-w-md border border-border shadow-lg"
          >
            <p className="text-xs sm:text-sm leading-relaxed text-text-muted">
              AI Agents &amp; Custom Web Developer. EE undergrad at UET Lahore with
              hands on embedded systems and silicon verification work. Open to
              internships, full time roles and freelance projects.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Middle Dynamic Showcase Area (Crossfaded when a project is hovered) */}
      <div className="relative z-20 max-w-7xl w-full mx-auto my-auto min-h-[160px] flex items-center">
        <AnimatePresence mode="wait">
          {activeProject ? (
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.25 }}
              className="w-full flex flex-col lg:flex-row lg:items-end justify-between gap-6 p-6 sm:p-8 rounded-3xl glass-panel border border-border shadow-2xl backdrop-blur-xl"
            >
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-surface border border-border text-text font-medium">
                    {activeProject.number}
                  </span>
                  {activeProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-2.5 py-0.5 rounded-full border border-border bg-surface/50 text-text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                  {activeProject.isDemoOnly && (
                    <span className="text-xs font-mono px-2.5 py-0.5 rounded-full border border-border bg-surface text-text-muted">
                      Demo Stage
                    </span>
                  )}
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-text font-normal tracking-tight mb-2">
                  {activeProject.title}
                </h2>
                <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                  {activeProject.description}
                </p>
              </div>

              {/* Action buttons on the hover view */}
              <div className="flex items-center gap-3 shrink-0">
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium bg-[var(--accent)] text-black hover:opacity-90 transition-opacity shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    <span>Live</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {activeProject.repoUrl && (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium border border-border bg-surface hover:border-[var(--accent)] text-text transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    <Github className="w-3.5 h-3.5 text-text-muted" />
                    <span>Code</span>
                  </a>
                )}
                {activeProject.isDemoOnly && (
                  <span className="text-xs font-mono px-3 py-1.5 rounded-full border border-border bg-surface text-text-muted">
                    Private Demo Stage
                  </span>
                )}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Hero Bottom: Vertical list of rounded pill buttons on the left */}
      <div className="relative z-20 max-w-7xl w-full mx-auto flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-[11px] uppercase tracking-widest text-text-muted font-mono mb-1">
            Featured Projects (Hover or click)
          </span>

          <div className="flex flex-wrap sm:flex-nowrap gap-2 sm:gap-2.5">
            {PROJECTS.map((proj) => {
              const isActive = activeProject?.id === proj.id;
              return (
                <button
                  key={proj.id}
                  onMouseEnter={() => setActiveProject(proj)}
                  onMouseLeave={() => setActiveProject(null)}
                  onFocus={() => setActiveProject(proj)}
                  onBlur={() => setActiveProject(null)}
                  onClick={() => handlePillClick(proj)}
                  disabled={proj.isDemoOnly}
                  aria-label={`${proj.title}: ${proj.tags.join(", ")}`}
                  className={`group relative flex items-center gap-2.5 px-4 py-2 sm:py-2.5 rounded-full border text-xs sm:text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                    isActive
                      ? "border-[var(--accent)] bg-surface text-text shadow-[0_0_15px_rgba(232,176,75,0.15)] scale-105"
                      : "border-border bg-surface/50 text-text hover:border-text-muted hover:bg-surface"
                  } ${proj.isDemoOnly ? "cursor-default opacity-80" : "cursor-pointer"}`}
                >
                  <span className="font-mono text-[10px] text-text-muted group-hover:text-[var(--accent)] transition-colors">
                    {proj.number}
                  </span>
                  <span>{proj.title}</span>

                  {proj.isDemoOnly ? (
                    <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded border border-border text-text-muted">
                      Demo
                    </span>
                  ) : (
                    <ArrowUpRight className="w-3.5 h-3.5 text-text-muted group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scroll indicator (neutral styling, no dots) */}
        <div className="hidden md:flex items-center gap-3 text-xs font-mono text-text-muted">
          <div className="w-4 h-7 rounded-full border border-border flex items-start justify-center p-1">
            <div className="w-1 h-2 rounded-full bg-text-muted animate-bounce" />
          </div>
          <span>Scroll to explore</span>
        </div>
      </div>
    </section>
  );
}
