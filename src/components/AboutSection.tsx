"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { SKILLS, SERVICES, WHAT_I_DO, SOCIAL_LINKS } from "@/types/portfolio";

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto overflow-hidden w-full"
    >
      {/* Single Centred Column: max-w-[760px] */}
      <div className="max-w-[760px] mx-auto w-full flex flex-col items-center gap-12 sm:gap-16">
        {/* a. Section Label */}
        <div className="flex items-center gap-3 w-full">
          <span className="font-mono text-xs text-text-muted uppercase tracking-widest">
            02 / Profile &amp; Background
          </span>
          <div className="h-[1px] flex-1 bg-border" />
        </div>

        {/* b. Centred Photo Block (~220px wide, 4/5 ratio, rounded corners, natural colours) */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45 }}
          className="flex flex-col items-center text-center"
        >
          <div className="relative w-[220px] aspect-[4/5] overflow-hidden border border-border shadow-md bg-surface rounded-2xl">
            <Image
              src={SOCIAL_LINKS.photoPath}
              alt="Hashir Abdullah - EE Undergrad, UET Lahore"
              fill
              priority
              sizes="220px"
              className="object-cover object-[center_top]"
            />
          </div>

          <div className="mt-4">
            <h3 className="font-serif text-xl sm:text-2xl text-text tracking-wide">
              Hashir Abdullah
            </h3>
            <p className="text-xs sm:text-sm text-text-muted font-sans mt-0.5">
              EE Undergrad, UET Lahore
            </p>
          </div>
        </motion.div>

        {/* c. Centred Headline */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45 }}
          className="w-full text-center"
        >
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] tracking-tight text-text leading-snug">
            Engineering intelligence across software and silicon.
          </h2>
        </motion.div>

        {/* d. Short Centred Paragraph (max 3 short lines) */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45 }}
          className="w-full text-center"
        >
          <p className="text-base sm:text-lg text-text-muted leading-relaxed font-sans font-light max-w-2xl mx-auto">
            I build AI agents and custom websites, and I work on embedded systems and silicon verification. I turn ideas into fast, working products. Open to internships, full time roles and freelance projects.
          </p>
        </motion.div>

        {/* e. "What I do" Two Cards (side by side on desktop, stacked on mobile) */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45 }}
          className="w-full"
        >
          <h3 className="text-xs font-mono uppercase tracking-widest text-text-muted mb-3 sm:mb-4 text-left">
            What I Do
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            {WHAT_I_DO.map((column) => (
              <div
                key={column.title}
                className="p-5 sm:p-6 rounded-2xl glass-panel border border-border bg-surface/40 hover:border-text-muted transition-colors text-left"
              >
                <h4 className="font-medium text-sm text-text mb-3 tracking-wide">
                  {column.title}
                </h4>
                <ul className="flex flex-col gap-2">
                  {column.items.map((item) => (
                    <li
                      key={item}
                      className="text-xs sm:text-sm text-text-muted font-sans"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        {/* f. Services Chips and Skills Chips (left-aligned within the column) */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45 }}
          className="w-full flex flex-col gap-8 text-left"
        >
          {/* Services */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-text-muted mb-3">
              Services
            </h3>
            <div className="flex flex-wrap gap-2">
              {SERVICES.map((service) => (
                <span
                  key={service}
                  className="px-3.5 py-1.5 rounded-full border border-border bg-surface/50 text-xs font-mono text-text-muted"
                >
                  {service}
                </span>
              ))}
            </div>
          </div>

          {/* Skills and technologies */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-text-muted mb-3">
              Skills and technologies
            </h3>
            <div className="flex flex-wrap gap-2">
              {SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-full border border-border bg-surface/40 text-xs font-medium text-text-muted hover:border-[var(--accent)] hover:text-text transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
