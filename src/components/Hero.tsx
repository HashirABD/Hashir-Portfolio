"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";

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
  const [webGLSupported, setWebGLSupported] = useState(true);

  useEffect(() => {
    setWebGLSupported(isWebGLAvailable());
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-[100svh] flex flex-col justify-center px-4 sm:px-8 lg:px-16 pt-24 sm:pt-28 pb-16 overflow-hidden select-none max-w-full"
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
        className="absolute inset-0 z-10 pointer-events-none hidden md:block w-[60%]"
        style={{
          background:
            "linear-gradient(to right, rgba(10, 10, 11, 0.92) 0%, rgba(10, 10, 11, 0.78) 50%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* Mobile Readability: Dark gradient overlay behind text */}
      <div
        className="absolute inset-0 z-10 pointer-events-none md:hidden w-full h-full"
        style={{
          background:
            "linear-gradient(to bottom, rgba(10, 10, 11, 0.92) 0%, rgba(10, 10, 11, 0.8) 40%, transparent 60%, rgba(10, 10, 11, 0.9) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Hero Content Area */}
      <div className="relative z-20 max-w-7xl w-full mx-auto flex flex-col items-start">
        <div className="flex flex-col relative w-full max-w-2xl lg:max-w-3xl">
          {/* Headline in two lines on desktop */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[clamp(2.1rem,5vw,4.25rem)] tracking-tight leading-[1.14] text-text"
          >
            <span className="block font-normal">
              I build AI agents and websites
            </span>
            <span className="block font-normal italic ml-3 sm:ml-8 md:ml-12 lg:ml-16 text-text/90">
              that <span className="text-[var(--accent)] font-normal not-italic">businesses</span> actually use.
            </span>
          </motion.h1>

          {/* Short plain sentence, no card or border */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-base sm:text-lg text-text-muted max-w-xl leading-relaxed font-sans font-light"
          >
            AI Agents and Custom Web Developer from Lahore. Open to internships, full time roles and freelance work.
          </motion.p>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("projects");
              }}
              className="px-7 py-3.5 rounded-full bg-[var(--accent)] text-black font-semibold text-sm hover:opacity-90 active:scale-95 transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              View my work
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("contact");
              }}
              className="px-7 py-3.5 rounded-full border border-border bg-surface/50 text-text hover:border-text-muted hover:bg-surface active:scale-95 transition-all font-medium text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              Contact me
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
