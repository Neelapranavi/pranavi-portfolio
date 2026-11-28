import React from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { CONTACT_DATA, SITE_META } from "../data/portfolioData";

export default function Footer() {
  const prefersReducedMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="bg-[#080909] py-10 sm:py-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[rgba(242,244,240,0.09)]">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 bg-[#C8FF00]" aria-hidden="true" />
              <span className="font-mono-tech text-sm font-semibold tracking-[0.18em] text-[#F2F4F0]">
                {SITE_META.brand}
              </span>
            </div>
            <p className="text-sm text-[#A2A89F]">
              Designed &amp; built by Neela Pranavi.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 font-mono-tech text-[11px] tracking-[0.16em] text-[#A2A89F]">
            <a
              href={CONTACT_DATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C8FF00] transition-colors"
            >
              LINKEDIN
            </a>
            <a
              href={CONTACT_DATA.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C8FF00] transition-colors"
            >
              GITHUB
            </a>
            <a
              href={`mailto:${CONTACT_DATA.email}`}
              className="hover:text-[#C8FF00] transition-colors"
            >
              EMAIL
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[rgba(242,244,240,0.16)] bg-[#101110] hover:border-[#C8FF00] hover:text-[#C8FF00] text-[#F2F4F0] transition-colors cursor-pointer"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono-tech text-[10px] tracking-[0.18em] text-[#697067]">
          <div className="flex flex-wrap items-center gap-3">
            <span>{SITE_META.role}</span>
            <span>//</span>
            <span>{SITE_META.location}</span>
          </div>
          <span>&copy; {currentYear} NEELA PRANAVI. ALL RIGHTS RESERVED.</span>
        </div>
      </div>
    </footer>
  );
}
