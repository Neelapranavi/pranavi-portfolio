import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Terminal as TerminalIcon } from "lucide-react";
import IdentityMark from "./IdentityMark";
import { HERO_DATA, SITE_META } from "../data/portfolioData";

export default function Hero({ onOpenTerminal }) {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const gridY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 40]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <section
      id="index"
      ref={sectionRef}
      className="relative min-h-screen pt-14 flex flex-col justify-between overflow-hidden border-b border-[rgba(242,244,240,0.1)]"
    >
      {/* Animated subtle engineering grid background */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: gridY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lab-grid-bg opacity-80"
      />

      {/* Subtle architectural vertical hairline guide */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[8%] hidden lg:block w-px bg-[rgba(242,244,240,0.05)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-[28%] hidden lg:block w-px bg-[rgba(242,244,240,0.05)]"
      />

      {/* Top Metadata Strip */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 pt-6 sm:pt-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[rgba(242,244,240,0.1)]"
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono-tech text-[11px] tracking-[0.18em]">
            <div className="inline-flex items-center gap-2 text-[#F2F4F0]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                {!prefersReducedMotion && (
                  <span className="animate-ping absolute inline-flex h-full w-full bg-[#C8FF00] opacity-75" />
                )}
                <span className="relative inline-flex h-2 w-2 bg-[#C8FF00]" />
              </span>
              <span>SYSTEM STATUS:</span>
              <span className="text-[#C8FF00]">{SITE_META.status}</span>
            </div>
            <span className="text-[#697067] hidden sm:inline">//</span>
            <div className="text-[#A2A89F]">
              LOCATION: <span className="text-[#F2F4F0]">{SITE_META.location}</span>
            </div>
          </div>

          <IdentityMark size={38} />
        </motion.div>
      </div>

      {/* Main Editorial Asymmetrical Composition */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: titleY }}
        className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 py-10 sm:py-14 my-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          {/* Dominant Name Block */}
          <div className="lg:col-span-8">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="font-mono-tech text-[11px] tracking-[0.22em] text-[#697067] mb-4"
            >
              00 / RESEARCHER &amp; SYSTEMS BUILDER
            </motion.div>

            <h1 className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.88] text-[clamp(3.25rem,11.5vw,9.25rem)] text-[#F2F4F0]">
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
                className="block"
              >
                {SITE_META.firstName}
              </motion.span>
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.16 }}
                className="block sm:pl-8 md:pl-16"
              >
                PRANAVI
                <span className="text-[#C8FF00]">.</span>
              </motion.span>
            </h1>

            {/* Discipline Ribbon */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="mt-8 flex flex-wrap items-center gap-2 sm:gap-3"
            >
              {HERO_DATA.disciplines.map((item, idx) => (
                <React.Fragment key={item}>
                  <span className="font-mono-tech text-[11px] sm:text-xs tracking-[0.16em] px-2.5 py-1 border border-[rgba(242,244,240,0.14)] bg-[#101110] text-[#F2F4F0]">
                    {item}
                  </span>
                  {idx < HERO_DATA.disciplines.length - 1 && (
                    <span className="text-[#697067] font-mono-tech text-xs hidden sm:inline">
                      /
                    </span>
                  )}
                </React.Fragment>
              ))}
            </motion.div>
          </div>

          {/* Asymmetrical Right Rail: Statements & Actions */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 lg:border-l border-[rgba(242,244,240,0.12)] lg:pl-8 flex flex-col justify-between gap-8"
          >
            <div className="space-y-2 border-t lg:border-t-0 pt-6 lg:pt-0 border-[rgba(242,244,240,0.1)]">
              <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#C8FF00] mb-3">
                // CORE DIRECTIVE
              </p>
              {HERO_DATA.statements.map((line) => (
                <p
                  key={line}
                  className="font-display text-lg sm:text-xl font-medium tracking-[-0.02em] text-[#F2F4F0]"
                >
                  {line}
                </p>
              ))}
              <p className="text-sm text-[#A2A89F] pt-2 leading-relaxed">
                Computer Science Engineering student specializing in Artificial Intelligence,
                Machine Learning, Generative AI, and Python backend systems.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                className="group w-full inline-flex items-center justify-between px-4 py-3.5 bg-[#C8FF00] text-[#080909] font-mono-tech text-xs font-semibold tracking-[0.16em] hover:bg-[#d8ff45] transition-colors cursor-pointer"
              >
                <span>[ EXPLORE PROJECTS ]</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="group w-full inline-flex items-center justify-between px-4 py-3.5 border border-[rgba(242,244,240,0.2)] bg-[#101110] text-[#F2F4F0] font-mono-tech text-xs tracking-[0.16em] hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors cursor-pointer"
              >
                <span>[ CONNECT WITH ME ]</span>
                <ArrowUpRight className="w-4 h-4 text-[#697067] group-hover:text-[#C8FF00] transition-colors" />
              </button>

              <button
                type="button"
                onClick={onOpenTerminal}
                className="inline-flex items-center gap-2 pt-1 font-mono-tech text-[11px] tracking-[0.16em] text-[#A2A89F] hover:text-[#C8FF00] transition-colors w-fit cursor-pointer"
              >
                <TerminalIcon className="w-3.5 h-3.5 text-[#C8FF00]" />
                <span>OR LAUNCH PRANAVI.EXE TERMINAL →</span>
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Scroll Strip */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 pb-6">
        <div className="pt-4 border-t border-[rgba(242,244,240,0.1)] flex items-center justify-between font-mono-tech text-[11px] tracking-[0.18em] text-[#697067]">
          <span>INDEX // 00</span>
          <button
            type="button"
            onClick={() => scrollToSection("about")}
            className="inline-flex items-center gap-2 text-[#A2A89F] hover:text-[#C8FF00] transition-colors cursor-pointer"
          >
            <span>SCROLL TO EXPLORE</span>
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 3, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            >
              <ArrowDown className="w-3.5 h-3.5 text-[#C8FF00]" />
            </motion.span>
          </button>
        </div>
      </div>
    </section>
  );
}
