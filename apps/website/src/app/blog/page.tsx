import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog — RFP Automation, Security Questionnaires & Compliance",
  description:
    "Guides from rfpBRAIN AI on automating Excel security questionnaires, avoiding AI hallucinations with gap flags, and securing proposal data under GDPR, DPDP, and SOC 2 controls.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  return (
    <div className="min-h-screen bg-[#050507] px-4 py-14 text-zinc-200 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to rfpBRAIN AI
        </Link>

        <header className="mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-[#f08a4b]">
            rfpBRAIN AI Journal
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Guides for bid, pre-sales &amp; security teams.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Practical playbooks on in-situ Excel drafting, source-cited AI
            workflows, and compliance across SOC 2, GDPR, and India&apos;s DPDP Act.
          </p>
        </header>

        <div className="grid gap-5">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="group rounded-2xl border border-white/[0.09] bg-[#0a0a0e] p-6 transition-colors hover:border-[#f08a4b]/50 sm:p-8"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400">
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[#f08a4b]">
                  {post.category}
                </span>
                <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readingTime}
                </span>
              </div>

              <h2 className="mt-4 text-xl font-bold tracking-tight text-white group-hover:text-amber-100 sm:text-2xl">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {post.description}
              </p>

              <Link
                href={`/blog/${post.slug}`}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#f08a4b]"
              >
                <span>Read article</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
