"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowUp,
  FileSpreadsheet,
  ShieldCheck,
  Sparkles,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  Play,
  Pause,
  Maximize2,
} from "lucide-react";

interface HeroSectionProps {
  onOpenAuth: (mode: "login" | "signup") => void;
  onQuickDemo: () => void;
}

const SAMPLE_PROMPTS = [
  {
    id: "encryption",
    label: "Encryption & Security",
    icon: ShieldCheck,
    question: "Describe your encryption at rest and tenant isolation posture.",
    answer:
      "Uploaded RFP workbooks and workspace indexes are encrypted at rest using AES-256 and in transit via TLS 1.3. Each customer workspace is tenant-isolated, with SOC 2 Type II attestation in progress.",
    source: "Security_Architecture_Brief.pdf · Page 4 · 98% match",
  },
  {
    id: "excel",
    label: "Excel Fidelity",
    icon: FileSpreadsheet,
    question: "How does rfpCOPILOT preserve formulas and merged cells in .xlsx files?",
    answer:
      "Answers are written directly inside the live spreadsheet editor. Existing formulas, conditional formatting, row heights, and merged cell ranges remain intact when you export.",
    source: "Product_Capabilities_Guide.pdf · Section 2 · 96% match",
  },
  {
    id: "rag",
    label: "Gap Detection",
    icon: BookOpen,
    question: "What happens if our knowledge base lacks an answer to an RFP question?",
    answer:
      "If retrieval falls below the relevance threshold, rfpCOPILOT triggers a NO_SOURCE gap flag instead of guessing—routing the cell to your SME for review.",
    source: "Verification_Workflow_Guide.pdf · Page 3 · 99% match",
  },
];

