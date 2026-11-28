import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export default function SectionHeader({ code, meta = null, className = "" }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-wrap items-center justify-between gap-4 pb-5 mb-10 border-b border-[rgba(242,244,240,0.12)] ${className}`}
    >
      <div className="flex items-center gap-3">
        <span
          className="inline-block w-2 h-2 bg-[#C8FF00]"
          aria-hidden="true"
        />
        <h2 className="font-mono-tech text-xs sm:text-sm tracking-[0.22em] text-[#F2F4F0] uppercase">
          {code}
        </h2>
      </div>
      {meta && (
        <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#697067] uppercase">
          {meta}
        </span>
      )}
    </motion.div>
  );
}
