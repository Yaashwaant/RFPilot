import React from "react";
import type { Metadata } from "next";
import { StandaloneAuthPage } from "@/components/StandaloneAuthPage";

export const metadata: Metadata = {
  title: "Start Free Pilot",
  robots: { index: false, follow: true },
};

export default function SignupPage() {
  return <StandaloneAuthPage initialMode="signup" />;
}
