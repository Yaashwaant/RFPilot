import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Shield, Lock, FileCheck2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Notice (GDPR & India DPDP Act 2023)",
  description:
    "How rfpBRAIN AI collects, isolates, and protects workspace data under EU GDPR and India DPDP Act 2023.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#050507] px-4 py-14 text-zinc-200 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to rfpBRAIN AI
        </Link>

        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Privacy Notice (GDPR &amp; India DPDP Act 2023)
        </h1>
        <p className="mt-2 font-mono text-xs text-zinc-500">
          Policy Version: 2026-12-v1 · Effective December 2026
        </p>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-zinc-300">
          <section className="rounded-2xl border border-white/10 bg-[#0a0a0e] p-6">
            <h2 className="flex items-center gap-2 text-base font-semibold text-white">
              <Shield className="h-4 w-4 text-[#f08a4b]" />
              1. Data Fiduciary &amp; Purpose Limitation
            </h2>
            <p className="mt-3 text-zinc-400">
              rfpBRAIN AIcollects only the personal data necessary to provide your
              authenticated workspace: your name, work email address, workspace
              membership, and the RFP/knowledge documents you explicitly upload.
              Your documents are chunked and indexed in an isolated per-workspace
              store solely to generate cited RFP drafts for your team. We never
              sell your data, never pool it across customers, and never use it to
              train public AI models.
            </p>
          </section>

          <section className="rounded-2xl border border-white/10 bg-[#0a0a0e] p-6">
            <h2 className="flex items-center gap-2 text-base font-semibold text-white">
              <FileCheck2 className="h-4 w-4 text-[#60a5fa]" />
              2. Your Rights (GDPR Art. 15–21 &amp; DPDP Sec. 11–13)
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-zinc-400">
              <li>
                <strong className="text-zinc-200">Right of Access &amp; Portability:</strong>{" "}
                Export a complete JSON archive of your profile, projects, answers,
                knowledge document metadata, and audit trail anytime via Privacy &amp;
                Data Controls in your workspace (<code className="text-xs">/api/compliance/export</code>).
              </li>
              <li>
                <strong className="text-zinc-200">Right to Correction:</strong>{" "}
                Update your profile details directly in your workspace (<code className="text-xs">PATCH /api/compliance/profile</code>).
              </li>
              <li>
                <strong className="text-zinc-200">Right to Erasure &amp; Consent Withdrawal:</strong>{" "}
                Withdraw consent or permanently delete your account and all
                workspace files, chunks, and records (<code className="text-xs">DELETE /api/compliance/account</code>).
              </li>
              <li>
                <strong className="text-zinc-200">Right to Grievance Redressal (DPDP Sec. 13):</strong>{" "}
                Submit a privacy inquiry or grievance directly in-app or by emailing{" "}
                <a href="mailto:privacy@webbrixs.in" className="text-white underline">
                  privacy@webbrixs.in
                </a>.
              </li>
            </ul>
          </section>

          <section className="rounded-2xl border border-white/10 bg-[#0a0a0e] p-6">
            <h2 className="flex items-center gap-2 text-base font-semibold text-white">
              <Lock className="h-4 w-4 text-emerald-400" />
              3. Retention &amp; Essential Storage
            </h2>
            <p className="mt-3 text-zinc-400">
              Active workspace records are retained for up to 365 days after
              inactivity or until you trigger immediate deletion. rfpBRAIN AIuses
              only strictly necessary authentication cookies/storage (<code className="text-xs">proposal_assistant_token</code>)
              to keep you signed in and does not deploy third-party advertising trackers.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
