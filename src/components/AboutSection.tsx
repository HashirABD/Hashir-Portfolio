"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { SKILLS, SERVICES, WHAT_I_DO, SOCIAL_LINKS } from "@/types/portfolio";

export function AboutSection() {
  return (
    <section id="about" className="relative py-28 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-16">
        <span className="font-mono text-xs text-text-muted uppercase tracking-widest">
          02 / Profile &amp; Background
        </span>
        <div className="h-[1px] flex-1 bg-border" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Photo with natural colors, 24px rounded frame, no glass card overlay, and plain text underneath */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-start sticky top-28">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-[320px] sm:max-w-[350px] md:max-w-[380px]"
          >
            {/* Photo container: border radius 24px, 4/5 aspect ratio, 1px neutral border, soft shadow */}
            <div
              className="relative w-full aspect-[4/5] overflow-hidden border border-border shadow-lg bg-surface"
              style={{ borderRadius: "24px" }}
            >
              <Image
                src={SOCIAL_LINKS.photoPath}
                alt="Hashir Abdullah - EE Undergrad, UET Lahore"
                fill
                priority
                sizes="(max-width: 640px) 320px, 380px"
                className="object-cover object-[center_top]"
              />
            </div>

            {/* Plain text below photo: serif name and muted subtitle */}
            <div className="mt-4 text-center lg:text-left">
              <h3 className="font-serif text-2xl text-text tracking-wide">
                Hashir Abdullah
              </h3>
              <p className="text-sm text-text-muted font-sans mt-0.5">
                EE Undergrad, UET Lahore
              </p>
            </div>
          </motion.div>
        </div>

        {/* Content: Bio, What I Do, Services & Skills */}
        <div className="lg:col-span-7 flex flex-col gap-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="flex flex-col gap-5"
          >
            <span className="text-xs font-mono uppercase tracking-widest text-text-muted">
              About Hashir
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight text-text leading-tight">
              Engineering intelligence across software and silicon.
            </h2>

            <p className="text-base sm:text-lg text-text-muted leading-relaxed font-sans font-light">
              I am an EE undergrad at UET Lahore, graduating in 2027, building AI
              agents, custom websites and embedded systems projects. I turn ideas
              into fast, working products, from clean web apps to automation
              workflows that save time. My electrical engineering background gives
              me hands on experience in embedded systems and silicon
              verification. I am open to internships, full time roles and
              freelance projects with international clients.
            </p>
          </motion.div>

          {/* "What I do" section: Two columns of equal size */}
          <div className="pt-2">
            <h3 className="text-xs font-mono uppercase tracking-widest text-text-muted mb-4">
              What I Do
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WHAT_I_DO.map((column) => (
                <div
                  key={column.title}
                  className="p-5 rounded-2xl glass-panel border border-border bg-surface/40 hover:border-text-muted transition-colors"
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
          </div>

          {/* Services row of plain chips */}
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

          {/* Core Skills Chips */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-text-muted mb-3">
              Skills &amp; Technologies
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
        </div>
      </div>
    </section>
  );
}
