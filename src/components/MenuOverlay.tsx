"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  MessageCircle,
  Mail,
  Copy,
  Check,
} from "lucide-react";
import { SOCIAL_LINKS } from "@/types/portfolio";

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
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

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
      setTimeout(() => closeBtnRef.current?.focus(), 100);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleLinkClick = (targetId: string) => {
    onClose();
    setTimeout(() => {
      if (targetId === "hero") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const elem = document.getElementById(targetId);
        elem?.scrollIntoView({ behavior: "smooth" });
      }
    }, 250);
  };

  const navLinks = [
    { label: "Home", target: "hero", num: "01" },
    { label: "Projects", target: "projects", num: "02" },
    { label: "About", target: "about", num: "03" },
    { label: "Contact", target: "contact", num: "04" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Site Navigation Menu"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 bg-[#FFFFFF] text-neutral-900 flex flex-col justify-between p-5 sm:p-10 lg:p-16 overflow-y-auto max-w-full overflow-x-hidden"
        >
          {/* Top header within menu */}
          <div className="flex items-center justify-between border-b border-neutral-200 pb-6">
            <span className="font-serif text-xl tracking-tight text-neutral-900">
              Hashir Abdullah
            </span>
            <button
              ref={closeBtnRef}
              onClick={onClose}
              aria-label="Close navigation menu"
              className="group flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-300 bg-neutral-50 hover:bg-neutral-100 hover:border-neutral-400 text-sm font-medium text-neutral-800 transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8B04B]"
            >
              <span>Close</span>
              <X className="w-4 h-4 text-neutral-600 group-hover:rotate-90 transition-transform duration-200" />
            </button>
          </div>

          {/* Main 3-column menu body */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 my-auto py-10 items-center">
            {/* Left: Large serif links with single amber hover underline */}
            <div className="lg:col-span-5 flex flex-col gap-6 sm:gap-8">
              <span className="text-xs uppercase tracking-widest text-neutral-400 font-mono">
                Index / Navigation
              </span>
              <nav className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <button
                    key={link.target}
                    onClick={() => handleLinkClick(link.target)}
                    className="group flex items-baseline gap-4 text-left transition-transform duration-200 hover:translate-x-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8B04B] rounded-lg p-1 w-fit"
                  >
                    <span className="font-mono text-xs text-neutral-400">
                      {link.num}
                    </span>
                    <span className="font-serif text-4xl sm:text-5xl lg:text-6xl text-neutral-900 relative inline-block">
                      {link.label}
                      {/* Single amber hover underline */}
                      <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#E8B04B] transition-all duration-300 group-hover:w-full" />
                    </span>
                    <ArrowUpRight className="w-5 h-5 text-neutral-400 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:text-[#B8801A] transition-all" />
                  </button>
                ))}
              </nav>
            </div>

            {/* Centre: Visual panel mentioning Embedded Systems & Silicon Verification */}
            <div className="hidden lg:flex lg:col-span-4 items-center justify-center p-4">
              <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden border border-neutral-200 shadow-xl bg-neutral-900 p-8 flex flex-col justify-between text-white">
                <div>
                  <span className="font-mono text-xs text-neutral-400 uppercase tracking-widest block mb-2">
                    Profile Overview
                  </span>
                  <h3 className="font-serif text-3xl tracking-tight text-white mb-2">
                    Hashir Abdullah
                  </h3>
                  <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                    AI Agents, Custom Web Development, Embedded Systems and
                    Silicon Verification.
                  </p>
                </div>

                <div className="border-t border-neutral-800 pt-5 flex flex-col gap-3">
                  <div>
                    <span className="text-[11px] font-mono text-[#E8B04B] block mb-1">
                      Focus Areas
                    </span>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      Autonomous AI Agents, Full-Stack Web, Embedded Firmware,
                      SystemVerilog RTL &amp; Silicon Verification
                    </p>
                  </div>

                  <span className="text-[11px] font-mono text-neutral-500">
                    UET Lahore, Graduating 2027
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Direct Channels including Email Card in exact 3-row vertical layout */}
            {/* Right: Direct Channels including Email Card with CSS Container Query */}
            <div className="lg:col-span-3 flex flex-col gap-3 w-full min-w-0">
              <span className="text-xs uppercase tracking-widest text-neutral-400 font-mono mb-1">
                Direct Channels
              </span>

              {/* Email Card (CSS container: container-type inline-size, padding 20px, clamp(11px, 5.4cqw, 18px)) */}
              <div
                className="rounded-2xl border border-neutral-200 bg-neutral-50 flex flex-col gap-3"
                style={{
                  containerType: "inline-size",
                  width: "100%",
                  boxSizing: "border-box",
                  minWidth: 0,
                  overflow: "hidden",
                  padding: "20px",
                }}
              >
                {/* Row 1: Label and icon */}
                <div className="flex items-center gap-2 text-neutral-500 min-w-0">
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  <span className="text-[11px] font-mono uppercase tracking-wider truncate">
                    EMAIL ADDRESS
                  </span>
                </div>

                {/* Row 2: Full email on one line, container query clamp, nowrap, display block, max-w-full */}
                <div className="w-full min-w-0 overflow-hidden" style={{ minWidth: 0 }}>
                  <a
                    href={`mailto:${SOCIAL_LINKS.email}?subject=${encodeURIComponent("Portfolio enquiry")}`}
                    onClick={handleComposeClick}
                    className="font-medium text-neutral-900 hover:text-[#B8801A] transition-colors select-all leading-tight"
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

                {/* Row 3: Copy and Compose buttons side by side below the address */}
                <div className="flex items-center gap-2 pt-0.5 min-w-0 flex-wrap">
                  <button
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-300 bg-white hover:bg-neutral-100 text-xs font-medium text-neutral-800 transition-colors shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-neutral-800" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-neutral-500" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`mailto:${SOCIAL_LINKS.email}?subject=${encodeURIComponent("Portfolio enquiry")}`}
                    onClick={handleComposeClick}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#E8B04B] hover:opacity-90 text-black text-xs font-medium transition-opacity shrink-0"
                  >
                    <span>Compose</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Download CV Card */}
              <a
                href={SOCIAL_LINKS.cvPath}
                download="Hashir-Abdullah-CV.pdf"
                className="group flex items-center justify-between p-3.5 rounded-2xl border border-neutral-200 bg-neutral-50 hover:border-[#E8B04B] hover:shadow-md transition-all duration-200 w-full min-w-0 overflow-hidden"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-white border border-neutral-200 text-neutral-800 flex items-center justify-center group-hover:border-[#E8B04B] transition-colors shrink-0">
                    <Download className="w-4 h-4 text-neutral-700" />
                  </div>
                  <div className="text-sm font-semibold text-neutral-900 truncate">
                    Download CV
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-[#B8801A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </a>

              {/* LinkedIn */}
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-3 rounded-2xl border border-neutral-200 bg-neutral-50 hover:border-[#E8B04B] hover:shadow-md transition-all duration-200 w-full min-w-0 overflow-hidden"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-white border border-neutral-200 text-neutral-700 flex items-center justify-center shrink-0">
                    <Linkedin className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-sm font-medium text-neutral-800 truncate">
                    LinkedIn
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-[#B8801A] transition-colors shrink-0" />
              </a>

              {/* GitHub */}
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-3 rounded-2xl border border-neutral-200 bg-neutral-50 hover:border-[#E8B04B] hover:shadow-md transition-all duration-200 w-full min-w-0 overflow-hidden"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-white border border-neutral-200 text-neutral-700 flex items-center justify-center shrink-0">
                    <Github className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-sm font-medium text-neutral-800 truncate">
                    GitHub
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-[#B8801A] transition-colors shrink-0" />
              </a>

              {/* Fiverr */}
              <a
                href={SOCIAL_LINKS.fiverr}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-3 rounded-2xl border border-neutral-200 bg-neutral-50 hover:border-[#E8B04B] hover:shadow-md transition-all duration-200 w-full min-w-0 overflow-hidden"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-white border border-neutral-200 text-neutral-700 flex items-center justify-center font-bold text-xs shrink-0">
                    fi
                  </div>
                  <div className="text-sm font-medium text-neutral-800 truncate">
                    Fiverr
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-[#B8801A] transition-colors shrink-0" />
              </a>

              {/* WhatsApp */}
              <a
                href={SOCIAL_LINKS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-3 rounded-2xl border border-neutral-200 bg-neutral-50 hover:border-[#E8B04B] hover:shadow-md transition-all duration-200 w-full min-w-0 overflow-hidden"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-white border border-neutral-200 text-neutral-700 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-neutral-800 truncate">
                      WhatsApp
                    </div>
                    <div className="text-[11px] font-mono text-neutral-500 truncate">
                      {SOCIAL_LINKS.whatsapp}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-[#B8801A] transition-colors shrink-0" />
              </a>
            </div>
          </div>

          {/* Footer inside menu */}
          <div className="border-t border-neutral-200 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-2">
            <span>© 2026 Hashir Abdullah, Built with Next.js &amp; React Three Fiber</span>
            <span>Embedded Systems &amp; Silicon Verification, UET Lahore &apos;27</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
