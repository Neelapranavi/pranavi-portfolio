import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { ABOUT_DATA } from "../data/portfolioData";

export default function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 border-b border-[rgba(242,244,240,0.1)] bg-[#0A0B0B]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <SectionHeader
          code={ABOUT_DATA.sectionCode}
          meta="PROFILE_SPEC // HYDERABAD"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Editorial Statement + Bio */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <h3 className="font-display text-2xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.12] tracking-[-0.03em] text-[#F2F4F0] mb-8">
              {ABOUT_DATA.statement}
            </h3>

            <div className="space-y-5 text-[#A2A89F] text-base sm:text-[17px] leading-[1.75] max-w-2xl">
              {ABOUT_DATA.paragraphs.map((paragraph, index) => (
                <p key={index} className="border-l border-[rgba(242,244,240,0.12)] pl-5">
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Compact Technical Identity Panel */}
          <motion.aside
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Technical Identity Specifications"
            className="lg:col-span-5 border border-[rgba(242,244,240,0.14)] bg-[#101110]"
          >
            <div className="px-5 py-3.5 border-b border-[rgba(242,244,240,0.12)] flex items-center justify-between bg-[#141615]">
              <span className="font-mono-tech text-[11px] tracking-[0.2em] text-[#F2F4F0]">
                TECHNICAL IDENTITY MATRIX
              </span>
              <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#C8FF00]">
                [ NP_01 ]
              </span>
            </div>

            <dl className="divide-y divide-[rgba(242,244,240,0.09)]">
              {ABOUT_DATA.identityPanel.map((row) => {
                const isStatus = row.key === "CURRENT STATUS";
                return (
                  <div
                    key={row.key}
                    className="px-5 py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline hover:bg-[#161817] transition-colors"
                  >
                    <dt className="sm:col-span-4 font-mono-tech text-[11px] tracking-[0.15em] text-[#697067]">
                      {row.key}
                    </dt>
                    <dd
                      className={`sm:col-span-8 font-mono-tech text-xs tracking-[0.08em] ${
                        isStatus ? "text-[#C8FF00]" : "text-[#F2F4F0]"
                      }`}
                    >
                      {row.value}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
