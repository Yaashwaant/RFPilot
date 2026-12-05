"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import type { AuthSession } from "@/lib/auth";

interface NavbarProps {
  session: AuthSession | null;
  onOpenAuth: (mode: "login" | "signup") => void;
  onLaunchProduct: () => void;
}

const NAV_LINKS = [
  { label: "Product", href: "#product" },
  { label: "How it works", href: "#workflow" },
  { label: "Differentiator", href: "#differentiator" },
  { label: "Knowledge Base", href: "#knowledge-base" },
  { label: "ROI", href: "#roi" },
  { label: "Pricing", href: "#pricing" },
  { label: "Blog", href: "/blog" },
];

export function Navbar({ session, onOpenAuth, onLaunchProduct }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/[0.06] bg-[#050507]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Left: Brand + Nav Links */}
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="inline-flex items-center gap-3 text-xl font-extrabold tracking-tight text-white transition-opacity hover:opacity-85"
          >
            <img
              src="/logo-white.png"
              alt="rfpBRAIN AI logo"
              width={44}
              height={38}
              className="h-10 w-auto object-contain"
            />
            <span>rfpBRAIN AI</span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-zinc-400 transition-colors duration-200 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Right: Auth CTAs */}
        <div className="hidden items-center gap-3 md:flex">
          {session ? (
            <button
              type="button"
              onClick={onLaunchProduct}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#050507] transition-all duration-200 hover:bg-zinc-200"
            >
              <span>Open Workspace ({session.name.split(" ")[0]})</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onOpenAuth("login")}
                className="cursor-pointer rounded-full px-4 py-2 text-sm font-medium text-zinc-300 transition-colors duration-200 hover:text-white"
              >
                Sign in
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth("signup")}
                className="cursor-pointer rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#050507] shadow-[0_0_24px_rgba(255,255,255,0.16)] transition-all duration-200 hover:bg-zinc-200"
              >
                Start Free Pilot
              </button>
            </>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/10 text-zinc-300 md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#08080b] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-white/10 pt-3">
              {session ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onLaunchProduct();
                  }}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-[#050507]"
                >
                  Open Workspace
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenAuth("login");
                    }}
                    className="cursor-pointer rounded-full border border-white/15 px-4 py-2.5 text-sm font-medium text-white"
                  >
                    Log in
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenAuth("signup");
                    }}
                    className="cursor-pointer rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-[#050507]"
                  >
                    Sign up free
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
