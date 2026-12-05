"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import {
  PastRfpIcon,
  PoliciesShieldIcon,
  ExcelWorkbookIcon,
  KnowledgeBaseIcon,
  ProductDocsIcon,
  AuditTrailIcon,
  ExtractAnchorIcon,
  CitationRetrieveIcon,
  GapFlagIcon,
  ExcelWriteIcon,
  AiHeadIcon,
} from "@/components/ApproachIcons";

const MANUAL_STEPS = [
  { label: "Read & split 200-row spreadsheet", time: "2 days", width: "86%" },
  { label: "Chase SMEs across Slack & email", time: "5 days", width: "96%" },
  { label: "Copy-paste & rewrite past answers", time: "4 days", width: "82%" },
  { label: "Fix broken Excel formulas & merges", time: "2 days", width: "74%" },
];

const MEMORY_SOURCES = [
  { label: "Past RFPs", icon: PastRfpIcon },
  { label: "Policies", icon: PoliciesShieldIcon },
  { label: "Excel Workbooks", icon: ExcelWorkbookIcon },
  { label: "Knowledge Base", icon: KnowledgeBaseIcon },
  { label: "Product Docs", icon: ProductDocsIcon },
  { label: "Audit Trail", icon: AuditTrailIcon },
];

const PARALLEL_LANES = [
  {
    title: "Extract every requirement",
    meta: "Auto-anchored",
    icon: ExtractAnchorIcon,
  },
  {
    title: "Retrieve cited past work",
    meta: "Page-level source",
    icon: CitationRetrieveIcon,
  },
  {
    title: "Flag gaps (NO_SOURCE)",
    meta: "Never guesses",
    icon: GapFlagIcon,
  },
  {
    title: "Write into live Excel",
    meta: "Formulas intact",
    icon: ExcelWriteIcon,
  },
];

