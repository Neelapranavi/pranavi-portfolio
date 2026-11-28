import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, FileText } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { RESEARCH_DATA } from "../data/portfolioData";

export default function Research() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="research"
      className="relative py-20 sm:py-28 border-b border-[rgba(242,244,240,0.1)] bg-[#0A0B0B]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <SectionHeader
          code={RESEARCH_DATA.sectionCode}
          meta="ACADEMIC CONFERENCE RECORD"
        />

        <motion.article
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="border border-[rgba(242,244,240,0.14)] bg-[#101110] grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Main Publication Presentation */}
          <div className="lg:col-span-8 p-6 sm:p-10 border-b lg:border-b-0 lg:border-r border-[rgba(242,244,240,0.1)] flex flex-col justify-between gap-8">
            <div>
              <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[11px] tracking-[0.18em] mb-6">
                <span className="px-2.5 py-1 bg-[#141810] border border-[rgba(200,255,0,0.35)] text-[#C8FF00]">
                  {RESEARCH_DATA.identifier}
                </span>
                <span className="text-[#697067]">//</span>
                <span className="text-[#A2A89F]">CONFERENCE: {RESEARCH_DATA.conference}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-4xl font-bold leading-[1.15] tracking-[-0.025em] text-[#F2F4F0] max-w-3xl">
                {RESEARCH_DATA.title}
              </h3>

              <p className="mt-6 text-base text-[#A2A89F] leading-relaxed max-w-2xl">
                {RESEARCH_DATA.participationNote}
              </p>
            </div>

            <div className="pt-6 border-t border-[rgba(242,244,240,0.09)] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {RESEARCH_DATA.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="font-mono-tech text-[11px] px-2.5 py-1 border border-[rgba(242,244,240,0.12)] bg-[#151716] text-[#D3D7D0]"
                  >
                    {kw}
                  </span>
                ))}
              </div>

              {RESEARCH_DATA.publicationUrl && (
                <a
                  href={RESEARCH_DATA.publicationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 border border-[#C8FF00] text-[#C8FF00] hover:bg-[#C8FF00] hover:text-[#080909] font-mono-tech text-xs tracking-[0.14em] transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>VIEW PUBLICATION</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Right: Conference Metadata + Abstract Technical Graphic */}
          <div className="lg:col-span-4 p-6 sm:p-8 bg-[#0D0E0E] flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div>
                <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#697067] block mb-1">
                  CONFERENCE
                </span>
                <p className="font-mono-tech text-sm text-[#F2F4F0]">
                  {RESEARCH_DATA.conference}
                </p>
              </div>
              <div>
                <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#697067] block mb-1">
                  HOST INSTITUTION
                </span>
                <p className="text-sm text-[#D3D7D0]">
                  {RESEARCH_DATA.institution}
                </p>
              </div>
            </div>

            {/* Abstract Career Trajectory / Skill Vector Graphic */}
            <div className="border border-[rgba(242,244,240,0.09)] bg-[#101110] p-4">
              <div className="font-mono-tech text-[9px] tracking-[0.18em] text-[#697067] mb-2">
                FIG_01 // SKILL VECTOR TRAJECTORY
              </div>
              <svg
                viewBox="0 0 240 120"
                className="w-full h-auto"
                role="img"
                aria-label="Abstract skill analytics vector trajectory graphic"
              >
                <line x1="16" y1="100" x2="224" y2="100" stroke="rgba(242,244,240,0.16)" />
                <line x1="16" y1="16" x2="16" y2="100" stroke="rgba(242,244,240,0.16)" />
                <path
                  d="M20 88 C 60 82, 88 58, 124 52 C 160 46, 184 26, 218 22"
                  fill="none"
                  stroke="#C8FF00"
                  strokeWidth="1.6"
                />
                <path
                  d="M20 94 C 65 88, 105 76, 145 68 C 175 62, 195 52, 218 48"
                  fill="none"
                  stroke="rgba(242,244,240,0.28)"
                  strokeDasharray="3 3"
                  strokeWidth="1.2"
                />
                {[
                  { x: 20, y: 88 },
                  { x: 76, y: 66 },
                  { x: 124, y: 52 },
                  { x: 174, y: 34 },
                  { x: 218, y: 22 },
                ].map((pt, i) => (
                  <rect
                    key={i}
                    x={pt.x - 2.5}
                    y={pt.y - 2.5}
                    width="5"
                    height="5"
                    fill={i === 4 ? "#C8FF00" : "#080909"}
                    stroke="#C8FF00"
                    strokeWidth="1.2"
                  />
                ))}
              </svg>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
