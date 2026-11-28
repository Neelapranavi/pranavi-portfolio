import React, { useState, useEffect, useCallback } from "react";
import { MotionConfig, useReducedMotion } from "framer-motion";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Research from "./components/Research";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import CodingProfiles from "./components/CodingProfiles";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Terminal from "./components/Terminal";
import { NAV_ITEMS } from "./data/portfolioData";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("index");
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Track active section in viewport for Navbar indicator
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Global keyboard shortcut (Ctrl+K / Cmd+K or backtick) to toggle Terminal
  useEffect(() => {
    const handleKeyDown = (e) => {
      const targetTag = e.target?.tagName?.toLowerCase();
      const isInput =
        targetTag === "input" ||
        targetTag === "textarea" ||
        e.target?.isContentEditable;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsTerminalOpen((prev) => !prev);
      } else if (e.key === "`" && !isInput) {
        e.preventDefault();
        setIsTerminalOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleTerminalNavigate = useCallback(
    (sectionId) => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      }
    },
    [prefersReducedMotion]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080909] text-[#F2F4F0]">
        {/* Skip to main content link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#C8FF00] focus:text-[#080909] focus:font-mono-tech focus:text-xs"
        >
          Skip to main content
        </a>

        {/* Subtle full-viewport grain texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 lab-grain"
        />

        <Loader isVisible={isLoading} onComplete={() => setIsLoading(false)} />

        <Navbar
          activeSection={activeSection}
          onOpenTerminal={() => setIsTerminalOpen(true)}
        />

        <main id="main-content">
          <Hero onOpenTerminal={() => setIsTerminalOpen(true)} />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Research />
          <Education />
          <Certifications />
          <CodingProfiles />
          <Contact />
        </main>

        <Footer />

        <Terminal
          isOpen={isTerminalOpen}
          onClose={() => setIsTerminalOpen(false)}
          onNavigate={handleTerminalNavigate}
        />
      </div>
    </MotionConfig>
  );
}
