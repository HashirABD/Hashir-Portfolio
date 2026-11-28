"use client";

import React, { useState } from "react";
import { TopBar } from "@/components/TopBar";
import { MenuOverlay } from "@/components/MenuOverlay";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Top Bar Navigation */}
      <TopBar onOpenMenu={() => setIsMenuOpen(true)} />

      {/* Full-Screen Animated Menu Overlay */}
      <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      {/* Main Content */}
      <main id="main-content" className="relative">
        <Hero />
        <AboutSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      {/* Site Footer */}
      <Footer />
    </div>
  );
}
