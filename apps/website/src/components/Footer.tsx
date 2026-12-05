import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#050507]/95 px-4 py-14 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <Link href="/" className="inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-white">
            <img
              src="/logo.png"
              alt="rfpBRAIN AI logo"
              width={28}
              height={28}
              className="h-7 w-7 rounded-lg bg-white p-0.5 object-contain"
            />
            <span>rfpBRAIN AI</span>
          </Link>
          <p className="mt-2 max-w-sm text-xs leading-relaxed text-zinc-400">
            The AI proposal assistant built for proposal, security, and
            state &amp; local government responders. Grounded in your record —
            never fabricated.
          </p>
          <p className="mt-4 text-xs text-zinc-600">
            © {new Date().getFullYear()} rfpBRAIN AI. All rights reserved.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-6 text-xs md:col-span-7">
          <div>
            <p className="font-semibold text-white">Product</p>
            <ul className="mt-3 space-y-2 text-zinc-400">
              <li><a href="#workflow" className="hover:text-white">How it works</a></li>
              <li><a href="#differentiator" className="hover:text-white">Honesty guardrail</a></li>
              <li><a href="#knowledge-base" className="hover:text-white">Knowledge base</a></li>
              <li><a href="#pricing" className="hover:text-white">Pricing &amp; Pilot</a></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-white">Resources</p>
            <ul className="mt-3 space-y-2 text-zinc-400">
              <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
              <li><a href="#roi" className="hover:text-white">ROI calculator</a></li>
              <li><a href="#features" className="hover:text-white">Capabilities</a></li>
              <li><a href="#faq" className="hover:text-white">FAQ</a></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-white">Compliance &amp; Account</p>
            <ul className="mt-3 space-y-2 text-zinc-400">
              <li><Link href="/security" className="hover:text-white">Security &amp; SOC 2 Controls</Link></li>
              <li><Link href="/privacy" className="hover:text-white">Privacy Notice (GDPR &amp; DPDP)</Link></li>
              <li><Link href="/terms" className="hover:text-white">Terms of Service</Link></li>
              <li><Link href="/login" className="hover:text-white">Sign in</Link></li>
              <li><Link href="/signup" className="hover:text-white">Create account</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
