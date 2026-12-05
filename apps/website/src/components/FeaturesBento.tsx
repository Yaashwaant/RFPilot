"use client";

import React from "react";
import { motion } from "framer-motion";
import { FileSpreadsheet, ShieldAlert, SearchCode, Layers3 } from "lucide-react";

const FEATURES = [
  {
    title: "Your Excel comes back exactly as it went in",
    description:
      "You are always in control: choose which questions AI answers and in what sequence. Merged cells, formulas, conditional rules, and custom formatting stay intact on export.",
    icon: FileSpreadsheet,
    tag: "Human-in-Control · .xlsx",
    span: "md:col-span-7",
  },
  {
    title: "Flags gaps instead of guessing",
    description:
      "When your knowledge base lacks verified evidence, rfpBRAIN AIflags NO_SOURCE so your SMEs review rather than ship an unverified claim.",
    icon: ShieldAlert,
    tag: "Gap Detection",
    span: "md:col-span-5",
  },
  {
    title: "Never misses a product code or ISO control",
    description:
      "AI retrieves from your company memory layer using both conceptual meaning and exact keyword matching so compliance IDs, SKUs, and clauses are cited accurately.",
    icon: SearchCode,
    tag: "Precision Retrieval",
    span: "md:col-span-5",
  },
  {
    title: "Isolated per customer workspace",
    description:
      "Database records, uploaded documents, and search indexes are partitioned by workspace—never pooled across accounts or used for training.",
    icon: Layers3,
    tag: "Tenant Isolation",
    span: "md:col-span-7",
  },
];

export function FeaturesBento() {
  return (
    <section id="features" className="relative z-10 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[#fb7185]">
            Built for Bid Teams
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Every answer traced. Zero broken spreadsheets.
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-12">
          {FEATURES.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#09090d]/90 p-7 transition-colors duration-200 hover:border-[#f08a4b]/40 ${feat.span}`}
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#f08a4b]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-400">
                    {feat.tag}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-white">{feat.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {feat.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
