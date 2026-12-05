"use client";

import React from "react";
import { motion } from "framer-motion";
import { Landmark, ShieldAlert, Briefcase, Database, Lock } from "lucide-react";

const AUDIENCES = [
  {
    title: "Security & Pre-Sales Teams",
    description:
      "Answer 100–400 row Excel security questionnaires (SIG, CAIQ, custom vendor sheets) with cell-level citations and preserved formulas.",
    proof: "Primary wedge · Native .xlsx cell-by-cell drafting",
    icon: Briefcase,
  },
  {
    title: "State & Local Gov Responders",
    description:
      "Extract mandatory requirements and pass/fail gates from dense RFPs, ITBs, and RFQs across municipal and state agencies.",
    proof: "Traceable requirement checklists & past-performance recall",
    icon: Landmark,
  },
  {
    title: "Disaster-Recovery & EM Firms",
    description:
      "Respond to short-fuse FEMA, CDBG-DR, and state emergency-management solicitations where turnaround speed decides eligibility.",
    proof: "Draft first-pass compliance matrices in hours",
    icon: ShieldAlert,
  },
];

const LIVE_SOURCES = [
  "Direct Upload (.xlsx, .pdf, .docx)",
  "Google Drive",
  "Past Proposal Archive",
];

const ROADMAP_CONNECTORS = [
  "SharePoint",
  "OneDrive",
  "Confluence",
  "Salesforce",
  "Box",
  "Slack",
  "Jira",
  "ServiceNow",
  "Amazon S3",
  "GitHub",
];

export function AudienceAndIntegrations() {
  return (
    <>
      {/* Who It's For */}
      <section className="relative z-10 px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-[#f08a4b]">
              Who It&apos;s For
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Built for teams answering high-stakes questionnaires.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {AUDIENCES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#09090d]/90 p-7 transition-colors hover:border-[#f08a4b]/40"
                >
                  <div>
                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#f08a4b]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  </div>
                  <p className="mt-5 border-t border-white/[0.06] pt-3 font-mono text-[11px] text-zinc-500">
                    {item.proof}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Knowledge Base */}
      <section id="knowledge-base" className="relative z-10 px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-6xl rounded-3xl border border-white/[0.09] bg-[#09090d]/90 p-7 sm:p-12">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-[#fb7185]">
              Your AI Memory Layer
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              AI answers from your record — wherever it lives.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Upload past proposals, security policies, and capability statements
              to build an isolated company memory layer that powers every AI answer.
            </p>
          </div>

          <div className="mt-8 space-y-5">
            <div>
              <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                Available Now
              </p>
              <div className="flex flex-wrap gap-2.5">
                {LIVE_SOURCES.map((name) => (
                  <span
                    key={name}
                    className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-950/20 px-4 py-2.5 text-xs font-medium text-emerald-100 sm:text-sm"
                  >
                    <Database className="h-3.5 w-3.5 text-emerald-400" />
                    {name}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Enterprise Sync (Roadmap)
              </p>
              <div className="flex flex-wrap gap-2">
                {ROADMAP_CONNECTORS.map((name) => (
                  <span
                    key={name}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#101016] px-3.5 py-2 text-xs text-zinc-400"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-950/15 p-4 text-xs leading-relaxed text-zinc-300 sm:text-sm">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            <p>
              <strong className="text-white">How your data is stored:</strong>{" "}
              Your documents are chunked and indexed inside an isolated
              per-workspace search store (chunks and embeddings only) so drafts
              can cite exact pages. Your data is never pooled across customers,
              never used to train AI models, and deleted when you remove your
              workspace.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
