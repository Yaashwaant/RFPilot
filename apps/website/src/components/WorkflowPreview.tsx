"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MousePointerClick, Cpu, CheckCheck, FileText } from "lucide-react";

const STEPS = [
  {
    id: "ingest",
    step: "01",
    title: "Ingest",
    description:
      "Drop in the raw RFP, RFI, or Excel questionnaire — exactly as posted, in whatever format it arrived.",
    icon: MousePointerClick,
    cellStatus: "Workbook loaded · 100% formulas intact",
    draftText: "",
  },
  {
    id: "extract",
    step: "02",
    title: "Extract",
    description:
      "Every requirement, question, and mandatory item is pulled into a traceable compliance checklist and cell anchor.",
    icon: FileText,
    cellStatus: "Selected B14 · Requirement traced",
    draftText: "",
  },
  {
    id: "draft",
    step: "03",
    title: "AI Drafts from Memory",
    description:
      "AI generates cited first responses directly from your company memory layer — never fabricated.",
    icon: Cpu,
    cellStatus: "Streaming SSE · 2 citations verified",
    draftText:
      "Yes. All production databases use AES-256 encryption at rest with automated 90-day KMS key rotation (SOC2_2026.pdf, p.14).",
  },
  {
    id: "review",
    step: "04",
    title: "Review",
    description:
      "Your team and SMEs sharpen and approve a strong draft instead of starting from a blank page.",
    icon: CheckCheck,
    cellStatus: "Accepted · Saved to workbook",
    draftText:
      "Yes. All production databases use AES-256 encryption at rest with automated 90-day KMS key rotation (SOC2_2026.pdf, p.14).",
  },
] as const;

export function WorkflowPreview() {
  const [activeIndex, setActiveIndex] = useState(2);
  const current = STEPS[activeIndex];

  return (
    <section id="workflow" className="relative z-10 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[#f08a4b]">
            How It Works
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            From a messy solicitation to a submission-ready draft.
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            You are always in control: select which questions AI answers and in
            what sequence, keeping every formula and cell format intact.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Interactive Step Selector */}
          <div className="flex flex-col gap-3 lg:col-span-5">
            {STEPS.map((item, idx) => {
              const Icon = item.icon;
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`cursor-pointer rounded-2xl border p-5 text-left transition-all duration-200 ${
                    active
                      ? "border-[#f08a4b]/50 bg-[#111116] shadow-[0_12px_40px_rgba(240,138,75,0.1)]"
                      : "border-white/[0.07] bg-[#09090d]/80 hover:border-white/15"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2.5 text-sm font-semibold text-white">
                      <Icon
                        className={`h-4 w-4 ${
                          active ? "text-[#f08a4b]" : "text-zinc-400"
                        }`}
                      />
                      {item.title}
                    </span>
                    <span className="font-mono text-xs text-zinc-500">
                      {item.step}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                    {item.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Live Spreadsheet Mockup */}
          <motion.div
            key={current.id}
            initial={{ opacity: 0.7, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0a0a0e] shadow-2xl lg:col-span-7"
          >
            {/* Spreadsheet Chrome */}
            <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0f0f15] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-3 font-mono text-xs text-zinc-400">
                  Enterprise_Security_RFP_2026.xlsx
                </span>
              </div>
              <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-[#60a5fa]">
                {current.cellStatus}
              </span>
            </div>

            {/* Grid Header */}
            <div className="grid grid-cols-12 border-b border-white/[0.06] bg-[#0d0d12] font-mono text-[11px] text-zinc-500">
              <div className="col-span-1 border-r border-white/[0.06] px-2 py-2 text-center">
                #
              </div>
              <div className="col-span-5 border-r border-white/[0.06] px-3 py-2">
                B · Security Question
              </div>
              <div className="col-span-6 px-3 py-2">C · Vendor Response</div>
            </div>

            {/* Row 13 */}
            <div className="grid grid-cols-12 border-b border-white/[0.06] text-xs text-zinc-400">
              <div className="col-span-1 border-r border-white/[0.06] px-2 py-3 text-center font-mono text-zinc-600">
                13
              </div>
              <div className="col-span-5 border-r border-white/[0.06] px-3 py-3">
                Do you support SAML 2.0 SSO?
              </div>
              <div className="col-span-6 px-3 py-3 text-zinc-300">
                Yes, Okta, Azure AD, and Google Workspace SAML 2.0 are supported.{" "}
                <span className="font-mono text-[11px] text-emerald-400">
                  (Identity_Policy_2026.pdf, p.7)
                </span>
              </div>
            </div>

            {/* Active Row 14 */}
            <div className="grid grid-cols-12 border-b border-white/[0.06] bg-white/[0.02] text-xs">
              <div className="col-span-1 border-r border-white/[0.06] px-2 py-4 text-center font-mono text-zinc-400">
                14
              </div>
              <div
                className={`col-span-5 border-r border-white/[0.06] px-3 py-4 text-white ${
                  activeIndex === 1 ? "ring-2 ring-inset ring-[#f08a4b]" : ""
                }`}
              >
                Describe encryption at rest and key rotation policies.
              </div>
              <div
                className={`col-span-6 px-3 py-4 transition-colors ${
                  activeIndex === 2
                    ? "bg-blue-500/10 text-blue-100 ring-2 ring-inset ring-blue-400/70"
                    : activeIndex === 3
                    ? "bg-emerald-500/10 text-emerald-100 ring-1 ring-inset ring-emerald-400/40"
                    : "text-zinc-600"
                }`}
              >
                {current.draftText || "Click 'Go' to stream grounded answer..."}
              </div>
            </div>

            {/* Citation Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0c0c11] px-4 py-3 text-xs text-zinc-400">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5">
                  <FileText className="h-3.5 w-3.5 text-[#fb7185]" />
                  <span>SOC2_2026.pdf · p.14</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FileText className="h-3.5 w-3.5 text-[#f08a4b]" />
                  <span>Cloud_KMS_Policy.pdf · p.3</span>
                </span>
              </div>
              <span className="font-mono text-[11px] text-zinc-500">
                Formula &amp; Merge Guard: Active
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