export function HeroSection({ onOpenAuth, onQuickDemo }: HeroSectionProps) {
  const [prompt, setPrompt] = useState("");
  const [activeSample, setActiveSample] = useState<(typeof SAMPLE_PROMPTS)[number] | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(!shouldReduceMotion);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (shouldReduceMotion) {
      vid.pause();
      setIsPlaying(false);
    } else {
      vid.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  }, [shouldReduceMotion]);

  const togglePlayback = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().then(() => setIsPlaying(true)).catch(() => { });
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const handleFullscreen = () => {
    const vid = videoRef.current;
    if (vid?.requestFullscreen) {
      vid.requestFullscreen().catch(() => { });
    }
  };

  const handleRunPrompt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) {
      setActiveSample(SAMPLE_PROMPTS[0]);
      setPrompt(SAMPLE_PROMPTS[0].question);
      return;
    }
    const lower = prompt.toLowerCase();
    const matched =
      SAMPLE_PROMPTS.find(
        (s) =>
          lower.includes("excel") || lower.includes("formula")
            ? s.id === "excel"
            : lower.includes("gap") || lower.includes("lack")
              ? s.id === "rag"
              : s.id === "encryption"
      ) || SAMPLE_PROMPTS[0];
    setActiveSample(matched);
  };

  return (
    <section id="product" className="relative z-10 px-4 pt-10 pb-20 sm:px-6 sm:pt-16 sm:pb-28">
      <div className="mx-auto max-w-5xl">
        {/* Floating Dark Canvas Frame inspired by the attached design */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[28px] border border-white/[0.1] bg-[#07070a]/90 px-6 py-14 shadow-[0_32px_120px_rgba(0,0,0,0.85)] backdrop-blur-2xl sm:px-12 sm:py-20"
        >
          {/* Subtle internal top-edge highlight */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            {/* Live Pill Badge */}
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-zinc-300">
              <span className="font-semibold text-[#60a5fa]">rfpCOPILOT</span>
              <span>For proposal, security &amp; government responders</span>
            </div>

            {/* Hero Display Headline */}
            <h1 className="text-4xl font-bold tracking-[-0.035em] text-white sm:text-6xl sm:leading-[1.05]">
              Respond to an RFP in minutes — not weeks.
            </h1>

            {/* Concise 2-line Subtitle */}
            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              Every answer is backed by a memory layer holding your company
              knowledge.
            </p>

            {/* Signature Interactive Prompt Box */}
            <form
              onSubmit={handleRunPrompt}
              className="mt-9 w-full rounded-2xl border border-white/[0.12] bg-[#0d0d12]/95 p-4 text-left shadow-[0_20px_60px_rgba(0,0,0,0.65)] transition-colors focus-within:border-white/25"
            >
              <textarea
                rows={2}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ask an RFP question to test grounded citation..."
                aria-label="Test an RFP question"
                className="w-full resize-none bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none sm:text-base"
              />

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-3">
                {/* Left Feature / Sample Chips */}
                <div className="flex flex-wrap items-center gap-2">
                  {SAMPLE_PROMPTS.map((sample) => {
                    const Icon = sample.icon;
                    const isSelected = activeSample?.id === sample.id;
                    return (
                      <button
                        key={sample.id}
                        type="button"
                        onClick={() => {
                          setPrompt(sample.question);
                          setActiveSample(sample);
                        }}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all duration-150 ${isSelected
                            ? "border-[#f08a4b]/60 bg-[#f08a4b]/15 text-amber-200"
                            : "border-white/[0.1] bg-white/[0.03] text-zinc-300 hover:border-white/20 hover:text-white"
                          }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span>{sample.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Right Engine Tag + Submit */}
                <div className="flex items-center gap-2">
                  <span className="hidden rounded-lg border border-white/[0.1] bg-white/[0.03] px-2.5 py-1.5 font-mono text-[11px] text-zinc-400 sm:inline-flex">
                    Source-Cited Drafts
                  </span>
                  <button
                    type="submit"
                    aria-label="Run sample RFP query"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-white text-[#050507] transition-transform duration-150 hover:scale-105 hover:bg-zinc-200"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </form>

            {/* Live Simulated Grounded Response */}
            <AnimatePresence mode="wait">
              {activeSample && (
                <motion.div
                  key={activeSample.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="mt-4 w-full rounded-xl border border-emerald-500/20 bg-emerald-950/20 p-4 text-left"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Grounded Draft Ready
                    </span>
                    <span className="font-mono text-[11px] text-zinc-400">
                      {activeSample.source}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-200 sm:text-sm">
                    {activeSample.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Helper Caption + Trust Pillars */}
            <p className="mt-4 text-xs text-zinc-500">
              Free pilot · Every answer cites its source or flags a gap · Your Excel stays intact · Your data stays yours
            </p>

            {/* Primary & Secondary Action Row */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onOpenAuth("signup")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#050507] shadow-[0_0_32px_rgba(251,113,133,0.28)] transition-all duration-200 hover:bg-zinc-200"
              >
                <span>Start Free Pilot</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onQuickDemo}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-zinc-200 transition-all duration-200 hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
              >
                <Sparkles className="h-4 w-4 text-[#f08a4b]" />
                <span>Sign in to Demo Workspace</span>
              </button>
            </div>
          </div>

          {/* Product Animation Video Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto mt-14 max-w-4xl"
          >
            {/* Warm coral-amber rim glow behind video frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-[26px] bg-gradient-to-tr from-[#fb7185]/20 via-[#f08a4b]/15 to-transparent blur-2xl"
            />

            <div className="relative overflow-hidden rounded-2xl border border-white/[0.14] bg-[#0a0a0e] shadow-[0_28px_90px_rgba(0,0,0,0.85)]">
              {/* Minimal App Chrome Bar */}
              <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0e0e14] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 font-mono text-[11px] text-zinc-400">
                    rfpCOPILOT — Live In-Situ Walkthrough
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-zinc-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#f08a4b]" />
                  Product Demo
                </span>
              </div>

              {/* Video Surface */}
              <div className="relative aspect-[1600/894] w-full bg-[#050507]">
                <video
                  ref={videoRef}
                  src="/media/product-demo.mp4"
                  poster="/media/product-demo-poster.jpg"
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  aria-label="rfpCOPILOT live product walkthrough animation"
                  className="h-full w-full object-cover"
                />

                {/* Overlay Playback Controls */}
                <div className="absolute right-3 bottom-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={togglePlayback}
                    aria-label={isPlaying ? "Pause product animation" : "Play product animation"}
                    className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-black/70 px-3 text-xs font-medium text-white backdrop-blur-md transition-colors hover:border-white/30 hover:bg-black/85"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" />
                        <span>Play</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleFullscreen}
                    aria-label="View product animation fullscreen"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/70 text-white backdrop-blur-md transition-colors hover:border-white/30 hover:bg-black/85"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 4 Key Metrics Strip */}
          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-4">
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
              <p className="text-2xl font-bold tracking-tight text-white">Minutes</p>
              <p className="mt-1 text-xs font-medium text-[#f08a4b]">not weeks</p>
              <p className="mt-1 text-[11px] leading-relaxed text-zinc-500">
                from raw solicitation to a review-ready first draft
              </p>
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
              <p className="text-2xl font-bold tracking-tight text-white">Every</p>
              <p className="mt-1 text-xs font-medium text-[#f08a4b]">requirement extracted</p>
              <p className="mt-1 text-[11px] leading-relaxed text-zinc-500">
                questions, mandatory items, and pass/fail gates
              </p>
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
              <p className="text-2xl font-bold tracking-tight text-white">Cited</p>
              <p className="mt-1 text-xs font-medium text-[#f08a4b]">every draft traced</p>
              <p className="mt-1 text-[11px] leading-relaxed text-zinc-500">
                backed by your source files or flagged as a gap
              </p>
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
              <p className="text-2xl font-bold tracking-tight text-white">~75%</p>
              <p className="mt-1 text-xs font-medium text-[#f08a4b]">first-draft time saved</p>
              <p className="mt-1 text-[11px] leading-relaxed text-zinc-500">
                modeled on a 120-question security &amp; RFP baseline
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
