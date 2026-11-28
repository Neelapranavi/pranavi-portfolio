import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X, Terminal as TerminalIcon } from "lucide-react";
import { NAV_ITEMS, SITE_META } from "../data/portfolioData";

export default function Navbar({ activeSection, onOpenTerminal }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 border-b ${
        scrolled
          ? "bg-[#080909]/92 backdrop-blur-sm border-[rgba(242,244,240,0.12)]"
          : "bg-[#080909]/75 border-[rgba(242,244,240,0.07)]"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-14 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a
          href="#index"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("index");
          }}
          className="inline-flex items-center gap-2.5 group"
          aria-label="PRANAVI.EXE Home"
        >
          <span className="w-2 h-2 bg-[#C8FF00] transition-transform duration-200 group-hover:scale-125" />
          <span className="font-mono-tech text-xs sm:text-sm font-semibold tracking-[0.18em] text-[#F2F4F0]">
            {SITE_META.brand}
          </span>
          <span className="hidden sm:inline-block font-mono-tech text-[10px] tracking-[0.14em] text-[#697067] border border-[rgba(242,244,240,0.12)] px-1.5 py-0.5">
            {SITE_META.mark}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? "page" : undefined}
                className={`relative px-3 py-1.5 font-mono-tech text-[11px] tracking-[0.18em] transition-colors ${
                  isActive
                    ? "text-[#C8FF00]"
                    : "text-[#A2A89F] hover:text-[#F2F4F0]"
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  {isActive && (
                    <span className="w-1 h-1 bg-[#C8FF00]" aria-hidden="true" />
                  )}
                  {item.label}
                </span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute bottom-0 left-3 right-3 h-[1px] bg-[#C8FF00]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions: Terminal + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenTerminal}
            className="inline-flex items-center gap-2 px-3 py-1.5 border border-[rgba(242,244,240,0.16)] bg-[#101110] hover:border-[#C8FF00] hover:text-[#C8FF00] text-[#F2F4F0] font-mono-tech text-[11px] tracking-[0.15em] transition-colors cursor-pointer"
            aria-label="Open interactive PRANAVI.EXE terminal"
            title="Open Terminal (Press ` or Ctrl+K)"
          >
            <TerminalIcon className="w-3.5 h-3.5 text-[#C8FF00]" aria-hidden="true" />
            <span className="hidden sm:inline">TERMINAL</span>
            <span className="hidden md:inline text-[#697067] text-[10px]">[⌘K]</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 border border-[rgba(242,244,240,0.16)] bg-[#101110] text-[#F2F4F0] hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors cursor-pointer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: "auto" }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden bg-[#0D0E0E] border-b border-[rgba(242,244,240,0.12)]"
          >
            <nav aria-label="Mobile Navigation" className="px-4 py-4 flex flex-col divide-y divide-[rgba(242,244,240,0.07)]">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`py-3 flex items-center justify-between font-mono-tech text-xs tracking-[0.2em] ${
                      isActive ? "text-[#C8FF00]" : "text-[#A2A89F]"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-[#697067]">0{idx}</span>
                      <span>{item.label}</span>
                    </span>
                    {isActive && (
                      <span className="text-[10px] text-[#C8FF00]">ACTIVE</span>
                    )}
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