export function ApproachComparison() {
  const shouldReduceMotion = useReducedMotion();
  const [replayKey, setReplayKey] = useState(0);

  return (
    <div id="approach" className="mt-10 w-full text-left">
      <div className="mb-3 flex items-center justify-between gap-4">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[#f08a4b]">
          The rfpBRAIN AI Approach · Sequential vs. Parallel
        </p>
        <button
          type="button"
          onClick={() => setReplayKey((k) => k + 1)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Replay</span>
        </button>
      </div>

      {/* Comparison Canvas */}
      <div
        key={replayKey}
        className="grid gap-6 rounded-2xl border border-white/[0.1] bg-[#0a0a0f]/95 p-5 shadow-2xl sm:p-7 lg:grid-cols-12"
      >
        {/* LEFT: Traditional Sequential Approach */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/[0.07] bg-[#0d0d12] p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-zinc-200">
                Traditional approach
              </h3>
              <span className="rounded-full border border-rose-500/30 bg-rose-500/10 px-2.5 py-0.5 font-mono text-[11px] text-rose-300">
                Sequential
              </span>
            </div>
            <p className="mt-1.5 text-xs text-zinc-500">
              Every handoff waits on the previous team.
            </p>

            <div className="mt-6 space-y-4">
              {MANUAL_STEPS.map((step, idx) => (
                <div key={step.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-zinc-300">{step.label}</span>
                    <span className="font-mono text-[11px] text-zinc-500">
                      {step.time}
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                    <motion.div
                      initial={
                        shouldReduceMotion ? { width: step.width } : { width: "0%" }
                      }
                      whileInView={{ width: step.width }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 0.65,
                        delay: shouldReduceMotion ? 0 : idx * 0.45,
                        ease: "easeOut",
                      }}
                      className="h-full rounded-full bg-gradient-to-r from-[#fb7185] to-[#e11d48]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.35, delay: shouldReduceMotion ? 0 : 1.7 }}
            className="mt-8 rounded-xl border border-rose-500/25 bg-rose-950/20 px-4 py-3 text-xs font-semibold text-rose-300"
          >
            → Weeks before review-ready draft
          </motion.div>
        </div>

        {/* RIGHT: The rfpBRAIN AI Approach (Parallel) */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#f08a4b]/30 bg-[#0d0d13] p-6 lg:col-span-7">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">
                The rfpBRAIN AI approach — parallel
              </h3>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                Memory-Backed
              </span>
            </div>
            <p className="mt-1.5 text-xs text-zinc-400">
              Connects your company record once, then runs all checks simultaneously.
            </p>

            {/* Top: 6 Memory Sources -> Converging Lines -> rfpBRAIN AI Core */}
            <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-6">
              {MEMORY_SOURCES.map((src, idx) => {
                const Icon = src.icon;
                return (
                  <motion.div
                    key={src.label}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0, y: 10 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.3,
                      delay: shouldReduceMotion ? 0 : idx * 0.06,
                    }}
                    className="flex flex-col items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-2 py-3 text-center transition-colors hover:border-white/20"
                  >
                    <Icon className="h-5 w-5" />
                    <span className="text-[10px] font-medium text-zinc-300 leading-tight">
                      {src.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            {/* Animated SVG Convergence Connectors */}
            <div className="relative mx-auto my-1 h-11 w-full max-w-md" aria-hidden="true">
              <svg viewBox="0 0 400 44" fill="none" className="h-full w-full">
                {[35, 100, 165, 235, 300, 365].map((x, idx) => (
                  <motion.path
                    key={x}
                    d={`M${x},0 C${x},24 200,18 200,44`}
                    stroke="url(#approach-grad)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.55,
                      delay: shouldReduceMotion ? 0 : 0.25 + idx * 0.04,
                    }}
                  />
                ))}
                <defs>
                  <linearGradient id="approach-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#fb7185" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#f08a4b" stopOpacity="0.95" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Central Hub: Memory Layer + AI (Parallel) */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, delay: shouldReduceMotion ? 0 : 0.45 }}
              className="mx-auto flex flex-wrap items-center justify-center gap-2.5"
            >
              <div className="flex items-center gap-2 rounded-full border border-[#f08a4b]/50 bg-[#f08a4b]/15 px-3.5 py-1.5 text-xs font-semibold text-amber-100 shadow-[0_0_24px_rgba(240,138,75,0.2)]">
                <img
                  src="/logo-white.png"
                  alt="rfpBRAIN logo"
                  width={18}
                  height={14}
                  className="h-3.5 w-auto object-contain"
                />
                <span>rfpBRAIN Memory Layer</span>
              </div>

              <span
                aria-hidden="true"
                className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] font-mono text-xs font-bold text-zinc-200"
              >
                +
              </span>

              <div className="flex items-center gap-2 rounded-full border border-[#60a5fa]/50 bg-[#60a5fa]/15 px-3.5 py-1.5 text-xs font-semibold text-blue-100 shadow-[0_0_24px_rgba(96,165,250,0.2)]">
                <AiHeadIcon className="h-4 w-4 shrink-0" />
                <span>AI Reasoning</span>
              </div>
            </motion.div>

            {/* Direct Connector: Memory Layer + AI come together and feed directly into Output */}
            <div className="relative mx-auto my-1 h-14 w-full" aria-hidden="true">
              <svg
                viewBox="0 0 600 56"
                fill="none"
                preserveAspectRatio="none"
                className="h-full w-full"
              >
                {/* Memory Layer curves smoothly right to merge point */}
                <motion.path
                  d="M205,0 C205,32 531,14 531,40"
                  stroke="#f08a4b"
                  strokeOpacity="0.75"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: shouldReduceMotion ? 0 : 0.55, ease: "easeInOut" }}
                />
                {/* AI Reasoning curves smoothly right to the same merge point */}
                <motion.path
                  d="M395,0 C395,28 531,16 531,40"
                  stroke="#60a5fa"
                  strokeOpacity="0.8"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: shouldReduceMotion ? 0 : 0.6, ease: "easeInOut" }}
                />
                {/* Combined stem straight down with arrowhead into the Output node */}
                <motion.path
                  d="M531,40 L531,53"
                  stroke="#34d399"
                  strokeOpacity="0.9"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.3, delay: shouldReduceMotion ? 0 : 0.9, ease: "easeOut" }}
                />
                <motion.path
                  d="M526,47 L531,54 L536,47"
                  stroke="#34d399"
                  strokeOpacity="0.95"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.2, delay: shouldReduceMotion ? 0 : 1.1 }}
                />
              </svg>
            </div>

            {/* Parallel Lanes + Converging Output */}
            <div className="grid items-center gap-4 lg:grid-cols-[minmax(0,1fr)_48px_138px]">
              <div className="space-y-2.5">
                {PARALLEL_LANES.map((lane, idx) => {
                  const Icon = lane.icon;
                  return (
                    <motion.div
                      key={lane.title}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 1, x: 0 }
                          : { opacity: 0, x: -12 }
                      }
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 0.35,
                        delay: shouldReduceMotion ? 0 : 0.55 + idx * 0.06,
                      }}
                      className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.1] bg-[#14141c] px-3.5 py-2.5"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4 shrink-0" />
                        <span className="text-xs font-medium text-white">
                          {lane.title}
                        </span>
                      </div>
                      <span className="font-mono text-[10px] text-zinc-400">
                        {lane.meta}
                      </span>
                    </motion.div>
                  );
                })}
              </div>

              {/* Horizontal SVG Merge Lines (desktop) */}
              <div className="hidden h-44 w-12 lg:block" aria-hidden="true">
                <svg viewBox="0 0 48 176" fill="none" className="h-full w-full">
                  {[22, 66, 110, 154].map((y, idx) => (
                    <motion.path
                      key={y}
                      d={`M0,${y} C22,${y} 26,88 48,88`}
                      stroke="#34d399"
                      strokeOpacity="0.65"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      initial={
                        shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }
                      }
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 0.5,
                        delay: shouldReduceMotion ? 0 : 0.75 + idx * 0.05,
                      }}
                    />
                  ))}
                </svg>
              </div>

              {/* Converged Output Badge */}
              <motion.div
                initial={
                  shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }
                }
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : 1.05 }}
                className="rounded-xl border border-emerald-500/35 bg-emerald-950/30 p-3.5 text-center shadow-[0_0_28px_rgba(52,211,153,0.12)]"
              >
                <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                  Output
                </p>
                <p className="mt-1 text-xs font-bold text-white">
                  Minutes to review-ready
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
