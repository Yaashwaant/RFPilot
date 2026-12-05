"use client";

import React, { useState, useEffect } from "react";
import { SculpturalWaveBackdrop } from "@/components/SculpturalWaveBackdrop";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { WorkflowPreview } from "@/components/WorkflowPreview";
import { DifferentiatorSection } from "@/components/DifferentiatorSection";
import { AudienceAndIntegrations } from "@/components/AudienceAndIntegrations";
import { FeaturesBento } from "@/components/FeaturesBento";
import { RoiCalculator } from "@/components/RoiCalculator";
import { PricingSection } from "@/components/PricingSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { AuthModal } from "@/components/AuthModal";
import { CookieNotice } from "@/components/CookieNotice";
import {
  type AuthSession,
  buildProductLaunchUrl,
  getStoredSession,
  loginWithDemoUser,
} from "@/lib/auth";

export default function LandingPage() {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("signup");

  useEffect(() => {
    setSession(getStoredSession());
  }, []);

  const openAuth = (mode: "login" | "signup") => {
    setAuthMode(mode);
    setAuthOpen(true);
  };

  const handleLaunchProduct = () => {
    window.open(buildProductLaunchUrl(session), "_blank", "noopener,noreferrer");
  };

  const handleQuickDemo = async () => {
    try {
      const demoSession = await loginWithDemoUser();
      setSession(demoSession);
      setAuthOpen(true);
    } catch {
      openAuth("signup");
    }
  };

  return (
    <div className="relative min-h-screen bg-[#050507] text-white">
      <SculpturalWaveBackdrop />

      <Navbar
        session={session}
        onOpenAuth={openAuth}
        onLaunchProduct={handleLaunchProduct}
      />

      <main>
        <HeroSection onOpenAuth={openAuth} onQuickDemo={handleQuickDemo} />
        <WorkflowPreview />
        <DifferentiatorSection />
        <AudienceAndIntegrations />
        <FeaturesBento />
        <RoiCalculator onOpenAuth={openAuth} />
        <PricingSection onOpenAuth={openAuth} />
        <FaqSection onOpenAuth={openAuth} />
      </main>

      <Footer />

      <CookieNotice />

      <AuthModal
        open={authOpen}
        initialMode={authMode}
        session={session}
        onClose={() => setAuthOpen(false)}
        onSuccess={(next) => setSession(next)}
        onSignOut={() => setSession(null)}
      />
    </div>
  );
}
