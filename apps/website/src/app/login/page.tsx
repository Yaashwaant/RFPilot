import React from "react";
import type { Metadata } from "next";
import { StandaloneAuthPage } from "@/components/StandaloneAuthPage";

export const metadata: Metadata = {
  title: "Sign In",
  robots: { index: false, follow: true },
};

export default function LoginPage() {
  return <StandaloneAuthPage initialMode="login" />;
}
