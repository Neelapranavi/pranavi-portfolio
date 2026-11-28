import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { SKILL_CATEGORIES } from "../data/portfolioData";

// Coordinates in a 400x260 schematic viewBox for the domain constellation map
const NODE_POSITIONS = {
  programming: { x: 75, y: 58, short: "PROG" },
  "ai-ml": { x: 205, y: 45, short: "AI / ML" },
  "generative-ai": { x: 325, y: 92, short: "GEN AI" },
  backend: { x: 185, y: 138, short: "BACKEND" },
  databases: { x: 315, y: 195, short: "DATA" },
  "cloud-devops": { x: 185, y: 222, short: "CLOUD" },
  tools: { x: 75, y: 182, short: "TOOLS" },
  "core-cs": { x: 75, y: 118, short: "CORE CS" },
};

export default function Skills() {
  const [selectedId, setSelectedId] = useState("all");
  const [hoveredId, setHoveredId] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const activeFocusId = hoveredId || (selectedId !== "all" ? selectedId : null);
  const activeCategory = activeFocusId
    ? SKILL_CATEGORIES.find((cat) => cat.id === activeFocusId)
    : null;

  const visibleCategories =
    selectedId === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedId);

  // Deduplicated undirected edges for schematic SVG
  const edges = [];
  const seenEdges = new Set();
  SKILL_CATEGORIES.forEach((cat) => {
    cat.connections.forEach((targetId) => {
      const pairKey = [cat.id, targetId].sort().join("--");
      if (!seenEdges.has(pairKey) && NODE_POSITIONS[cat.id] && NODE_POSITIONS[targetId]) {
        seenEdges.add(pairKey);
        edges.push({ from: cat.id, to: targetId, key: pairKey });
      }
    });
  });

  return (
    <section
      id="expertise"
      className="relative py-20 sm:py-28 border-b border-[rgba(242,244,240,0.1)] bg-[#080909]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <SectionHeader
          code="02 / TECHNICAL STACK"
          meta="ARCHITECTURE MATRIX // INTERACTIVE MAP"
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technical stack by category"
          className="flex flex-wrap gap-2 mb-10"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedId === "all"}
            onClick={() => setSelectedId("all")}
            className={`px-3 py-2 font-mono-tech text-[11px] tracking-[0.16em] border transition-colors cursor-pointer ${
              selectedId === "all"
                ? "bg-[#C8FF00] text-[#080909] border-[#C8FF00] font-semibold"
                : "bg-[#101110] text-[#A2A89F] border-[rgba(242,244,240,0.14)] hover:border-[#F2F4F0] hover:text-[#F2F4F0]"
            }`}
          >
            ALL SYSTEMS ({SKILL_CATEGORIES.length})
          </button>

          {SKILL_CATEGORIES.map((cat) => {
            const isSelected = selectedId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(isSelected ? "all" : cat.id)}
                onMouseEnter={() => setHoveredId(cat.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`px-3 py-2 font-mono-tech text-[11px] tracking-[0.14em] border transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-[#C8FF00] text-[#080909] border-[#C8FF00] font-semibold"
                    : "bg-[#101110] text-[#A2A89F] border-[rgba(242,244,240,0.14)] hover:border-[#C8FF00] hover:text-[#F2F4F0]"
                }`}
              >
                <span className={isSelected ? "text-[#080909]/70 mr-1.5" : "text-[#697067] mr-1.5"}>
                  {cat.code}
                </span>
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive Domain Topology Schematic */}
          <div className="lg:col-span-5 border border-[rgba(242,244,240,0.12)] bg-[#101110] p-5">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[rgba(242,244,240,0.09)]">
              <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#F2F4F0]">
                DOMAIN TOPOLOGY
              </span>
              <span className="font-mono-tech text-[10px] tracking-[0.15em] text-[#C8FF00]">
                {activeCategory ? activeCategory.code : "SELECT NODE"}
              </span>
            </div>

            <svg
              viewBox="0 0 400 260"
              className="w-full h-auto select-none"
              role="img"
              aria-label="Interactive domain connection map for technical skills"
            >
              {/* Subtle reference axes */}
              <line x1="0" y1="130" x2="400" y2="130" stroke="rgba(242,244,240,0.04)" strokeDasharray="3 3" />
              <line x1="200" y1="0" x2="200" y2="260" stroke="rgba(242,244,240,0.04)" strokeDasharray="3 3" />

              {/* Edges */}
              {edges.map((edge) => {
                const p1 = NODE_POSITIONS[edge.from];
                const p2 = NODE_POSITIONS[edge.to];
                const isConnected =
                  activeFocusId &&
                  (edge.from === activeFocusId || edge.to === activeFocusId);

                return (
                  <line
                    key={edge.key}
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke={isConnected ? "#C8FF00" : "rgba(242,244,240,0.12)"}
                    strokeWidth={isConnected ? 1.5 : 1}
                    strokeOpacity={activeFocusId && !isConnected ? 0.25 : 1}
                  />
                );
              })}

              {/* Nodes */}
              {SKILL_CATEGORIES.map((cat) => {
                const pos = NODE_POSITIONS[cat.id];
                const isFocused = activeFocusId === cat.id;
                const isLinked =
                  activeCategory && activeCategory.connections.includes(cat.id);
                const dimmed = activeFocusId && !isFocused && !isLinked;

                return (
                  <g
                    key={cat.id}
                    transform={`translate(${pos.x}, ${pos.y})`}
                    onClick={() => setSelectedId(selectedId === cat.id ? "all" : cat.id)}
                    onMouseEnter={() => setHoveredId(cat.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className="cursor-pointer"
                    opacity={dimmed ? 0.35 : 1}
                  >
                    <rect
                      x="-44"
                      y="-14"
                      width="88"
                      height="28"
                      fill={isFocused ? "#C8FF00" : "#161817"}
                      stroke={
                        isFocused
                          ? "#C8FF00"
                          : isLinked
                          ? "rgba(200,255,0,0.6)"
                          : "rgba(242,244,240,0.22)"
                      }
                      strokeWidth="1"
                    />
                    <text
                      x="0"
                      y="4"
                      textAnchor="middle"
                      fill={isFocused ? "#080909" : "#F2F4F0"}
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "9.5px",
                        fontWeight: isFocused ? 700 : 500,
                        letterSpacing: "0.08em",
                      }}
                    >
                      {pos.short}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="mt-4 pt-4 border-t border-[rgba(242,244,240,0.09)] min-h-[60px]">
              {activeCategory ? (
                <div>
                  <p className="font-mono-tech text-[11px] text-[#C8FF00] tracking-[0.14em] mb-1">
                    {activeCategory.code} // {activeCategory.label}
                  </p>
                  <p className="text-xs text-[#A2A89F] leading-relaxed">
                    {activeCategory.summary}
                  </p>
                </div>
              ) : (
                <p className="font-mono-tech text-[11px] text-[#697067] leading-relaxed">
                  HOVER OR CLICK ANY DOMAIN NODE TO INSPECT INTER-SYSTEM DEPENDENCIES AND FILTER MODULES.
                </p>
              )}
            </div>
          </div>

          {/* Right: Categorized Technical Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-px bg-[rgba(242,244,240,0.1)] border border-[rgba(242,244,240,0.1)]">
            {visibleCategories.map((cat) => {
              const isHighlighted = hoveredId === cat.id || selectedId === cat.id;
              return (
                <motion.div
                  key={cat.id}
                  layout={!prefersReducedMotion}
                  onMouseEnter={() => setHoveredId(cat.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={`p-5 bg-[#0D0E0E] transition-colors ${
                    isHighlighted ? "bg-[#141615]" : ""
                  } ${visibleCategories.length === 1 ? "sm:col-span-2" : ""}`}
                >
                  <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[rgba(242,244,240,0.08)]">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-1.5 h-1.5 ${
                          isHighlighted ? "bg-[#C8FF00]" : "bg-[#697067]"
                        }`}
                      />
                      <h3 className="font-mono-tech text-xs font-semibold tracking-[0.16em] text-[#F2F4F0]">
                        {cat.label}
                      </h3>
                    </div>
                    <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#697067]">
                      {cat.code}
                    </span>
                  </div>

                  <ul className="flex flex-wrap gap-2">
                    {cat.items.map((skill, sIdx) => (
                      <li
                        key={skill}
                        className="group inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[rgba(242,244,240,0.11)] bg-[#141615] hover:border-[#C8FF00] transition-colors"
                      >
                        <span className="font-mono-tech text-[9px] text-[#697067] group-hover:text-[#C8FF00]">
                          {String(sIdx + 1).padStart(2, "0")}
                        </span>
                        <span className="text-xs text-[#F2F4F0] font-medium">
                          {skill}
                        </span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
