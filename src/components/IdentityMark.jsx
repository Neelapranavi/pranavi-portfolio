import React from "react";

/**
 * Custom geometric NP_01 monogram and calibration mark.
 */
export default function IdentityMark({ size = 44, className = "" }) {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer registration frame */}
        <rect
          x="1"
          y="1"
          width="62"
          height="62"
          stroke="rgba(242,244,240,0.18)"
          strokeWidth="1"
        />
        {/* Corner brackets */}
        <path d="M1 9V1H9" stroke="#C8FF00" strokeWidth="1.5" />
        <path d="M55 1H63V9" stroke="#C8FF00" strokeWidth="1.5" />
        <path d="M1 55V63H9" stroke="#C8FF00" strokeWidth="1.5" />
        <path d="M55 63H63V55" stroke="#C8FF00" strokeWidth="1.5" />

        {/* Monogram N */}
        <path
          d="M15 45V19H20.5L31.5 36V19H36V45H30.5L19.5 28V45H15Z"
          fill="#F2F4F0"
        />
        {/* Monogram P */}
        <path
          d="M40 45V19H48.5C52.1 19 54.5 21.3 54.5 25.1C54.5 28.9 52.1 31.2 48.5 31.2H44.5V45H40ZM44.5 27H48C49.5 27 50.3 26.2 50.3 25.1C50.3 24 49.5 23.2 48 23.2H44.5V27Z"
          fill="#C8FF00"
        />
        {/* Active calibration node */}
        <rect x="47" y="40" width="5" height="5" fill="#C8FF00" />
      </svg>
      <div className="flex flex-col leading-none">
        <span className="font-mono-tech text-[11px] tracking-[0.2em] text-[#F2F4F0]">
          NP_01
        </span>
        <span className="font-mono-tech text-[9px] tracking-[0.16em] text-[#697067] mt-1">
          LAB_ID // 2026
        </span>
      </div>
    </div>
  );
}
