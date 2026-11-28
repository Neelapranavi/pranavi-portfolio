import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  ArrowUpRight,
  Copy,
  Check,
} from "lucide-react";
import SectionHeader from "./SectionHeader";
import { CONTACT_DATA } from "../data/portfolioData";

export default function Contact() {
  const [copiedKey, setCopiedKey] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const handleCopy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const channels = [
    {
      key: "email",
      label: "EMAIL",
      value: CONTACT_DATA.email,
      href: `mailto:${CONTACT_DATA.email}`,
      external: false,
      icon: Mail,
      ariaLabel: `Send email to ${CONTACT_DATA.email}`,
    },
    {
      key: "phone",
      label: "PHONE",
      value: CONTACT_DATA.phoneDisplay,
      href: CONTACT_DATA.phoneHref,
      external: false,
      icon: Phone,
      ariaLabel: `Call ${CONTACT_DATA.phoneDisplay}`,
    },
    {
      key: "linkedin",
      label: "LINKEDIN",
      value: CONTACT_DATA.linkedinDisplay,
      href: CONTACT_DATA.linkedinUrl,
      external: true,
      icon: Linkedin,
      ariaLabel: "Visit Neela Pranavi LinkedIn profile (opens in new tab)",
    },
    {
      key: "github",
      label: "GITHUB",
      value: CONTACT_DATA.githubDisplay,
      href: CONTACT_DATA.githubUrl,
      external: true,
      icon: Github,
      ariaLabel: "Visit Neela Pranavi GitHub profile (opens in new tab)",
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 border-b border-[rgba(242,244,240,0.1)] bg-[#0A0B0B]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <SectionHeader
          code={CONTACT_DATA.sectionCode}
          meta="DIRECT COMMUNICATION CHANNELS"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left: Editorial Headline + Large Direct CTA */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 flex flex-col justify-between gap-8 border border-[rgba(242,244,240,0.14)] bg-[#101110] p-6 sm:p-10"
          >
            <div>
              <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.18em] text-[#C8FF00] mb-5">
                <span className="w-2 h-2 bg-[#C8FF00]" aria-hidden="true" />
                <span>COMM_INTERFACE // READY</span>
              </div>

              <h3 className="font-display text-3xl sm:text-5xl font-bold leading-[1.04] tracking-[-0.03em] text-[#F2F4F0]">
                {CONTACT_DATA.headline}
              </h3>

              <p className="mt-5 text-base sm:text-lg text-[#A2A89F] leading-relaxed max-w-xl">
                {CONTACT_DATA.supportingText}
              </p>
            </div>

            <div className="pt-4">
              <a
                href={`mailto:${CONTACT_DATA.email}`}
                aria-label={`Initiate email conversation with ${CONTACT_DATA.email}`}
                className="group w-full inline-flex items-center justify-between px-6 py-5 bg-[#C8FF00] text-[#080909] font-mono-tech text-xs sm:text-sm font-semibold tracking-[0.16em] hover:bg-[#d8ff45] transition-colors"
              >
                <span>[ INITIATE EMAIL // {CONTACT_DATA.email.toUpperCase()} ]</span>
                <ArrowUpRight className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>

          {/* Right: Terminal-Style Channel Matrix */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-6 border border-[rgba(242,244,240,0.14)] bg-[#0E0F0F] divide-y divide-[rgba(242,244,240,0.09)] flex flex-col justify-between"
          >
            <div className="px-5 py-3.5 bg-[#141615] flex items-center justify-between">
              <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#F2F4F0]">
                SIGNAL ENDPOINTS
              </span>
              <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#697067]">
                DIRECT LINKS
              </span>
            </div>

            {channels.map((ch) => {
              const Icon = ch.icon;
              const isCopied = copiedKey === ch.key;
              return (
                <div
                  key={ch.key}
                  className="px-5 py-5 flex items-center justify-between gap-4 hover:bg-[#141615] transition-colors group"
                >
                  <a
                    href={ch.href}
                    target={ch.external ? "_blank" : undefined}
                    rel={ch.external ? "noopener noreferrer" : undefined}
                    aria-label={ch.ariaLabel}
                    className="flex items-center gap-4 min-w-0 flex-1"
                  >
                    <span className="w-10 h-10 border border-[rgba(242,244,240,0.14)] bg-[#101110] group-hover:border-[#C8FF00] flex items-center justify-center shrink-0 transition-colors">
                      <Icon className="w-4 h-4 text-[#A2A89F] group-hover:text-[#C8FF00] transition-colors" />
                    </span>

                    <div className="min-w-0">
                      <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#697067] block">
                        {ch.label}
                      </span>
                      <span className="font-mono-tech text-xs sm:text-sm text-[#F2F4F0] group-hover:text-[#C8FF00] transition-colors truncate block">
                        {ch.value}
                      </span>
                    </div>
                  </a>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopy(ch.key, ch.value)}
                      className="p-2 border border-[rgba(242,244,240,0.12)] bg-[#101110] hover:border-[#C8FF00] text-[#A2A89F] hover:text-[#C8FF00] transition-colors cursor-pointer"
                      aria-label={`Copy ${ch.label}: ${ch.value}`}
                      title={`Copy ${ch.label}`}
                    >
                      {isCopied ? (
                        <Check className="w-3.5 h-3.5 text-[#C8FF00]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <a
                      href={ch.href}
                      target={ch.external ? "_blank" : undefined}
                      rel={ch.external ? "noopener noreferrer" : undefined}
                      aria-label={ch.ariaLabel}
                      className="p-2 border border-[rgba(242,244,240,0.12)] bg-[#101110] hover:border-[#C8FF00] text-[#A2A89F] hover:text-[#C8FF00] transition-colors"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
