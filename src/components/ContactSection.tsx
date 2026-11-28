"use client";

import React, { useState } from "react";
import {
  Mail,
  MessageCircle,
  Linkedin,
  Github,
  Download,
  ArrowUpRight,
  Copy,
  Check,
} from "lucide-react";
import { SOCIAL_LINKS } from "@/types/portfolio";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    let success = false;
    if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(SOCIAL_LINKS.email);
        success = true;
      } catch {
        // Fallback to execCommand below
      }
    }
    if (!success && typeof document !== "undefined") {
      try {
        const textArea = document.createElement("textarea");
        textArea.value = SOCIAL_LINKS.email;
        textArea.style.position = "fixed";
        textArea.style.left = "-9999px";
        textArea.style.top = "-9999px";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        success = document.execCommand("copy");
        document.body.removeChild(textArea);
      } catch {
        // Ignore fallback errors
      }
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleComposeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (typeof window !== "undefined" && window.matchMedia && !window.matchMedia("(pointer: coarse)").matches) {
      e.preventDefault();
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        SOCIAL_LINKS.email
      )}&su=${encodeURIComponent("Portfolio enquiry")}`;
      window.open(gmailUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 px-5 sm:px-10 lg:px-16 max-w-7xl mx-auto overflow-hidden w-full"
    >
      {/* Subtle ambient lighting */}
      <div className="absolute bottom-0 right-1/4 w-[450px] h-[450px] rounded-full bg-[var(--accent-glow)] blur-[150px] pointer-events-none" />

      {/* Section Header */}
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-xs text-text-muted uppercase tracking-widest">
          04 / Get In Touch
        </span>
        <div className="h-[1px] flex-1 bg-border" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Call to Action */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-text font-normal tracking-tight leading-tight">
            Let&apos;s build something <span className="italic text-[var(--accent)]">remarkable</span> together.
          </h2>

          <p className="text-base sm:text-lg text-text-muted leading-relaxed font-sans font-light">
            Whether you need custom AI agents, responsive web applications, or
            embedded systems and silicon verification expertise, I am open to
            full-time roles, internships, and freelance projects.
          </p>

          {/* Big Download CV Button (Text is exactly "Download CV", primary amber styling) */}
          <div className="pt-2">
            <a
              href={SOCIAL_LINKS.cvPath}
              download="Hashir-Abdullah-CV.pdf"
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[var(--accent)] text-black hover:opacity-95 transition-all duration-200 font-medium text-base shadow-lg active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <Download className="w-5 h-5 text-black group-hover:-translate-y-0.5 transition-transform" />
              <span>Download CV</span>
            </a>
          </div>
        </div>

        {/* Right Contact Cards & Direct Buttons */}
        <div className="lg:col-span-6 flex flex-col gap-4 w-full min-w-0">
          {/* Email Card (Strict 3-Row Vertical Layout with CSS Container Query) */}
          <div
            className="rounded-3xl glass-panel border border-border flex flex-col gap-3.5"
            style={{
              containerType: "inline-size",
              width: "100%",
              boxSizing: "border-box",
              minWidth: 0,
              overflow: "hidden",
              padding: "20px",
            }}
          >
            {/* Row 1: The small label "EMAIL ADDRESS" and the mail icon */}
            <div className="flex items-center gap-2.5 text-text-muted min-w-0">
              <Mail className="w-4 h-4 text-text-muted shrink-0" />
              <span className="text-xs font-mono uppercase tracking-wider text-text-muted truncate">
                EMAIL ADDRESS
              </span>
            </div>

            {/* Row 2: Full email address on one line, container query clamp, nowrap, display block, max-w-full */}
            <div className="w-full min-w-0 overflow-hidden py-0.5" style={{ minWidth: 0 }}>
              <a
                href={`mailto:${SOCIAL_LINKS.email}?subject=${encodeURIComponent("Portfolio enquiry")}`}
                onClick={handleComposeClick}
                className="font-medium text-text hover:text-[var(--accent)] transition-colors select-all leading-snug"
                style={{
                  fontSize: "clamp(11px, 5.4cqw, 18px)",
                  whiteSpace: "nowrap",
                  display: "block",
                  maxWidth: "100%",
                }}
              >
                {SOCIAL_LINKS.email}
              </a>
            </div>

            {/* Row 3: Copy and Compose buttons side by side under the address with a small gap */}
            <div className="flex items-center gap-2.5 pt-1 min-w-0 flex-wrap">
              <button
                onClick={copyEmail}
                aria-label="Copy email address"
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border bg-surface hover:border-text-muted text-xs font-medium text-text transition-colors shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-text" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-text-muted" />
                    <span>Copy</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${SOCIAL_LINKS.email}?subject=${encodeURIComponent("Portfolio enquiry")}`}
                onClick={handleComposeClick}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--accent)] hover:opacity-90 text-black text-xs font-medium transition-opacity shrink-0"
              >
                <span>Compose</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* WhatsApp Card */}
          <a
            href={SOCIAL_LINKS.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-5 rounded-3xl glass-panel border border-border hover:border-[var(--accent)] hover:shadow-md transition-all duration-200 flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-2xl bg-surface text-text-muted flex items-center justify-center shrink-0 border border-border group-hover:text-text transition-colors">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase text-text-muted block mb-0.5">
                  WhatsApp Direct
                </span>
                <span className="text-base font-medium text-text group-hover:text-[var(--accent)] transition-colors">
                  {SOCIAL_LINKS.whatsapp}
                </span>
              </div>
            </div>
            <ArrowUpRight className="w-5 h-5 text-text-muted group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </a>

          {/* Social Grid: LinkedIn, GitHub, Fiverr */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* LinkedIn */}
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-4 rounded-2xl glass-panel border border-border hover:border-[var(--accent)] hover:shadow-md transition-all duration-200 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-surface text-text-muted flex items-center justify-center border border-border group-hover:text-text transition-colors">
                  <Linkedin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-text">
                    LinkedIn
                  </div>
                  <div className="text-[10px] text-text-muted font-mono">
                    hashir-abdullah
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-[var(--accent)] transition-colors" />
            </a>

            {/* GitHub */}
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-4 rounded-2xl glass-panel border border-border hover:border-[var(--accent)] hover:shadow-md transition-all duration-200 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-surface text-text-muted flex items-center justify-center border border-border group-hover:text-text transition-colors">
                  <Github className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-text">
                    GitHub
                  </div>
                  <div className="text-[10px] text-text-muted font-mono">
                    HashirABD
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-[var(--accent)] transition-colors" />
            </a>

            {/* Fiverr */}
            <a
              href={SOCIAL_LINKS.fiverr}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-4 rounded-2xl glass-panel border border-border hover:border-[var(--accent)] hover:shadow-md transition-all duration-200 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-surface text-text-muted flex items-center justify-center border border-border group-hover:text-text font-bold text-xs transition-colors">
                  fi
                </div>
                <div>
                  <div className="text-xs font-semibold text-text">
                    Fiverr
                  </div>
                  <div className="text-[10px] text-text-muted font-mono">
                    hashirabdull135
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-[var(--accent)] transition-colors" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
