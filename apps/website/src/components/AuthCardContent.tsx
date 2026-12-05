"use client";

import React, { useState, useEffect } from "react";
import {
  FileSpreadsheet,
  Lock,
  Mail,
  User,
  ArrowRight,
  Eye,
  EyeOff,
  AlertCircle,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import {
  type AuthSession,
  buildProductLaunchUrl,
  signInWithGoogle,
  signInWithEmail,
  signUpWithEmail,
  signOutUser,
} from "@/lib/auth";

interface AuthCardContentProps {
  initialMode: "login" | "signup";
  session: AuthSession | null;
  onSuccess: (session: AuthSession) => void;
  onSignOut: () => void;
}

export function AuthCardContent({
  initialMode,
  session,
  onSuccess,
  onSignOut,
}: AuthCardContentProps) {
  const [mode, setMode] = useState<"signin" | "signup">(
    initialMode === "signup" ? "signup" : "signin"
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setMode(initialMode === "signup" ? "signup" : "signin");
    setError(null);
  }, [initialMode]);

  const handleGoogleAuth = async () => {
    setError(null);
    setGoogleLoading(true);
    try {
      const nextSession = await signInWithGoogle();
      onSuccess(nextSession);
      window.location.href = buildProductLaunchUrl(nextSession);
    } catch (err) {
      let msg = err instanceof Error ? err.message : "Failed to sign in with Google.";
      if (msg.includes("popup-closed-by-user")) {
        msg = "Sign-in popup was closed. Please try again.";
      }
      setError(msg);
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      let nextSession: AuthSession;
      if (mode === "signup") {
        if (!consentAccepted) {
          throw new Error("Please accept the Privacy Notice and Terms to create an account.");
        }
        if (!name.trim()) throw new Error("Please enter your name.");
        if (password.length < 6) {
          throw new Error("Password must be at least 6 characters.");
        }
        nextSession = await signUpWithEmail(email, password, name);
      } else {
        nextSession = await signInWithEmail(email, password);
      }
      onSuccess(nextSession);
      window.location.href = buildProductLaunchUrl(nextSession);
    } catch (err) {
      let msg = err instanceof Error ? err.message : "Authentication failed.";
      if (
        msg.includes("auth/user-not-found") ||
        msg.includes("auth/invalid-credential")
      ) {
        msg = "Invalid email or password.";
      } else if (msg.includes("auth/email-already-in-use")) {
        msg = "An account with this email already exists. Try signing in.";
      } else if (msg.includes("auth/weak-password")) {
        msg = "Password should be at least 6 characters.";
      }
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  if (session) {
    return (
      <div className="py-4 text-center">
        <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="text-xl font-bold text-white">
          Welcome back, {session.name}
        </h2>
        <p className="mt-1 text-xs text-slate-400">{session.email}</p>

        <a
          href={buildProductLaunchUrl(session)}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-blue-500"
        >
          <span>Open rfpBRAIN AIWorkspace</span>
          <ArrowRight className="h-4 w-4" />
        </a>

        <button
          type="button"
          onClick={async () => {
            await signOutUser();
            onSignOut();
          }}
          className="mt-3 w-full cursor-pointer py-2 text-xs text-slate-400 hover:text-white"
        >
          Sign out
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Brand Header */}
      <div className="mb-6 text-center">
        <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white p-1.5 shadow-xl shadow-blue-500/20">
          <img
            src="/logo.png"
            alt="rfpBRAIN AI logo"
            width={40}
            height={40}
            className="h-full w-full object-contain"
          />
        </div>
        <h2 className="text-xl font-bold tracking-tight text-white">rfpBRAIN AI</h2>
        <p className="mt-1 text-xs text-slate-400">
          Autonomous Proposal &amp; Security Questionnaire Assistant
        </p>
      </div>

      {/* Mode Switcher Tabs (matching old login) */}
      <div className="mb-6 flex rounded-xl border border-slate-700/50 bg-slate-800/80 p-1">
        <button
          type="button"
          onClick={() => {
            setMode("signin");
            setError(null);
          }}
          className={`flex-1 cursor-pointer rounded-lg py-2 text-xs font-semibold transition-all ${mode === "signin"
            ? "bg-blue-600 text-white shadow-sm"
            : "text-slate-400 hover:text-slate-200"
            }`}
        >
          Sign In
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("signup");
            setError(null);
          }}
          className={`flex-1 cursor-pointer rounded-lg py-2 text-xs font-semibold transition-all ${mode === "signup"
            ? "bg-blue-600 text-white shadow-sm"
            : "text-slate-400 hover:text-slate-200"
            }`}
        >
          Create Account
        </button>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-300">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
          <span>{error}</span>
        </div>
      )}

      {/* 1. Google One-Click Button */}
      <button
        type="button"
        disabled={googleLoading || loading}
        onClick={handleGoogleAuth}
        className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-md transition-all duration-150 hover:bg-slate-50 hover:shadow-lg disabled:opacity-50"
      >
        {googleLoading ? (
          <Loader2 className="h-4 w-4 animate-spin text-slate-600" />
        ) : (
          <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.15z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.24v3.15C3.26 21.43 7.34 24 12 24z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.24C.45 8.16 0 9.98 0 12s.45 3.84 1.24 5.42l4.04-3.15z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.34 0 3.26 2.57 1.24 6.58l4.04 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
            />
          </svg>
        )}
        <span>Continue with Google</span>
      </button>

      {/* Divider */}
      <div className="relative my-6 flex items-center justify-center">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-700/60" />
        </div>
        <span className="relative bg-[#0d111d] px-3 text-[11px] font-medium tracking-wider text-slate-400 uppercase">
          or with work email
        </span>
      </div>

      {/* 2. Email & Password Form */}
      <form onSubmit={handleEmailAuth} className="space-y-4">
        {mode === "signup" && (
          <div>
            <label
              htmlFor="rfpBRAIN AI-auth-name"
              className="mb-1.5 block text-xs font-medium text-slate-300"
            >
              Full Name
            </label>
            <div className="relative">
              <User className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="rfpBRAIN AI-auth-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                className="w-full rounded-xl border border-slate-700/80 bg-slate-800/90 py-2 pr-3 pl-9 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 focus:outline-none"
              />
            </div>
          </div>
        )}

        <div>
          <label
            htmlFor="rfpBRAIN AI-auth-email"
            className="mb-1.5 block text-xs font-medium text-slate-300"
          >
            Work Email
          </label>
          <div className="relative">
            <Mail className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="rfpBRAIN AI-auth-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="w-full rounded-xl border border-slate-700/80 bg-slate-800/90 py-2 pr-3 pl-9 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="rfpBRAIN AI-auth-password"
            className="mb-1.5 block text-xs font-medium text-slate-300"
          >
            Password
          </label>
          <div className="relative">
            <Lock className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="rfpBRAIN AI-auth-password"
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-slate-700/80 bg-slate-800/90 py-2 pr-10 pl-9 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-slate-200"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {mode === "signup" && (
          <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-slate-700/60 bg-slate-800/40 p-3 text-[11px] leading-relaxed text-slate-300">
            <input
              type="checkbox"
              checked={consentAccepted}
              onChange={(e) => setConsentAccepted(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-600 accent-blue-600"
            />
            <span>
              I consent to rfpBRAIN AIprocessing my account and uploaded workspace
              documents as described in the{" "}
              <a href="/privacy" target="_blank" rel="noopener noreferrer" className="text-blue-400 underline">
                Privacy Notice (GDPR &amp; DPDP)
              </a>{" "}
              and{" "}
              <a href="/terms" target="_blank" rel="noopener noreferrer" className="text-blue-400 underline">
                Terms
              </a>
              .
            </span>
          </label>
        )}

        <button
          type="submit"
          disabled={loading || googleLoading}
          className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-150 hover:bg-blue-500 active:bg-blue-700 disabled:opacity-50"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin text-white" />
          ) : (
            <>
              <span>{mode === "signup" ? "Create Account" : "Sign In"}</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400">
        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
        <span>Secured with Firebase Auth &amp; Zero-Trust JWT</span>
      </div>
    </div>
  );
}
