"use client";

import React from "react";
import { Check } from "lucide-react";

interface PricingSectionProps {
  onOpenAuth: (mode: "login" | "signup") => void;
}

const TIERS = [
  {
    name: "Free Pilot",
    price: "$0",
    period: "1 live or recent solicitation",
    description:
      "Test on one live RFP, RFI, or Excel questionnaire — nothing submitted without your review.",
    cta: "Start Free Pilot",
    highlighted: false,
    features: [
      "Every requirement & pass/fail gate extracted",
      "Cited first-draft responses or flagged gaps",
      "Excel formula & merge preservation on export",
      "Mutual NDA · Isolated workspace index",
    ],
  },
  {
    name: "Pro Team",
    price: "$79",
    period: "per seat / month",
    description: "For pre-sales engineers and bid managers shipping weekly proposals.",
    cta: "Start Free Pilot",
    highlighted: true,
    features: [
      "Unlimited RFP workbooks & exports",
      "Unlimited workspace knowledge base",
      "Multi-user workspace memory",
      "Priority streaming draft workers",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "annual contract",
    description: "Dedicated single-tenant deployment with SSO and custom connectors.",
    cta: "Start Free Pilot",
    highlighted: false,
    features: [
      "SAML 2.0 SSO & RBAC controls",
      "Dedicated VPC / Docker deployment",
      "Custom Confluence & Drive sync",
      "SLA & dedicated solutions engineer",
    ],
  },
];

export function PricingSection({ onOpenAuth }: PricingSectionProps) {
  return (
    <section id="pricing" className="relative z-10 px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-[#f08a4b]">
            Simple Pricing
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Start with a free pilot. Scale when your bid volume grows.
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Built for proposal and security teams handling 50–400+ requirements per solicitation.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`flex flex-col justify-between rounded-2xl border p-7 ${
                tier.highlighted
                  ? "border-[#f08a4b]/60 bg-[#0d0d13] shadow-[0_24px_80px_rgba(240,138,75,0.14)]"
                  : "border-white/[0.08] bg-[#09090d]/90"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white">{tier.name}</h3>
                  {tier.highlighted && (
                    <span className="rounded-full bg-[#f08a4b]/15 px-3 py-1 text-[11px] font-semibold text-[#fbbf82]">
                      Most Popular
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-4xl font-bold tracking-tight text-white">
                    {tier.price}
                  </span>
                  <span className="text-xs text-zinc-400">{tier.period}</span>
                </div>

                <p className="mt-3 text-sm text-zinc-400">{tier.description}</p>

                <ul className="mt-6 space-y-3 border-t border-white/[0.08] pt-6">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-zinc-300"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#f08a4b]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onOpenAuth("signup")}
                className={`mt-8 w-full cursor-pointer rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200 ${
                  tier.highlighted
                    ? "bg-white text-[#050507] hover:bg-zinc-200"
                    : "border border-white/15 bg-white/[0.04] text-white hover:bg-white/[0.09]"
                }`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
