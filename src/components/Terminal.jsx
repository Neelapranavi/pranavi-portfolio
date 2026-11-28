import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X, Terminal as TerminalIcon } from "lucide-react";
import {
  ABOUT_DATA,
  CONTACT_DATA,
  EXPERIENCE_DATA,
  PROJECTS_DATA,
  RESEARCH_DATA,
  SKILL_CATEGORIES,
} from "../data/portfolioData";

const AVAILABLE_COMMANDS = [
  { cmd: "help", desc: "List available commands" },
  { cmd: "about", desc: "Explore my profile" },
  { cmd: "skills", desc: "Explore my technical stack" },
  { cmd: "experience", desc: "View my experience" },
  { cmd: "projects", desc: "View my projects" },
  { cmd: "research", desc: "Explore my research" },
  { cmd: "contact", desc: "Connect with me" },
  { cmd: "clear", desc: "Clear the terminal" },
];

const INITIAL_HISTORY = [
  {
    type: "system",
    lines: [
      "PRANAVI.EXE INTERACTIVE WORKSPACE TERMINAL [NP_01]",
      "Type 'help' to see available commands, or click a command chip below.",
    ],
  },
];

export default function Terminal({ isOpen, onClose, onNavigate }) {
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState(INITIAL_HISTORY);
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef(null);
  const scrollEndRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "auto" });
  }, [entries, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  const executeCommand = (rawCmd) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;
    const normalized = trimmed.toLowerCase();

    setCmdHistory((prev) => [trimmed, ...prev]);
    setHistoryIndex(-1);

    if (normalized === "clear") {
      setEntries([]);
      setInput("");
      return;
    }

    if (normalized === "exit" || normalized === "close") {
      setInput("");
      onClose();
      return;
    }

    let outputLines = [];
    let navTarget = null;

    switch (normalized) {
      case "help":
        outputLines = [
          "AVAILABLE COMMANDS",
          ...AVAILABLE_COMMANDS.map(
            (c) => `  ${c.cmd.padEnd(13, " ")} ${c.desc}`
          ),
          "  exit          Close terminal overlay",
        ];
        break;

      case "about":
        navTarget = "about";
        outputLines = [
          "-> Navigating to [01 / ABOUT THE ENGINEER]...",
          `NAME:     NEELA PRANAVI`,
          `ROLE:     AI/ML ENGINEER`,
          `FOCUS:    GENERATIVE AI / NLP / BACKEND ENGINEERING`,
          `SUMMARY:  ${ABOUT_DATA.statement}`,
        ];
        break;

      case "skills":
        navTarget = "expertise";
        outputLines = [
          "-> Navigating to [02 / TECHNICAL STACK]...",
          ...SKILL_CATEGORIES.map(
            (cat) => `  [${cat.label}] ${cat.items.join(", ")}`
          ),
        ];
        break;

      case "experience":
        navTarget = "experience";
        outputLines = [
          "-> Navigating to [03 / EXPERIENCE LOG]...",
          ...EXPERIENCE_DATA.map(
            (exp) =>
              `  ${exp.indexLabel}: ${exp.role} @ ${exp.organization} (${exp.period})`
          ),
        ];
        break;

      case "projects":
        navTarget = "projects";
        outputLines = [
          "-> Navigating to [04 / SELECTED WORK]...",
          ...PROJECTS_DATA.map(
            (prj) => `  ${prj.number}: ${prj.title} (${prj.year}) — ${prj.category}`
          ),
        ];
        break;

      case "research":
        navTarget = "research";
        outputLines = [
          "-> Navigating to [05 / RESEARCH & PUBLICATION]...",
          `  TITLE:      ${RESEARCH_DATA.title}`,
          `  CONFERENCE: ${RESEARCH_DATA.conference} (${RESEARCH_DATA.institution})`,
        ];
        break;

      case "contact":
        navTarget = "contact";
        outputLines = [
          "-> Navigating to [09 / ESTABLISH CONNECTION]...",
          `  EMAIL:    ${CONTACT_DATA.email}`,
          `  PHONE:    ${CONTACT_DATA.phoneDisplay}`,
          `  LINKEDIN: ${CONTACT_DATA.linkedinUrl}`,
          `  GITHUB:   ${CONTACT_DATA.githubUrl}`,
        ];
        break;

      default:
        outputLines = [
          `Command not recognized: '${trimmed}'`,
          "Type 'help' to list valid commands.",
        ];
        break;
    }

    setEntries((prev) => [
      ...prev,
      { type: "command", text: trimmed },
      { type: "output", lines: outputLines },
    ]);
    setInput("");

    if (navTarget) {
      onNavigate(navTarget);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      executeCommand(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = Math.min(historyIndex + 1, cmdHistory.length - 1);
      setHistoryIndex(nextIdx);
      setInput(cmdHistory[nextIdx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const partial = input.trim().toLowerCase();
      if (!partial) return;
      const match = AVAILABLE_COMMANDS.find((c) => c.cmd.startsWith(partial));
      if (match) setInput(match.cmd);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 bg-[#080909]/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="pranavi-terminal-title"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.99 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.99 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl border border-[#C8FF00]/50 bg-[#0A0B0B] shadow-2xl flex flex-col max-h-[82vh]"
          >
            {/* Title Bar */}
            <div className="px-4 py-3 border-b border-[rgba(242,244,240,0.12)] bg-[#141615] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <TerminalIcon className="w-4 h-4 text-[#C8FF00]" aria-hidden="true" />
                <h2
                  id="pranavi-terminal-title"
                  className="font-mono-tech text-xs tracking-[0.18em] text-[#F2F4F0]"
                >
                  PRANAVI.EXE TERMINAL
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close terminal"
                className="inline-flex items-center gap-1.5 px-2 py-1 border border-[rgba(242,244,240,0.16)] text-[#A2A89F] hover:border-[#C8FF00] hover:text-[#C8FF00] font-mono-tech text-[10px] tracking-[0.14em] transition-colors cursor-pointer"
              >
                <span>ESC</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Quick Command Chips */}
            <div className="px-4 py-2.5 border-b border-[rgba(242,244,240,0.08)] bg-[#0E0F0F] flex flex-wrap gap-1.5">
              {AVAILABLE_COMMANDS.map((c) => (
                <button
                  key={c.cmd}
                  type="button"
                  onClick={() => executeCommand(c.cmd)}
                  className="font-mono-tech text-[10px] tracking-[0.12em] px-2 py-1 border border-[rgba(242,244,240,0.12)] bg-[#141615] text-[#A2A89F] hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors cursor-pointer"
                >
                  {c.cmd}
                </button>
              ))}
            </div>

            {/* Terminal Output Log */}
            <div
              onClick={() => inputRef.current?.focus()}
              className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3 font-mono-tech text-xs sm:text-[13px] leading-relaxed"
              aria-live="polite"
            >
              {entries.map((entry, idx) => (
                <div key={idx}>
                  {entry.type === "command" ? (
                    <div className="flex items-center gap-2 text-[#C8FF00]">
                      <span>pranavi@np01:~$</span>
                      <span className="text-[#F2F4F0]">{entry.text}</span>
                    </div>
                  ) : (
                    <div className="space-y-1 text-[#A2A89F] whitespace-pre-wrap break-words">
                      {entry.lines.map((line, lIdx) => (
                        <div
                          key={lIdx}
                          className={
                            line.startsWith("->") || line === "AVAILABLE COMMANDS"
                              ? "text-[#C8FF00]"
                              : ""
                          }
                        >
                          {line}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div ref={scrollEndRef} />
            </div>

            {/* Command Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                executeCommand(input);
              }}
              className="px-4 py-3 border-t border-[rgba(242,244,240,0.12)] bg-[#101110] flex items-center gap-2.5"
            >
              <label
                htmlFor="terminal-command-input"
                className="font-mono-tech text-xs text-[#C8FF00] shrink-0"
              >
                pranavi@np01:~$
              </label>
              <input
                id="terminal-command-input"
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Enter command (e.g. help, projects, skills)..."
                autoComplete="off"
                spellCheck="false"
                aria-label="Terminal command input"
                className="w-full bg-transparent text-[#F2F4F0] placeholder-[#697067] font-mono-tech text-xs sm:text-[13px] focus:outline-none"
              />
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
