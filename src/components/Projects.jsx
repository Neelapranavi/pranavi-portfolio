import React, { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Play, Pause, GitBranch, Globe, Clock } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { PROJECTS_DATA } from "../data/portfolioData";

function CareerPilotVisualizer({ stages, activeStageIdx, onSelectStage, isPlaying, onTogglePlay }) {
  const activeStage = stages[activeStageIdx];

  return (
    <div className="border border-[rgba(242,244,240,0.14)] bg-[#0A0B0B] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[rgba(242,244,240,0.09)]">
        <div>
          <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#C8FF00] block">
            ARCHITECTURE PIPELINE // INTERACTIVE TRACE
          </span>
          <span className="font-mono-tech text-[11px] text-[#697067]">
            CLICK ANY STAGE TO INSPECT CONCEPTUAL DATA FLOW
          </span>
        </div>

        <button
          type="button"
          onClick={onTogglePlay}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[rgba(242,244,240,0.16)] bg-[#141615] hover:border-[#C8FF00] hover:text-[#C8FF00] font-mono-tech text-[10px] tracking-[0.15em] text-[#A2A89F] transition-colors cursor-pointer"
        >
          {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
          <span>{isPlaying ? "PAUSE TRACE" : "AUTO TRACE"}</span>
        </button>
      </div>

      {/* Pipeline Nodes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2.5">
        {stages.map((stage, idx) => {
          const isActive = idx === activeStageIdx;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => onSelectStage(idx)}
              className={`text-left p-3.5 border transition-all cursor-pointer ${
                isActive
                  ? "border-[#C8FF00] bg-[#141810] lime-glow"
                  : "border-[rgba(242,244,240,0.1)] bg-[#101110] hover:border-[rgba(242,244,240,0.28)]"
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span
                  className={`font-mono-tech text-[10px] tracking-[0.16em] ${
                    isActive ? "text-[#C8FF00]" : "text-[#697067]"
                  }`}
                >
                  {stage.tag}
                </span>
                <span className="font-mono-tech text-[10px] text-[#697067]">
                  0{idx + 1}/0{stages.length}
                </span>
              </div>
              <div className="font-mono-tech text-xs font-semibold tracking-[0.1em] text-[#F2F4F0]">
                {stage.label}
              </div>
            </button>
          );
        })}
      </div>

      {/* Stage Inspector Panel */}
      <div className="mt-4 p-4 border border-[rgba(242,244,240,0.1)] bg-[#101110] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.15em]">
            <span className="w-1.5 h-1.5 bg-[#C8FF00]" />
            <span className="text-[#C8FF00]">{activeStage.label}</span>
          </div>
          <p className="text-xs sm:text-sm text-[#D3D7D0] leading-relaxed">
            {activeStage.detail}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 shrink-0">
          {activeStage.stack.map((item) => (
            <span
              key={item}
              className="font-mono-tech text-[10px] px-2 py-1 border border-[rgba(200,255,0,0.25)] text-[#C8FF00] bg-[#141810]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function CropVisionVisualizer({ stages, activeStageIdx, onSelectStage, isPlaying, onTogglePlay }) {
  const activeStage = stages[activeStageIdx];

  return (
    <div className="border border-[rgba(242,244,240,0.14)] bg-[#0A0B0B] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[rgba(242,244,240,0.09)]">
        <div>
          <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#C8FF00] block">
            CNN INFERENCE FLOW // ABSTRACT SCHEMATIC
          </span>
          <span className="font-mono-tech text-[11px] text-[#697067]">
            SELECT STAGE TO INSPECT IMAGE CLASSIFICATION WORKFLOW
          </span>
        </div>

        <button
          type="button"
          onClick={onTogglePlay}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[rgba(242,244,240,0.16)] bg-[#141615] hover:border-[#C8FF00] hover:text-[#C8FF00] font-mono-tech text-[10px] tracking-[0.15em] text-[#A2A89F] transition-colors cursor-pointer"
        >
          {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
          <span>{isPlaying ? "PAUSE TRACE" : "AUTO TRACE"}</span>
        </button>
      </div>

      {/* Abstract Vision Matrix + Flow */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* SVG Tensor Schematic */}
        <div className="md:col-span-5 border border-[rgba(242,244,240,0.09)] bg-[#101110] p-4 flex flex-col items-center justify-center">
          <svg
            viewBox="0 0 220 140"
            className="w-full max-w-[240px] h-auto"
            role="img"
            aria-label="Abstract CNN spatial tensor and feature extraction diagram"
          >
            {/* Input grid */}
            <rect
              x="12"
              y="26"
              width="48"
              height="48"
              fill="none"
              stroke={activeStageIdx <= 1 ? "#C8FF00" : "rgba(242,244,240,0.28)"}
              strokeWidth="1.2"
            />
            {[24, 36, 48].map((pos) => (
              <line key={`v-${pos}`} x1={pos} y1="26" x2={pos} y2="74" stroke="rgba(242,244,240,0.1)" />
            ))}
            {[38, 50, 62].map((pos) => (
              <line key={`h-${pos}`} x1="12" y1={pos} x2="60" y2={pos} stroke="rgba(242,244,240,0.1)" />
            ))}
            <text x="36" y="92" textAnchor="middle" fill="#697067" style={{ fontFamily: "var(--font-mono)", fontSize: "8px" }}>
              IMG TENSOR
            </text>

            {/* Connector 1 */}
            <line
              x1="60"
              y1="50"
              x2="86"
              y2="50"
              stroke={activeStageIdx >= 2 ? "#C8FF00" : "rgba(242,244,240,0.18)"}
              strokeDasharray="3 2"
            />

            {/* Feature maps stack */}
            {[0, 6, 12].map((offset, idx) => (
              <rect
                key={offset}
                x={88 + offset}
                y={24 + offset}
                width="38"
                height="38"
                fill="#141615"
                stroke={
                  activeStageIdx === 2 || activeStageIdx === 3
                    ? "#C8FF00"
                    : "rgba(242,244,240,0.24)"
                }
                strokeWidth={idx === 2 ? "1.3" : "1"}
              />
            ))}
            <text x="112" y="92" textAnchor="middle" fill="#697067" style={{ fontFamily: "var(--font-mono)", fontSize: "8px" }}>
              CNN MAPS
            </text>

            {/* Connector 2 */}
            <line
              x1="138"
              y1="50"
              x2="164"
              y2="50"
              stroke={activeStageIdx === 4 ? "#C8FF00" : "rgba(242,244,240,0.18)"}
              strokeDasharray="3 2"
            />

            {/* Classification output bar */}
            <rect
              x="166"
              y="30"
              width="42"
              height="40"
              fill={activeStageIdx === 4 ? "rgba(200,255,0,0.14)" : "#141615"}
              stroke={activeStageIdx === 4 ? "#C8FF00" : "rgba(242,244,240,0.24)"}
            />
            <text
              x="187"
              y="53"
              textAnchor="middle"
              fill={activeStageIdx === 4 ? "#C8FF00" : "#F2F4F0"}
              style={{ fontFamily: "var(--font-mono)", fontSize: "11px", fontWeight: 700 }}
            >
              92%
            </text>
            <text x="187" y="92" textAnchor="middle" fill="#697067" style={{ fontFamily: "var(--font-mono)", fontSize: "8px" }}>
              EVAL ACC
            </text>

            {/* Caption */}
            <text x="110" y="122" textAnchor="middle" fill="#697067" style={{ fontFamily: "var(--font-mono)", fontSize: "7.5px" }}>
              10,000+ AUGMENTED PLANT IMAGES
            </text>
          </svg>
        </div>

        {/* Interactive Pipeline Stages */}
        <div className="md:col-span-7 flex flex-col gap-2">
          {stages.map((stage, idx) => {
            const isActive = idx === activeStageIdx;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => onSelectStage(idx)}
                className={`w-full text-left px-3.5 py-2.5 border flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                  isActive
                    ? "border-[#C8FF00] bg-[#141810]"
                    : "border-[rgba(242,244,240,0.1)] bg-[#101110] hover:border-[rgba(242,244,240,0.25)]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`font-mono-tech text-[10px] tracking-[0.14em] ${
                      isActive ? "text-[#C8FF00]" : "text-[#697067]"
                    }`}
                  >
                    {stage.tag}
                  </span>
                  <span className="font-mono-tech text-xs font-medium tracking-[0.1em] text-[#F2F4F0]">
                    {stage.label}
                  </span>
                </div>
                {isActive && (
                  <span className="w-1.5 h-1.5 bg-[#C8FF00]" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage Detail Footer */}
      <div className="mt-4 p-4 border border-[rgba(242,244,240,0.1)] bg-[#101110] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs sm:text-sm text-[#D3D7D0] leading-relaxed">
          <span className="font-mono-tech text-[#C8FF00] mr-2">[{activeStage.label}]</span>
          {activeStage.detail}
        </p>
        <div className="flex flex-wrap gap-1.5 shrink-0">
          {activeStage.stack.map((item) => (
            <span
              key={item}
              className="font-mono-tech text-[10px] px-2 py-0.5 border border-[rgba(242,244,240,0.15)] text-[#A2A89F]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectShowcase({ project, index }) {
  const prefersReducedMotion = useReducedMotion();
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) return;
    const interval = setInterval(() => {
      setActiveStageIdx((prev) => (prev + 1) % project.pipelineStages.length);
    }, 1800);
    return () => clearInterval(interval);
  }, [isPlaying, prefersReducedMotion, project.pipelineStages.length]);

  const handleSelectStage = (idx) => {
    setIsPlaying(false);
    setActiveStageIdx(idx);
  };

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="border border-[rgba(242,244,240,0.14)] bg-[#101110]"
    >
      {/* Top Bar */}
      <div className="px-5 sm:px-8 py-4 border-b border-[rgba(242,244,240,0.1)] bg-[#141615] flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[11px] tracking-[0.18em]">
          <span className="text-[#C8FF00] font-semibold">{project.number}</span>
          <span className="text-[#697067]">//</span>
          <span className="text-[#A2A89F]">{project.year}</span>
          <span className="text-[#697067] hidden sm:inline">//</span>
          <span className="text-[#697067] hidden sm:inline">{project.code}</span>
        </div>

        <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.14em] text-[#A2A89F]">
          {project.category}
        </span>
      </div>

      {/* Main Project Body */}
      <div className="p-5 sm:p-8 lg:p-10 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Title & Description */}
          <div className="lg:col-span-7 space-y-5">
            <h3 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#F2F4F0]">
              {project.title}
            </h3>
            <p className="text-base sm:text-lg text-[#D3D7D0] leading-relaxed max-w-2xl">
              {project.description}
            </p>

            {/* Optional Reported Metrics */}
            {project.metrics && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-4 border border-[rgba(200,255,0,0.25)] bg-[#141810]"
                  >
                    <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#C8FF00] block mb-1">
                      {m.label}
                    </span>
                    <span className="font-display text-3xl font-bold text-[#F2F4F0]">
                      {m.value}
                    </span>
                    <span className="block text-xs text-[#A2A89F] mt-1">
                      {m.qualifier}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Links / Pending Indicators */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 border border-[#F2F4F0] text-[#F2F4F0] hover:bg-[#C8FF00] hover:text-[#080909] hover:border-[#C8FF00] font-mono-tech text-xs tracking-[0.15em] transition-colors"
                >
                  <GitBranch className="w-3.5 h-3.5" />
                  <span>SOURCE REPOSITORY</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 px-3.5 py-2 border border-[rgba(242,244,240,0.1)] bg-[#0A0B0B] font-mono-tech text-[11px] tracking-[0.14em] text-[#697067]">
                  <GitBranch className="w-3.5 h-3.5" />
                  <span>GITHUB: LINK PENDING</span>
                </span>
              )}

              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#C8FF00] text-[#080909] font-mono-tech text-xs font-semibold tracking-[0.15em] hover:bg-[#d8ff45] transition-colors"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>LIVE SYSTEM</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 px-3.5 py-2 border border-[rgba(242,244,240,0.1)] bg-[#0A0B0B] font-mono-tech text-[11px] tracking-[0.14em] text-[#697067]">
                  <Clock className="w-3.5 h-3.5" />
                  <span>DEMO: LINK PENDING</span>
                </span>
              )}
            </div>
          </div>

          {/* Key Features & Tech Stack */}
          <div className="lg:col-span-5 lg:border-l border-[rgba(242,244,240,0.1)] lg:pl-8 space-y-6">
            <div>
              <h4 className="font-mono-tech text-[11px] tracking-[0.18em] text-[#697067] mb-3">
                // CAPABILITIES &amp; IMPLEMENTATION
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-[#D3D7D0]"
                  >
                    <span className="font-mono-tech text-[#C8FF00] text-xs mt-0.5">+</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono-tech text-[11px] tracking-[0.18em] text-[#697067] mb-3">
                // TECHNOLOGIES
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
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
        </div>

        {/* Custom Interactive Pipeline Visualization */}
        {project.pipelineType === "careerpilot" ? (
          <CareerPilotVisualizer
            stages={project.pipelineStages}
            activeStageIdx={activeStageIdx}
            onSelectStage={handleSelectStage}
            isPlaying={isPlaying}
            onTogglePlay={() => setIsPlaying((p) => !p)}
          />
        ) : (
          <CropVisionVisualizer
            stages={project.pipelineStages}
            activeStageIdx={activeStageIdx}
            onSelectStage={handleSelectStage}
            isPlaying={isPlaying}
            onTogglePlay={() => setIsPlaying((p) => !p)}
          />
        )}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 border-b border-[rgba(242,244,240,0.1)] bg-[#080909]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <SectionHeader
          code="04 / SELECTED WORK"
          meta="APPLIED AI & MACHINE LEARNING SYSTEMS"
        />

        <div className="space-y-12">
          {PROJECTS_DATA.map((project, idx) => (
            <ProjectShowcase key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
