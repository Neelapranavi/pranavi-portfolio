import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Code2, Copy, Check, ArrowUpRight } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { CODING_PROFILE_DATA } from "../data/portfolioData";

export default function CodingProfiles() {
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CODING_PROFILE_DATA.username);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="coding-profiles"
      className="relative py-20 sm:py-24 border-b border-[rgba(242,244,240,0.1)] bg-[#080909]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <SectionHeader
          code={CODING_PROFILE_DATA.sectionCode}
          meta="COMPETITIVE PROGRAMMING HANDLE"
        />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="border border-[rgba(242,244,240,0.14)] bg-[#101110] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="flex items-start sm:items-center gap-5">
            <div className="w-12 h-12 border border-[rgba(200,255,0,0.3)] bg-[#141810] flex items-center justify-center shrink-0">
              <Code2 className="w-5 h-5 text-[#C8FF00]" aria-hidden="true" />
            </div>

            <div>
              <div className="flex items-center gap-3 font-mono-tech text-[11px] tracking-[0.18em] text-[#C8FF00] mb-1">
                <span>PLATFORM // {CODING_PROFILE_DATA.platform}</span>
              </div>
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-mono-tech text-xs text-[#697067]">
                  USERNAME:
                </span>
                <span className="font-mono-tech text-xl sm:text-2xl font-semibold tracking-tight text-[#F2F4F0]">
                  {CODING_PROFILE_DATA.username}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-[rgba(242,244,240,0.18)] bg-[#141615] hover:border-[#C8FF00] hover:text-[#C8FF00] font-mono-tech text-xs tracking-[0.14em] text-[#F2F4F0] transition-colors cursor-pointer"
              aria-label={`Copy CodeChef username ${CODING_PROFILE_DATA.username}`}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#C8FF00]" />
                  <span className="text-[#C8FF00]">HANDLE COPIED</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#A2A89F]" />
                  <span>COPY USERNAME</span>
                </>
              )}
            </button>

            {CODING_PROFILE_DATA.profileUrl && (
              <a
                href={CODING_PROFILE_DATA.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#C8FF00] text-[#080909] font-mono-tech text-xs font-semibold tracking-[0.14em] hover:bg-[#d8ff45] transition-colors"
              >
                <span>OPEN PROFILE</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
