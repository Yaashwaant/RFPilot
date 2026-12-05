"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

const NOTICE_KEY = "rfpBRAIN AI_privacy_notice_ack";

export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(NOTICE_KEY)) {
        setVisible(true);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Privacy and essential storage notice"
      className="fixed right-4 bottom-4 left-4 z-40 mx-auto max-w-2xl rounded-2xl border border-white/15 bg-[#0a0a0e]/95 p-4 shadow-2xl backdrop-blur-xl sm:flex sm:items-center sm:justify-between sm:gap-4"
    >
      <div className="flex items-start gap-3 text-xs text-zinc-300">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
        <p>
          rfpBRAIN AIuses only strictly necessary session storage for sign-in—no
          ad trackers. See our{" "}
          <Link href="/privacy" className="text-white underline">
            Privacy Notice
          </Link>{" "}
          (GDPR &amp; DPDP).
        </p>
      </div>
      <button
        type="button"
        onClick={() => {
          localStorage.setItem(NOTICE_KEY, "1");
          setVisible(false);
        }}
        className="mt-3 shrink-0 cursor-pointer rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#050507] hover:bg-zinc-200 sm:mt-0"
      >
        Got it
      </button>
    </div>
  );
}
