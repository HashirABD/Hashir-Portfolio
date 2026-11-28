"use client";

import React from "react";
import { ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-border py-12 px-5 sm:px-10 lg:px-16 max-w-7xl mx-auto overflow-hidden w-full">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1">
          <div className="font-serif text-lg text-text tracking-wide">
            Hashir Abdullah
          </div>
          <p className="text-xs text-text-muted font-sans">
            AI Agents, Web Products, Embedded Systems &amp; Silicon Verification, UET Lahore &apos;27
          </p>
        </div>

        <div className="flex items-center gap-6">
          <span className="text-xs font-mono text-text-muted">
            © {new Date().getFullYear()} All rights reserved.
          </span>

          <button
            onClick={scrollToTop}
            aria-label="Scroll back to top of page"
            className="group flex items-center gap-2 px-3 py-1.5 rounded-full border border-border hover:border-[var(--accent)] text-xs font-mono text-text-muted hover:text-text transition-all duration-200"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
