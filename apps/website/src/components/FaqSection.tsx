"use client";

import React, { useState } from "react";
import { ChevronDown, ArrowRight } from "lucide-react";

interface FaqSectionProps {
  onOpenAuth: (mode: "login" | "signup") => void;
}

const FAQS = [
  {
    q: "Does it make things up?",
    a: "No — that is the core design goal. rfpBRAIN AI's AI only generates answers from your company memory layer (past proposals, policies, and collateral), cites what each answer is built on, and triggers a NO_SOURCE gap flag where your record is thin instead of inventing experience.",
  },
  {
    q: "What happens to our data and past proposals?",
    a: "Your files are chunked and indexed into an isolated per-workspace search store (text chunks and embeddings only) so drafts can cite exact pages. Your data is encrypted in transit (TLS 1.3) and at rest (AES-256), never pooled across customers, never used to train AI models, and deleted when you remove your workspace.",
  },
  {
    q: "How fast is it, really?",
    a: "Drop in a raw Excel questionnaire or PDF solicitation and start generating cited cell-by-cell drafts in seconds. Teams typically go from raw solicitation to a review-ready first draft in hours instead of weekends.",
  },
  {
    q: "What kinds of solicitations does it handle?",
    a: "rfpBRAIN AIhandles Excel security questionnaires (SIG, CAIQ, custom vendor sheets), state & local government RFPs/ITBs/RFQs, disaster-recovery (FEMA, CDBG-DR) solicitations, and commercial RFIs while keeping formulas and formatting intact.",
  },
];

export function FaqSection({ onOpenAuth }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(1);

  return (
    <section id="faq" className="relative z-10 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-[#fb7185]">
            Questions
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            The things teams ask first
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#09090d]/90"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between px-6 py-5 text-left text-sm font-semibold text-white sm:text-base"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 ${isOpen ? "rotate-180 text-white" : ""
                      }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-white/[0.06] px-6 py-4 text-sm leading-relaxed text-zinc-400">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-14 rounded-3xl border border-white/[0.12] bg-gradient-to-br from-[#121016] via-[#0a0a0e] to-[#170d10] p-8 text-center sm:p-12">
          <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            See it on your own document — this week.
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-400">
            Upload one live or recent RFP or Excel questionnaire and watch
            rfpBRAIN AIextract requirements and draft cited answers in real time.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenAuth("signup")}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#050507] transition-colors hover:bg-zinc-200"
            >
              <span>Start Free Pilot</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth("login")}
              className="cursor-pointer rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white"
            >
              Sign in
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
