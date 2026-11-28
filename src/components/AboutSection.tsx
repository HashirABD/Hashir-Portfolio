"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const ROWS = [
  {
    number: "01",
    title: "AI Agents",
    description: "Chat assistants and automations that answer questions and save time.",
  },
  {
    number: "02",
    title: "Custom Websites",
    description: "Fast, clean websites and web apps for businesses.",
  },
  {
    number: "03",
    title: "Embedded and Silicon",
    description: "C firmware and SystemVerilog verification, close to the hardware.",
  },
];

const TOOLS = [
  "Python",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "SystemVerilog",
  "C Firmware",
  "Vercel",
  "GitHub",
];

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);

  const handleMouseEnter = (idx: number) => {
    if (typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches) {
      setHoveredRow(idx);
    }
  };

  const handleMouseLeave = () => {
    setHoveredRow(null);
  };

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto overflow-hidden w-full"
    >
      {/* One column, max-width about 900px, generous spacing */}
      <div className="max-w-[900px] mx-auto w-full flex flex-col gap-10 sm:gap-14">
        {/* 1. Small Section Label */}
        <div className="flex items-center gap-3 w-full">
          <span className="font-mono text-xs text-text-muted uppercase tracking-widest">
            02 / Profile &amp; Background
          </span>
          <div className="h-[1px] flex-1 bg-border" />
        </div>

        {/* 2. Intro Row: Round Photo (~88px, natural colors) beside name and line */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45 }}
          className="flex items-center gap-4 sm:gap-5 w-full"
        >
          <div className="relative w-[88px] h-[88px] rounded-full overflow-hidden border border-border shadow-sm shrink-0 bg-surface">
            <Image
              src="/Hashir-Abdullah.png"
              alt="Hashir Abdullah"
              fill
              sizes="88px"
              priority
              className="object-cover object-[center_top]"
            />
          </div>

          <div>
            <h3 className="font-serif text-2xl sm:text-3xl text-text font-normal tracking-wide">
              Hashir Abdullah
            </h3>
            <p className="text-sm sm:text-base text-text-muted font-sans mt-0.5">
              EE Undergrad, UET Lahore
            </p>
          </div>
        </motion.div>

        {/* 3 & 4. Large Headline and Short Sentence */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45 }}
          className="flex flex-col gap-3 w-full text-left"
        >
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-text font-normal tracking-tight leading-tight">
            Software on top. Silicon underneath.
          </h2>
          <p className="text-base sm:text-lg text-text-muted font-sans font-light leading-relaxed">
            Open to internships, full time roles and freelance projects.
          </p>
        </motion.div>

        {/* 5. Three Large Rows Separated by Thin Divider Lines */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45 }}
          className="w-full border-t border-border"
        >
          {ROWS.map((row, idx) => {
            const isHovered = hoveredRow === idx;
            const isDimmed = hoveredRow !== null && hoveredRow !== idx;

            return (
              <div
                key={row.number}
                onMouseEnter={() => handleMouseEnter(idx)}
                onMouseLeave={handleMouseLeave}
                className={`py-6 sm:py-8 border-b border-border transition-all duration-300 w-full ${
                  isDimmed ? "opacity-35" : "opacity-100"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2.5 sm:gap-6 w-full">
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className="font-mono text-xs sm:text-sm text-text-muted shrink-0">
                      {row.number}
                    </span>
                    <div className="relative inline-block">
                      <h3
                        className={`font-serif text-2xl sm:text-3xl lg:text-4xl font-normal tracking-tight transition-colors duration-300 ${
                          isHovered ? "text-[var(--accent)]" : "text-text"
                        }`}
                      >
                        {row.title}
                      </h3>
                      <span
                        className={`absolute left-0 -bottom-1 h-[1.5px] bg-[var(--accent)] transition-all duration-300 ease-out pointer-events-none ${
                          isHovered ? "w-full opacity-100" : "w-0 opacity-0"
                        }`}
                      />
                    </div>
                  </div>
                  <p className="text-sm sm:text-base text-text-muted font-sans font-light sm:text-right max-w-sm sm:max-w-md pl-8 sm:pl-0">
                    {row.description}
                  </p>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* 6. Tools Chips */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45 }}
          className="w-full flex flex-col gap-3.5 text-left"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-text-muted">
            TOOLS
          </span>
          <div className="flex flex-wrap gap-2 sm:gap-2.5">
            {TOOLS.map((tool) => (
              <span
                key={tool}
                className="px-3.5 py-1.5 rounded-full border border-border bg-surface/50 text-xs font-mono text-text-muted hover:border-[var(--accent)] hover:text-text transition-colors"
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
