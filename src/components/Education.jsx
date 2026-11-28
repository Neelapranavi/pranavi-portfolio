import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { EDUCATION_DATA } from "../data/portfolioData";

export default function Education() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="relative py-20 sm:py-28 border-b border-[rgba(242,244,240,0.1)] bg-[#080909]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <SectionHeader
          code="06 / ACADEMIC RECORD"
          meta="DEGREE & FOUNDATION TIMELINE"
        />

        <div className="divide-y divide-[rgba(242,244,240,0.12)] border-y border-[rgba(242,244,240,0.12)]">
          {EDUCATION_DATA.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start hover:bg-[#0D0E0E] transition-colors px-2 sm:px-4"
            >
              <div className="lg:col-span-3 space-y-1">
                <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#C8FF00] block">
                  {edu.indexLabel}
                </span>
                <p className="font-mono-tech text-xs text-[#A2A89F]">
                  {edu.period}
                </p>
                <p className="font-mono-tech text-[11px] text-[#697067]">
                  {edu.location}
                </p>
              </div>

              <div className="lg:col-span-6 space-y-2">
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F2F4F0]">
                  {edu.institution}
                </h3>
                <p className="font-mono-tech text-xs tracking-[0.12em] text-[#F2F4F0]">
                  {edu.degree}
                </p>
                <p className="text-sm sm:text-base text-[#A2A89F]">
                  {edu.field}
                </p>
              </div>

              <div className="lg:col-span-3 lg:text-right flex lg:flex-col items-baseline lg:items-end justify-between gap-2">
                <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#697067]">
                  {edu.metricLabel}
                </span>
                <span className="font-display text-3xl sm:text-4xl font-bold text-[#C8FF00] tracking-tight">
                  {edu.metricValue}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
