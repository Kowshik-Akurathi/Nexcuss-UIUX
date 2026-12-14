"use client";

import Reveal from "@/components/Reveal";

interface FinalCTAProps {
  onNavigateAuth: () => void;
  onNavigateApp: () => void;
}

export default function FinalCTA({ onNavigateAuth, onNavigateApp }: FinalCTAProps) {
  const handleExplorePlatform = () => {
    const el = document.getElementById("procedure");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-28 px-4 sm:px-6 lg:px-8 bg-base border-t border-line/60 relative overflow-hidden">
      {/* Soft ambient lighting */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[380px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(closest-side, hsl(262 70% 62% / 0.12), hsl(210 60% 55% / 0.05), transparent 75%)"
        }}
      />

      <Reveal className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center space-y-8">
        <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-elevated border border-line shadow-neu">
          <img
            src="/nexuss-logo.png"
            alt="NEXUSS Logo"
            className="w-8 h-8 object-contain"
          />
        </div>

        {/* Headline */}
        <h2 className="text-4xl sm:text-6xl font-extrabold text-foreground tracking-tight leading-tight">
          Build on the <br />
          <span className="nex-text-gradient">Intelligence Layer.</span>
        </h2>

        {/* Supporting Text */}
        <p className="max-w-xl text-muted-foreground text-base sm:text-lg leading-relaxed">
          Connect your AI infrastructure. Build intelligent applications. Create what comes next.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto pt-2">
          <button
            onClick={onNavigateApp}
            className="nex-btn-primary group w-full sm:w-auto"
          >
            Get Started
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </button>
          <button
            onClick={handleExplorePlatform}
            className="nex-btn-secondary w-full sm:w-auto"
          >
            Explore the Platform →
          </button>
        </div>
      </Reveal>
    </section>
  );
}

