"use client";

import React, { useEffect, useState } from "react";
import { Sun, Moon, Menu as MenuIcon } from "lucide-react";
import { useTheme } from "./ThemeProvider";

interface TopBarProps {
  onOpenMenu: () => void;
}

export function TopBar({ onOpenMenu }: TopBarProps) {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border py-3.5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Left: Menu button */}
          <div className="flex items-center">
            <button
              onClick={onOpenMenu}
              aria-label="Open menu navigation"
              className="group flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-surface/50 hover:bg-surface hover:border-[var(--accent)] text-sm font-medium transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <MenuIcon className="w-3.5 h-3.5 text-text-muted group-hover:text-text transition-colors duration-200" />
              <span className="tracking-wide text-text">Menu</span>
            </button>
          </div>

          {/* Centre: Hashir Abdullah */}
          <div className="text-center">
            <button
              onClick={scrollToTop}
              className="text-base sm:text-lg font-serif tracking-wide text-text hover:text-[var(--accent)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded px-2"
              aria-label="Hashir Abdullah - Scroll to top"
            >
              Hashir Abdullah
            </button>
          </div>

          {/* Right: ONLY the round theme toggle */}
          <div className="flex items-center">
            <button
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="w-9 h-9 rounded-full flex items-center justify-center border border-border bg-surface/50 hover:bg-surface hover:border-[var(--accent)] text-text transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-text-muted hover:text-[var(--accent)] transition-colors" />
              ) : (
                <Moon className="w-4 h-4 text-text-muted hover:text-[var(--accent)] transition-colors" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
