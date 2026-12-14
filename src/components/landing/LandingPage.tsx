"use client";

import LandingNavbar from "./LandingNavbar";
import HeroSection from "./HeroSection";
import TechnologySection from "./TechnologySection";
import FeaturesGrid from "./FeaturesGrid";
import DeveloperSection from "./DeveloperSection";
import ProductShowcase from "./ProductShowcase";
import ApiInfrastructureSection from "./ApiInfrastructureSection";
import SecuritySection from "./SecuritySection";
import ProcedureSection from "./ProcedureSection";
import FinalCTA from "./FinalCTA";
import LandingFooter from "./LandingFooter";
import LandingTechBackground from "./LandingTechBackground";

interface LandingPageProps {
  onNavigateAuth: () => void;
  onNavigateApp: () => void;
}

export default function LandingPage({ onNavigateAuth, onNavigateApp }: LandingPageProps) {
  return (
    <div className="landing-page min-h-screen bg-base text-foreground selection:bg-[hsl(262_70%_62%/0.4)] selection:text-white font-sans antialiased overflow-x-hidden">
      <LandingTechBackground />
      <LandingNavbar onNavigateAuth={onNavigateAuth} onNavigateApp={onNavigateApp} />
      <main>
        <HeroSection onNavigateAuth={onNavigateAuth} onNavigateApp={onNavigateApp} />
        <TechnologySection />
        <FeaturesGrid />
        <DeveloperSection />
        <ProductShowcase />
        <ApiInfrastructureSection />
        <SecuritySection />
        <ProcedureSection />
        <FinalCTA onNavigateAuth={onNavigateAuth} onNavigateApp={onNavigateApp} />
      </main>
      <LandingFooter onNavigateAuth={onNavigateAuth} onNavigateApp={onNavigateApp} />
    </div>
  );
}


