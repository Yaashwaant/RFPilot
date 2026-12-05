"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, AlertTriangle, CheckCircle2 } from "lucide-react";

export function DifferentiatorSection() {
  return (
    <section id="differentiator" className="relative z-10 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-10 rounded-3xl border border-white/[0.1] bg-[#09090d]/90 p-7 shadow-2xl sm:p-12 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-widest text-[#fb7185]">
              The Differentiator
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              It stays honest.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              The fear with AI is that it confidently makes something up — and one
              fabricated claim can sink a bid and your standing with the buyer.
              rfpBRAIN AI&apos;s AI answers strictly from your company memory layer or triggers a{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-amber-200">
                NO_SOURCE
              </code>{" "}
              gap flag. Where your firm hasn&apos;t done something, it says so and
              pivots to genuine adjacent experience.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-xs text-zinc-300">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                Zero-hallucination guardrail
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#60a5fa]" />
                Source + confidence score on every cell
              </span>
            </div>
          </div>

          {/* Right: Real Honest Output Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl border border-white/[0.12] bg-[#0d0d13] p-6 lg:col-span-6"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <span className="font-mono text-xs text-zinc-400">
                Solicitation Question · Cell B28
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 font-mono text-[11px] text-amber-300">
                <AlertTriangle className="h-3 w-3" />
                GAP FLAGGED · NO_SOURCE
              </span>
            </div>

            <p className="mt-4 text-sm font-medium text-white">
              &ldquo;Has your firm delivered FedRAMP High authorization support
              for a federal defense agency in the past 24 months?&rdquo;
            </p>

            <div className="mt-4 rounded-xl border border-rose-500/25 bg-rose-950/20 p-4">
              <p className="text-xs leading-relaxed text-zinc-200 sm:text-sm">
                <strong className="text-rose-300">Honest Draft:</strong> No —
                no verified FedRAMP High defense engagement was found in your
                record. We recommend partnering with a specialist or pivoting to
                your adjacent <span className="underline decoration-zinc-500">SOC 2 Type II &amp; StateRAMP</span>{" "}
                deliverables.
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-2.5 font-mono text-[11px] text-zinc-400">
                <span>Source check: 0 matching FedRAMP High records</span>
                <span className="text-amber-300">Confidence: Low (Flagged)</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
