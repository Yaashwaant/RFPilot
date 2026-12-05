"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  Play,
  Pause,
  Maximize2,
} from "lucide-react";
import { ApproachComparison } from "@/components/ApproachSection";

interface HeroSectionProps {
  onOpenAuth: (mode: "login" | "signup") => void;
  onQuickDemo: () => void;
}

export function HeroSection({ onOpenAuth, onQuickDemo }: HeroSectionProps) {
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

  return (
    <section id="product" className="relative z-10 px-4 pt-10 pb-20 sm:px-6 sm:pt-16 sm:pb-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative py-8 sm:py-12"
        >

          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            {/* Live Pill Badge */}
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-zinc-300">
              <span className="font-semibold text-[#60a5fa]">rfpBRAIN AI</span>
              <span>AI platform that answers your RFP inquiries</span>
            </div>

            {/* Hero Display Headline */}
            <h1 className="text-4xl font-bold tracking-[-0.035em] text-white sm:text-6xl sm:leading-[1.05]">
              Respond to an RFP in minutes — not weeks.
            </h1>

            {/* Concise 2-line Subtitle */}
            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              AI generates cited answers directly from your company existing knowledge base.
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

            {/* Trust Pillars */}
            <p className="mt-4 text-xs text-zinc-500">
              Free pilot · You choose which questions AI answers &amp; in what sequence · Excel formatting stays intact · Your data stays yours
            </p>
          </div>

          {/* Generous spacing, then Sequential vs. Parallel Animation */}
          <div className="mt-14">
            <ApproachComparison />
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
                    rfpBRAIN AI— Live In-Situ Walkthrough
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
                  aria-label="rfpBRAIN AIlive product walkthrough animation"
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
              <p className="mt-1 text-xs font-medium text-[#f08a4b]">AI-drafted from memory</p>
              <p className="mt-1 text-[11px] leading-relaxed text-zinc-500">
                generated from your memory layer or flagged as a gap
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
