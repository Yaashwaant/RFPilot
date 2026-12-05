import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, KeyRound, Database, Activity } from "lucide-react";

export const metadata: Metadata = {
  title: "Security & SOC 2-Aligned Controls",
  description:
    "Encryption, multi-tenant workspace isolation, role-based access control, and immutable audit logging in rfpBRAIN AI.",
  alternates: { canonical: "/security" },
};

export default function SecurityPage() {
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
          Security &amp; SOC 2-Aligned Controls
        </h1>
        <p className="mt-2 text-sm text-zinc-400">
          Technical safeguards engineered around SOC 2 Trust Services Criteria
          (Security, Confidentiality, Availability), EU GDPR, and India DPDP Act 2023.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#0a0a0e] p-6">
            <ShieldCheck className="h-5 w-5 text-emerald-400" />
            <h2 className="mt-3 text-base font-semibold text-white">
              Encryption &amp; Transport Security
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400">
              All traffic is encrypted in transit via TLS 1.3 with HSTS, strict
              CORS origin allowlists, and HTTP security headers (X-Frame-Options,
              X-Content-Type-Options, Referrer-Policy, Permissions-Policy).
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0a0a0e] p-6">
            <KeyRound className="h-5 w-5 text-[#60a5fa]" />
            <h2 className="mt-3 text-base font-semibold text-white">
              Authentication &amp; Access Control
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400">
              Firebase Auth (Google OAuth &amp; Email) paired with signed JWT
              session tokens, Argon2 password hashing for local credentials, and
              role-based workspace authorization (`owner`, `member`, `viewer`).
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0a0a0e] p-6">
            <Database className="h-5 w-5 text-[#f08a4b]" />
            <h2 className="mt-3 text-base font-semibold text-white">
              Multi-Tenant Partitioning
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400">
              Every database query, vector/keyword chunk, and object storage key
              is scoped by `workspace_id`. Deleting a workspace cascades across
              database rows and purges stored files.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0a0a0e] p-6">
            <Activity className="h-5 w-5 text-[#fb7185]" />
            <h2 className="mt-3 text-base font-semibold text-white">
              Immutable Audit Logging
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400">
              Authentication, consent grants/withdrawals, data exports, profile
              updates, and grievance submissions are recorded in `audit_event`
              for workspace accountability.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
