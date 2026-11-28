import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Award } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { CERTIFICATIONS_DATA } from "../data/portfolioData";

export default function Certifications() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="certifications"
      className="relative py-20 sm:py-28 border-b border-[rgba(242,244,240,0.1)] bg-[#0A0B0B]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <SectionHeader
          code="07 / VERIFIED LEARNING"
          meta="CREDENTIALS ARCHIVE"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-[rgba(242,244,240,0.1)] border border-[rgba(242,244,240,0.1)]">
          {CERTIFICATIONS_DATA.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="group p-5 sm:p-6 bg-[#0E0F0F] hover:bg-[#141615] transition-colors flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#697067] group-hover:text-[#C8FF00] transition-colors">
                    {cert.id}
                  </span>
                  <Award
                    className="w-4 h-4 text-[#697067] group-hover:text-[#C8FF00] transition-colors"
                    aria-hidden="true"
                  />
                </div>

                <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#C8FF00] block mb-2">
                  {cert.issuer}
                </span>

                <h3 className="font-display text-lg font-semibold text-[#F2F4F0] leading-snug">
                  {cert.title}
                </h3>

                {cert.subtitle && (
                  <p className="text-xs text-[#A2A89F] mt-1.5">
                    {cert.subtitle}
                  </p>
                )}
              </div>

              <div className="pt-3 border-t border-[rgba(242,244,240,0.08)] flex items-center justify-between">
                <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#697067]">
                  {cert.domain.toUpperCase()}
                </span>
                <span className="w-1.5 h-1.5 bg-[#303431] group-hover:bg-[#C8FF00] transition-colors" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
