import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for using rfpBRAIN AI workspaces, RFP drafting, and knowledge base indexing.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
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
          Terms of Service
        </h1>
        <p className="mt-2 font-mono text-xs text-zinc-500">
          Effective December 2026
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-zinc-400">
          <p>
            By creating an rfpBRAIN AIworkspace, you retain full ownership of all
            uploaded solicitations, knowledge documents, and generated proposal
            drafts. rfpBRAIN AIprocesses your content solely to provide the service
            to your workspace.
          </p>
          <p>
            Generated drafts are assistive first-pass responses backed by your
            uploaded citations and gap flags (`NO_SOURCE`). Your team remains
            responsible for final compliance review before submitting any bid.
          </p>
          <p>
            For questions, data protection requests, or grievances, contact{" "}
            <a href="mailto:privacy@webbrixs.in" className="text-white underline">
              privacy@webbrixs.in
            </a>.
          </p>
        </div>
      </div>
    </div>
  );
}
