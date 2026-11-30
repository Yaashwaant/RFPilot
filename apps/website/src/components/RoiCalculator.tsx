"use client";

import React, { useState } from "react";
import { Calculator } from "lucide-react";

interface RoiCalculatorProps {
  onOpenAuth: (mode: "login" | "signup") => void;
}

export function RoiCalculator({ onOpenAuth }: RoiCalculatorProps) {
  const [rfpsPerQuarter, setRfpsPerQuarter] = useState(6);
  const [questionsPerRfp, setQuestionsPerRfp] = useState(120);
  const [minutesManual, setMinutesManual] = useState(18);
  const [hourlyRate, setHourlyRate] = useState(135);

  const manualHoursPerQuarter = Math.round(
    (rfpsPerQuarter * questionsPerRfp * minutesManual) / 60
  );
  // Assuming ~75% first-draft time reduction with in-situ grounded generation
  const hoursSavedPerQuarter = Math.round(manualHoursPerQuarter * 0.75);
  const annualSavings = hoursSavedPerQuarter * 4 * hourlyRate;

  return (
    <section id="roi" className="relative z-10 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl rounded-3xl border border-white/[0.1] bg-[#09090d]/90 p-7 sm:p-12">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Intro + Sliders */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-widest text-[#f08a4b]">
              ROI Calculator
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              See what it could save your team.
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Drag four sliders to your team&apos;s reality and watch the hours
              and dollars add up — transparent math, your numbers.
            </p>

            <div className="mt-8 space-y-5">
              <div>
                <div className="mb-1.5 flex justify-between text-xs font-medium text-zinc-300">
                  <label htmlFor="roi-rfps">RFPs / questionnaires per quarter</label>
                  <span className="font-mono text-white">{rfpsPerQuarter}</span>
                </div>
                <input
                  id="roi-rfps"
                  type="range"
                  min={1}
                  max={30}
                  value={rfpsPerQuarter}
                  onChange={(e) => setRfpsPerQuarter(Number(e.target.value))}
                  className="w-full accent-[#f08a4b]"
                />
              </div>

              <div>
                <div className="mb-1.5 flex justify-between text-xs font-medium text-zinc-300">
                  <label htmlFor="roi-questions">Average requirements per RFP</label>
                  <span className="font-mono text-white">{questionsPerRfp}</span>
                </div>
                <input
                  id="roi-questions"
                  type="range"
                  min={20}
                  max={400}
                  step={10}
                  value={questionsPerRfp}
                  onChange={(e) => setQuestionsPerRfp(Number(e.target.value))}
                  className="w-full accent-[#f08a4b]"
                />
              </div>

              <div>
                <div className="mb-1.5 flex justify-between text-xs font-medium text-zinc-300">
                  <label htmlFor="roi-minutes">Minutes per requirement manually</label>
                  <span className="font-mono text-white">{minutesManual} min</span>
                </div>
                <input
                  id="roi-minutes"
                  type="range"
                  min={5}
                  max={45}
                  value={minutesManual}
                  onChange={(e) => setMinutesManual(Number(e.target.value))}
                  className="w-full accent-[#f08a4b]"
                />
              </div>

              <div>
                <div className="mb-1.5 flex justify-between text-xs font-medium text-zinc-300">
                  <label htmlFor="roi-rate">Loaded team &amp; SME hourly rate</label>
                  <span className="font-mono text-white">${hourlyRate}/hr</span>
                </div>
                <input
                  id="roi-rate"
                  type="range"
                  min={50}
                  max={300}
                  step={5}
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(Number(e.target.value))}
                  className="w-full accent-[#f08a4b]"
                />
              </div>
            </div>
          </div>

          {/* Right: Results Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#f08a4b]/35 bg-[#0d0d13] p-7 lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-zinc-300">
                <Calculator className="h-3.5 w-3.5 text-[#f08a4b]" />
                Estimated Impact (75% draft acceleration)
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-xs text-zinc-400">Hours saved per quarter</p>
                  <p className="mt-1 text-4xl font-bold tracking-tight text-white">
                    {hoursSavedPerQuarter.toLocaleString()} hrs
                  </p>
                </div>

                <div className="border-t border-white/[0.08] pt-5">
                  <p className="text-xs text-zinc-400">Annual SME &amp; bid labor reclaimed</p>
                  <p className="mt-1 text-4xl font-bold tracking-tight text-[#fbbf82]">
                    ${annualSavings.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenAuth("signup")}
              className="mt-8 w-full cursor-pointer rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#050507] transition-colors hover:bg-zinc-200"
            >
              Start Free Pilot
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
