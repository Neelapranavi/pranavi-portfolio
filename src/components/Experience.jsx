import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { EXPERIENCE_DATA } from "../data/portfolioData";

export default function Experience() {
  const [expandedIds, setExpandedIds] = useState(() =>
    EXPERIENCE_DATA.map((item) => item.id)
  );
  const prefersReducedMotion = useReducedMotion();

  const toggleExpand = (id) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="experience"
      className="relative py-20 sm:py-28 border-b border-[rgba(242,244,240,0.1)] bg-[#0A0B0B]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <SectionHeader
          code="03 / EXPERIENCE LOG"
          meta="ENGINEERING ACTIVITY TRACE"
        />

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10 border-l border-[rgba(242,244,240,0.15)] space-y-12">
          {EXPERIENCE_DATA.map((exp, idx) => {
            const isExpanded = expandedIds.includes(exp.id);
            return (
              <motion.article
                key={exp.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative border border-[rgba(242,244,240,0.12)] bg-[#101110]"
              >
                {/* Timeline node marker */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] sm:-left-[45px] top-7 w-2.5 h-2.5 bg-[#080909] border border-[#C8FF00] flex items-center justify-center"
                >
                  <span className="w-1 h-1 bg-[#C8FF00]" />
                </span>

                {/* Header Row */}
                <div className="p-5 sm:p-7 border-b border-[rgba(242,244,240,0.09)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-2 font-mono-tech text-[11px] tracking-[0.16em]">
                      <span className="text-[#C8FF00]">{exp.indexLabel}</span>
                      <span className="text-[#697067]">//</span>
                      <span className="text-[#A2A89F]">{exp.period}</span>
                      <span className="px-2 py-0.5 border border-[rgba(242,244,240,0.14)] text-[#F2F4F0] text-[10px]">
                        {exp.mode.toUpperCase()}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F2F4F0]">
                      {exp.role}
                    </h3>
                    <p className="font-mono-tech text-xs tracking-[0.14em] text-[#A2A89F] mt-1">
                      {exp.organization}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleExpand(exp.id)}
                    aria-expanded={isExpanded}
                    className="self-start lg:self-center inline-flex items-center gap-2 px-3 py-1.5 border border-[rgba(242,244,240,0.14)] bg-[#151716] hover:border-[#C8FF00] hover:text-[#C8FF00] font-mono-tech text-[11px] tracking-[0.15em] text-[#A2A89F] transition-colors cursor-pointer"
                  >
                    <span>{isExpanded ? "COLLAPSE LOG" : "EXPAND LOG"}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Expandable Details */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: "auto" }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6">
                        <div className="lg:col-span-8">
                          <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#697067] mb-3">
                            // EXECUTION TRACE
                          </p>
                          <ul className="space-y-2.5">
                            {exp.highlights.map((item, hIdx) => (
                              <li
                                key={hIdx}
                                className="flex items-start gap-3 text-sm sm:text-[15px] text-[#D3D7D0] leading-relaxed"
                              >
                                <span className="font-mono-tech text-[11px] text-[#C8FF00] mt-1 shrink-0">
                                  &gt;
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="lg:col-span-4 lg:border-l border-[rgba(242,244,240,0.09)] lg:pl-6">
                          <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#697067] mb-3">
                            // STACK DEPLOYED
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {exp.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="font-mono-tech text-[11px] px-2.5 py-1 border border-[rgba(242,244,240,0.12)] bg-[#161817] text-[#F2F4F0]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
