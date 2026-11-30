"use client";

import React from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

/**
 * Dimensional sculptural coral-amber-rose wave backdrop inspired by the
 * signature dark-frame + warm organic ribbon aesthetic.
 */
export function SculpturalWaveBackdrop() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const yBack = useTransform(scrollY, [0, 900], [0, shouldReduceMotion ? 0 : 80]);
  const yMid = useTransform(scrollY, [0, 900], [0, shouldReduceMotion ? 0 : -50]);
  const yFront = useTransform(scrollY, [0, 900], [0, shouldReduceMotion ? 0 : -110]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#040406]"
    >
      {/* Top-right warm ambient rose/coral bloom */}
      <motion.div
        style={{ y: yBack }}
        className="absolute -top-40 right-[-10%] h-[680px] w-[780px] rounded-full opacity-45 blur-[120px]"
      >
        <div className="h-full w-full rounded-full bg-[radial-gradient(circle_at_center,_#fb7185_0%,_#d97736_42%,_transparent_75%)]" />
      </motion.div>

      {/* Bottom-left deep terracotta/plum glow */}
      <motion.div
        style={{ y: yBack }}
        className="absolute top-[25%] -left-[12%] h-[620px] w-[620px] rounded-full opacity-35 blur-[130px]"
      >
        <div className="h-full w-full rounded-full bg-[radial-gradient(circle_at_center,_#f43f5e_0%,_#7c2d12_48%,_transparent_75%)]" />
      </motion.div>

      {/* Sculptural 3D-like flowing silk ribbons */}
      <motion.svg
        style={{ y: yMid }}
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-80"
      >
        <defs>
          <linearGradient id="ribbon-coral-amber" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1b0a10" stopOpacity="0.95" />
            <stop offset="28%" stopColor="#9f3548" stopOpacity="0.88" />
            <stop offset="56%" stopColor="#f47280" stopOpacity="0.92" />
            <stop offset="82%" stopColor="#f09452" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#fbbf82" stopOpacity="0.85" />
          </linearGradient>

          <linearGradient id="ribbon-amber-deep" x1="15%" y1="90%" x2="95%" y2="15%">
            <stop offset="0%" stopColor="#090507" stopOpacity="0.98" />
            <stop offset="35%" stopColor="#7c2d12" stopOpacity="0.85" />
            <stop offset="68%" stopColor="#e67e45" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#fda4af" stopOpacity="0.82" />
          </linearGradient>

          <linearGradient id="ribbon-highlight" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#fb7185" stopOpacity="0" />
            <stop offset="45%" stopColor="#fecdd3" stopOpacity="0.45" />
            <stop offset="75%" stopColor="#fed7aa" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          <filter id="soft-sculpt" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>

        {/* Deep sweeping background fold */}
        <path
          d="M-120,860 C180,760 280,540 520,560 C760,580 860,770 1120,690 C1310,630 1420,420 1560,340 L1560,960 L-120,960 Z"
          fill="url(#ribbon-coral-amber)"
          opacity="0.72"
        />

        {/* Secondary warm amber sculptural crest */}
        <path
          d="M-80,920 C210,820 390,650 670,680 C930,708 1060,840 1320,720 C1430,668 1510,560 1580,510 L1580,980 L-80,980 Z"
          fill="url(#ribbon-amber-deep)"
          opacity="0.9"
        />

        {/* Specular crest highlight line */}
        <path
          d="M140,860 C340,740 480,625 710,658 C950,692 1080,805 1335,695 C1425,656 1495,580 1560,530"
          stroke="url(#ribbon-highlight)"
          strokeWidth="3"
          fill="none"
          filter="url(#soft-sculpt)"
        />
      </motion.svg>

      {/* Foreground soft bottom vignette to blend seamlessly into lower sections */}
      <motion.div
        style={{ y: yFront }}
        className="absolute inset-x-0 bottom-0 h-[42vh] bg-gradient-to-t from-[#050507] via-[#050507]/80 to-transparent"
      />

      {/* Subtle top vignette for crisp navbar legibility */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#050507]/90 to-transparent" />
    </div>
  );
}
