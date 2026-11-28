import React, { useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export default function Loader({ isVisible, onComplete }) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isVisible) return;
    const delay = prefersReducedMotion ? 150 : 850;
    const timer = setTimeout(onComplete, delay);
    return () => clearTimeout(timer);
  }, [isVisible, onComplete, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0, transition: { duration: 0.15 } }
              : {
                  y: "-100%",
                  transition: { duration: 0.55, ease: [0.77, 0, 0.175, 1] },
                }
          }
          className="fixed inset-0 z-50 bg-[#080909] flex flex-col justify-between p-6 sm:p-10 border-b border-[rgba(200,255,0,0.3)]"
          aria-label="Loading portfolio workspace"
        >
          <div className="flex items-center justify-between font-mono-tech text-[11px] tracking-[0.2em] text-[#697067]">
            <span>NP_01 // WORKSPACE INIT</span>
            <button
              type="button"
              onClick={onComplete}
              className="text-[#A2A89F] hover:text-[#C8FF00] transition-colors cursor-pointer"
            >
              [ SKIP ]
            </button>
          </div>

          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2 h-2 bg-[#C8FF00] animate-pulse" />
              <span className="font-mono-tech text-xs tracking-[0.2em] text-[#C8FF00]">
                LOADING PRANAVI.EXE
              </span>
            </div>
            <p className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#F2F4F0]">
              AI RESEARCH LAB × ENGINEERING WORKSPACE
            </p>
            <div className="mt-6 h-[2px] w-full bg-[#181A19] overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0.1 : 0.75,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: "left" }}
                className="h-full bg-[#C8FF00]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between font-mono-tech text-[11px] tracking-[0.18em] text-[#697067]">
            <span>HYDERABAD, INDIA</span>
            <span>STATUS: READY</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
