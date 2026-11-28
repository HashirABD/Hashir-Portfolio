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

// Check if WebGL is supported in the current environment
function isWebGLAvailable(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

// Error boundary to gracefully catch any canvas rendering errors and show gradient fallback
class CanvasErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.warn("Canvas rendering error, falling back to CSS gradient:", error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

// Lightweight CSS gradient fallback only when WebGL is unavailable or fails
function CSSGradientFallback() {
  return (
    <div
      className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-gradient-to-tr from-neutral-800/40 via-neutral-700/20 to-neutral-500/10 blur-[100px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-[240px] h-[240px] rounded-full bg-gradient-to-br from-neutral-700/30 to-amber-500/5 blur-[90px]" />
    </div>
  );
}

export function Hero() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [webGLSupported, setWebGLSupported] = useState(true);

  useEffect(() => {
    // Only disable 3D canvas if WebGL is truly not supported by the device
    setWebGLSupported(isWebGLAvailable());
  }, []);

  // Tapping a pill on mobile:
  // - First tap: selects project and crossfades background
  // - Second tap: opens the link (if available)
  const handlePillClick = (proj: Project) => {
    if (activeProject?.id === proj.id) {
      if (!proj.isDemoOnly) {
        const targetUrl = proj.liveUrl || proj.repoUrl;
        if (targetUrl) {
          window.open(targetUrl, "_blank", "noopener,noreferrer");
        }
      }
    } else {
      setActiveProject(proj);
    }
  };

  const handleOpenProject = (proj: Project) => {
    if (proj.isDemoOnly) return;
    const targetUrl = proj.liveUrl || proj.repoUrl;
    if (targetUrl) {
      window.open(targetUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-[100svh] flex flex-col justify-between px-4 sm:px-8 lg:px-16 pt-24 sm:pt-28 pb-8 sm:pb-10 overflow-hidden select-none max-w-full"
    >
      {/* Background layer: 3D Scene rendered on all devices, gradient fallback only if WebGL fails */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        {webGLSupported ? (
          <CanvasErrorBoundary fallback={<CSSGradientFallback />}>
            <ThreeHeroCanvas />
          </CanvasErrorBoundary>
        ) : (
          <CSSGradientFallback />
        )}
      </div>

      {/* Desktop Readability: Left-to-Right gradient overlay between 3D shape and text */}
      <div
        className="absolute inset-0 z-10 pointer-events-none hidden md:block w-[65%]"
        style={{
          background:
            "linear-gradient(to right, rgba(10, 10, 11, 0.88) 0%, rgba(10, 10, 11, 0.75) 45%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* Mobile Readability: Dark gradient overlay behind top text and bottom pills, transparent window for the 3D knot */}
      <div
        className="absolute inset-0 z-10 pointer-events-none md:hidden w-full h-full"
        style={{
          background:
            "linear-gradient(to bottom, rgba(10, 10, 11, 0.92) 0%, rgba(10, 10, 11, 0.8) 26%, transparent 32%, transparent 74%, rgba(10, 10, 11, 0.85) 84%, rgba(10, 10, 11, 0.96) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Crossfade Project Background Overlay on hover/tap */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: "easeInOut" }}
            className="absolute inset-0 z-10 pointer-events-none overflow-hidden"
            style={{ background: activeProject.colorTheme.gradient }}
          >
            <div
              className="absolute top-1/3 right-1/4 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] rounded-full blur-[140px] opacity-50"
              style={{ backgroundColor: activeProject.colorTheme.glow }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Header Area: Headline & Sub-Paragraph */}
      <div className="relative z-20 max-w-7xl w-full mx-auto flex flex-col items-start pt-2 sm:pt-4">
        {/* Headline & Paragraph on the left: keeps entire right area clear for 3D knot */}
        <div className="flex flex-col relative w-full max-w-2xl lg:max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[clamp(1.75rem,4.5vw,3.6rem)] tracking-tight leading-[1.14] text-text"
          >
            <span className="block font-normal xl:whitespace-nowrap">
              I build AI agents and web products,
            </span>
            <span className="block font-normal italic ml-3 sm:ml-8 md:ml-14 lg:ml-20 xl:ml-24 text-text/90 xl:whitespace-nowrap">
              and work close to the{" "}
              <span className="text-[var(--accent)] font-normal not-italic">
                silicon
              </span>
              .
            </span>
          </motion.h1>

          {/* Hero Paragraph Card: directly under headline, left aligned, mt-6 sm:mt-8 (32px), max width 480px */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 sm:mt-8 p-4 sm:p-5 rounded-2xl border border-border shadow-lg w-full max-w-[480px]"
            style={{
              backgroundColor: "rgba(18, 18, 20, 0.85)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
            }}
          >
            <p className="text-xs sm:text-sm leading-relaxed text-text-muted">
              AI Agents &amp; Custom Web Developer. EE undergrad at UET Lahore with
              hands on embedded systems and silicon verification work. Open to
              internships, full time roles and freelance projects.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Middle Dynamic Showcase Area (Crossfaded when a project is hovered or tapped) */}
      <div className="relative z-20 max-w-7xl w-full mx-auto my-auto min-h-[140px] sm:min-h-[160px] flex items-center py-4">
        <AnimatePresence mode="wait">
          {activeProject ? (
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="w-full max-w-2xl flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 p-5 sm:p-7 rounded-3xl glass-panel border border-border shadow-2xl backdrop-blur-xl"
            >
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-2.5">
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
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded-full border border-border bg-surface text-text-muted">
                    {activeProject.status}
                  </span>
                </div>

                <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl text-text font-normal tracking-tight mb-2">
                  {activeProject.title}
                </h2>
                <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                  {activeProject.description}
                </p>
              </div>

              {/* Action buttons on the hover/tap view */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 shrink-0 pt-2 lg:pt-0">
                {/* Mobile Open project button */}
                {!activeProject.isDemoOnly && (
                  <button
                    onClick={() => handleOpenProject(activeProject)}
                    className="flex sm:hidden items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[var(--accent)] text-black hover:opacity-90 transition-opacity shadow-sm"
                  >
                    <span>Open project</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}

                {/* Desktop Live link */}
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium bg-[var(--accent)] text-black hover:opacity-90 transition-opacity shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    <span>Live</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                {/* Desktop Code link */}
                {activeProject.repoUrl && (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium border border-border bg-surface hover:border-[var(--accent)] text-text transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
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

      {/* Hero Bottom: Project pills (stacked vertically on mobile, horizontal on desktop) */}
      <div className="relative z-20 max-w-7xl w-full mx-auto flex flex-col sm:flex-row items-start sm:items-end justify-between gap-5">
        <div className="flex flex-col gap-2 w-full sm:w-auto">
          <span className="text-[11px] uppercase tracking-widest text-text-muted font-mono mb-0.5">
            Featured Projects (Tap or hover)
          </span>

          {/* Vertical list on mobile, horizontal row on desktop */}
          <div className="flex flex-col sm:flex-row flex-wrap sm:flex-nowrap gap-2 sm:gap-2.5 w-full sm:w-auto">
            {PROJECTS.map((proj) => {
              const isActive = activeProject?.id === proj.id;
              return (
                <button
                  key={proj.id}
                  onMouseEnter={() => setActiveProject(proj)}
                  onMouseLeave={() => {}}
                  onFocus={() => setActiveProject(proj)}
                  onClick={() => handlePillClick(proj)}
                  aria-label={`${proj.title}: ${proj.tags.join(", ")}`}
                  className={`group relative flex items-center justify-between sm:justify-start gap-2.5 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full border text-xs sm:text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                    isActive
                      ? "border-[var(--accent)] bg-surface text-text shadow-[0_0_15px_rgba(232,176,75,0.15)]"
                      : "border-border bg-surface/50 text-text hover:border-text-muted hover:bg-surface"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-text-muted group-hover:text-[var(--accent)] transition-colors">
                      {proj.number}
                    </span>
                    <span>{proj.title}</span>
                  </div>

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

        {/* Scroll indicator (desktop only) */}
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
