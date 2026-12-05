"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SculpturalWaveBackdrop } from "@/components/SculpturalWaveBackdrop";
import { AuthCardContent } from "@/components/AuthCardContent";
import { type AuthSession, getStoredSession } from "@/lib/auth";

interface StandaloneAuthPageProps {
  initialMode: "login" | "signup";
}

export function StandaloneAuthPage({ initialMode }: StandaloneAuthPageProps) {
  const [session, setSession] = useState<AuthSession | null>(null);

  useEffect(() => {
    setSession(getStoredSession());
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-[#050507] px-4 py-12 text-white">
      <SculpturalWaveBackdrop />

      <div className="relative z-10 w-full max-w-md">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to rfpBRAIN AI</span>
        </Link>

        <div className="rounded-3xl border border-slate-700/60 bg-[#0d111d]/95 p-8 shadow-2xl backdrop-blur-xl">
          <AuthCardContent
            initialMode={initialMode}
            session={session}
            onSuccess={(next) => setSession(next)}
            onSignOut={() => setSession(null)}
          />
        </div>
      </div>
    </div>
  );
}
