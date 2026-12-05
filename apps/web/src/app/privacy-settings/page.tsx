"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  ShieldCheck,
  Trash2,
  UserCheck,
  MessageSquareWarning,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { apiFetch, getAuthToken } from "@/lib/api/client";
import { signOutUser } from "@/lib/firebase/authService";

interface ComplianceStatus {
  user: {
    id: string;
    email: string;
    name: string | null;
    role: string;
    consentAcceptedAt: string | null;
    consentVersion: string | null;
  };
  policy: {
    currentConsentVersion: string;
    dataRetentionDays: number;
    dpoEmail: string;
    grievanceOfficer: string;
    frameworks: string[];
  };
  recentAuditEvents: Array<{
    id: number;
    action: string;
    detail: Record<string, unknown> | null;
    createdAt: string | null;
  }>;
  recentAuditErrors: Array<{
    id: number;
    method: string;
    path: string;
    statusCode: number;
    errorCode: string | null;
    message: string;
    createdAt: string | null;
  }>;
}

export default function PrivacySettingsPage() {
  const [status, setStatus] = useState<ComplianceStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [nameInput, setNameInput] = useState("");
  const [grievanceCategory, setGrievanceCategory] = useState("privacy_inquiry");
  const [grievanceSubject, setGrievanceSubject] = useState("");
  const [grievanceDesc, setGrievanceDesc] = useState("");
  const [confirmEmail, setConfirmEmail] = useState("");
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const loadStatus = async () => {
    setLoading(true);
    try {
      const data = await apiFetch<ComplianceStatus>("/api/compliance/status");
      setStatus(data);
      setNameInput(data.user.name || "");
    } catch (err: any) {
      setFeedback({ type: "err", text: err?.message || "Failed to load compliance status." });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStatus();
  }, []);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setFeedback(null);
    try {
      await apiFetch("/api/compliance/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: nameInput }),
      });
      setFeedback({ type: "ok", text: "Profile updated and logged to audit trail." });
      await loadStatus();
    } catch (err: any) {
      setFeedback({ type: "err", text: err?.message || "Failed to update profile." });
    } finally {
      setBusy(false);
    }
  };

  const handleExport = async () => {
    setBusy(true);
    setFeedback(null);
    try {
      const token = await getAuthToken();
      const res = await fetch("/api/compliance/export", {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok) throw new Error(`Export failed (${res.status})`);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `rfpcopilot-data-export.json`;
      a.click();
      URL.revokeObjectURL(url);
      setFeedback({ type: "ok", text: "Data export downloaded and logged." });
      await loadStatus();
    } catch (err: any) {
      setFeedback({ type: "err", text: err?.message || "Failed to export data." });
    } finally {
      setBusy(false);
    }
  };

  const handleGrievance = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setFeedback(null);
    try {
      await apiFetch("/api/compliance/grievance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: grievanceCategory,
          subject: grievanceSubject,
          description: grievanceDesc,
        }),
      });
      setGrievanceSubject("");
      setGrievanceDesc("");
      setFeedback({
        type: "ok",
        text: "Grievance / privacy request submitted. Our Data Protection Officer will respond.",
      });
      await loadStatus();
    } catch (err: any) {
      setFeedback({ type: "err", text: err?.message || "Failed to submit request." });
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setFeedback(null);
    try {
      await apiFetch("/api/compliance/account", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ confirm_email: confirmEmail, delete_workspace: true }),
      });
      await signOutUser();
    } catch (err: any) {
      setFeedback({ type: "err", text: err?.message || "Failed to delete account." });
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:px-6">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex items-center justify-between">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Projects
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 border border-emerald-200">
            <ShieldCheck className="h-3.5 w-3.5" />
            SOC 2 Controls · GDPR · India DPDP 2023
          </span>
        </div>

        <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-bold tracking-tight">Privacy &amp; Data Controls</h1>
          <p className="mt-1 text-sm text-slate-500">
            Exercise your Data Subject (GDPR) and Data Principal (DPDP) rights:
            access, portability, correction, grievance redressal, and erasure.
          </p>
        </header>

        {feedback && (
          <div
            className={`flex items-center gap-2 rounded-xl border p-3.5 text-xs font-medium ${
              feedback.type === "ok"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-rose-200 bg-rose-50 text-rose-800"
            }`}
          >
            {feedback.type === "ok" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        {loading || !status ? (
          <div className="flex items-center justify-center py-16 text-slate-500">
            <Loader2 className="h-5 w-5 animate-spin mr-2" />
            Loading compliance status...
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {/* 1. Profile Correction & Export */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <UserCheck className="h-4 w-4 text-blue-600" />
                Right to Correction &amp; Portability
              </div>

              <form onSubmit={handleUpdateProfile} className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={busy}
                  className="cursor-pointer rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
                >
                  Save Profile
                </button>
              </form>

              <div className="border-t border-slate-100 pt-4">
                <p className="text-xs text-slate-500 mb-3">
                  Download a portable JSON archive of your profile, projects,
                  answers, knowledge metadata, and audit trail.
                </p>
                <button
                  type="button"
                  onClick={handleExport}
                  disabled={busy}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 disabled:opacity-50"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export My Data (JSON)
                </button>
              </div>

              <div className="border-t border-slate-100 pt-4 text-xs text-slate-500 space-y-1">
                <p>
                  <strong className="text-slate-700">Consent Version:</strong>{" "}
                  {status.user.consentVersion || status.policy.currentConsentVersion}
                </p>
                <p>
                  <strong className="text-slate-700">Retention Window:</strong>{" "}
                  {status.policy.dataRetentionDays} days
                </p>
                <p>
                  <strong className="text-slate-700">Grievance Officer:</strong>{" "}
                  {status.policy.dpoEmail}
                </p>
              </div>
            </section>

            {/* 2. Grievance Redressal */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <MessageSquareWarning className="h-4 w-4 text-amber-600" />
                Grievance Redressal (DPDP Sec. 13)
              </div>

              <form onSubmit={handleGrievance} className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Category
                  </label>
                  <select
                    value={grievanceCategory}
                    onChange={(e) => setGrievanceCategory(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
                  >
                    <option value="privacy_inquiry">Privacy Inquiry</option>
                    <option value="data_correction">Data Correction Request</option>
                    <option value="consent_withdrawal">Consent Withdrawal</option>
                    <option value="erasure_request">Data Erasure Request</option>
                    <option value="security_report">Security Report</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    minLength={3}
                    value={grievanceSubject}
                    onChange={(e) => setGrievanceSubject(e.target.value)}
                    placeholder="Summary of your request"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Details
                  </label>
                  <textarea
                    rows={3}
                    required
                    minLength={10}
                    value={grievanceDesc}
                    onChange={(e) => setGrievanceDesc(e.target.value)}
                    placeholder="Describe your privacy or compliance request..."
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={busy}
                  className="cursor-pointer rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500 disabled:opacity-50"
                >
                  Submit Request
                </button>
              </form>
            </section>

            {/* 3. Audit Logs Table */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:col-span-2">
              <h2 className="text-sm font-semibold mb-3">
                Audit Logs Table
              </h2>
              {status.recentAuditEvents.length === 0 ? (
                <p className="text-xs text-slate-500">No audit logs recorded yet.</p>
              ) : (
                <div className="max-h-64 overflow-x-auto overflow-y-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                      <tr>
                        <th className="px-3 py-2.5 font-semibold">Action</th>
                        <th className="px-3 py-2.5 font-semibold">Details</th>
                        <th className="px-3 py-2.5 font-semibold">Timestamp</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {status.recentAuditEvents.map((ev) => (
                        <tr key={ev.id} className="hover:bg-slate-50/70">
                          <td className="px-3 py-2 font-mono font-semibold text-slate-800 whitespace-nowrap">
                            {ev.action}
                          </td>
                          <td className="px-3 py-2 font-mono text-[11px] text-slate-500">
                            {ev.detail ? JSON.stringify(ev.detail) : "—"}
                          </td>
                          <td className="px-3 py-2 text-slate-400 whitespace-nowrap">
                            {ev.createdAt ? new Date(ev.createdAt).toLocaleString() : ""}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            {/* 4. Audit Errors Table */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:col-span-2">
              <h2 className="text-sm font-semibold mb-3">
                Audit Errors Table
              </h2>
              {!status.recentAuditErrors || status.recentAuditErrors.length === 0 ? (
                <p className="text-xs text-slate-500">No audit errors recorded for this workspace.</p>
              ) : (
                <div className="max-h-64 overflow-x-auto overflow-y-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                      <tr>
                        <th className="px-3 py-2.5 font-semibold">Endpoint</th>
                        <th className="px-3 py-2.5 font-semibold">Status</th>
                        <th className="px-3 py-2.5 font-semibold">Code</th>
                        <th className="px-3 py-2.5 font-semibold">Message</th>
                        <th className="px-3 py-2.5 font-semibold">Timestamp</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {status.recentAuditErrors.map((err) => (
                        <tr key={err.id} className="hover:bg-rose-50/40">
                          <td className="px-3 py-2 font-mono text-slate-800 whitespace-nowrap">
                            {err.method} {err.path}
                          </td>
                          <td className="px-3 py-2 font-mono font-semibold text-rose-700">
                            {err.statusCode}
                          </td>
                          <td className="px-3 py-2 font-mono text-slate-600 whitespace-nowrap">
                            {err.errorCode || "ERROR"}
                          </td>
                          <td className="px-3 py-2 text-slate-600 max-w-xs truncate">
                            {err.message}
                          </td>
                          <td className="px-3 py-2 text-slate-400 whitespace-nowrap">
                            {err.createdAt ? new Date(err.createdAt).toLocaleString() : ""}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            {/* 4. Right to Erasure */}
            <section className="rounded-2xl border border-rose-200 bg-rose-50/60 p-6 md:col-span-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-rose-800">
                <Trash2 className="h-4 w-4" />
                Right to Erasure — Delete Account &amp; Workspace
              </div>
              <p className="mt-1 text-xs text-rose-700">
                Permanently erases your user account, uploaded RFP workbooks,
                knowledge documents, vector chunks, and answers. This cannot be undone.
              </p>
              <form
                onSubmit={handleDeleteAccount}
                className="mt-4 flex flex-wrap items-center gap-3"
              >
                <input
                  type="email"
                  required
                  value={confirmEmail}
                  onChange={(e) => setConfirmEmail(e.target.value)}
                  placeholder={`Type ${status.user.email} to confirm`}
                  className="min-w-[260px] flex-1 rounded-xl border border-rose-300 bg-white px-3 py-2 text-sm"
                />
                <button
                  type="submit"
                  disabled={busy}
                  className="cursor-pointer rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-50"
                >
                  Permanently Delete My Data
                </button>
              </form>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
