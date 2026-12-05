"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import type { AuthSession } from "@/lib/auth";
import { AuthCardContent } from "@/components/AuthCardContent";

interface AuthModalProps {
  open: boolean;
  initialMode: "login" | "signup";
  session: AuthSession | null;
  onClose: () => void;
  onSuccess: (session: AuthSession) => void;
  onSignOut: () => void;
}

export function AuthModal({
  open,
  initialMode,
  session,
  onClose,
  onSuccess,
  onSignOut,
}: AuthModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={
            initialMode === "login" ? "Sign in to rfpBRAIN AI" : "Create rfpBRAIN AI account"
          }
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-slate-700/60 bg-[#0d111d]/95 p-8 shadow-2xl backdrop-blur-xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close authentication modal"
              className="absolute top-5 right-5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <AuthCardContent
              initialMode={initialMode}
              session={session}
              onSuccess={onSuccess}
              onSignOut={onSignOut}
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
