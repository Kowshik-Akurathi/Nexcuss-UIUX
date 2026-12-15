"use client";

import HeroVisual from "./HeroVisual";

interface HeroSectionProps {
  onNavigateAuth: () => void;
  onNavigateApp: () => void;
}

const heroStats = [
  { label: "Latency", value: "< 25ms", suffix: "p50" },
  { label: "Orchestration", value: "Multi-Model", suffix: "Routing" },
  { label: "Security", value: "Isolated", suffix: "Context" },
  { label: "Uptime", value: "99.99%", suffix: "SLA" }
];

export default function HeroSection({ onNavigateAuth, onNavigateApp }: HeroSectionProps) {
  const handleScrollToProcedure = () => {
    const el = document.getElementById("procedure");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-base pt-28 pb-16 px-4 sm:px-6 lg:px-8"
    >
      {/* Ambient accent light */}
      <div
        className="pointer-events-none absolute -top-40 left-1/4 h-[560px] w-[560px] rounded-full bg-[hsl(262_70%_62%/0.10)] blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
        {/* ── Copy column ─────────────────────────────── */}
        <div className="flex max-w-2xl flex-col items-start text-left">
          <span className="nex-eyebrow nex-enter" style={{ animationDelay: "60ms" }}>
            <span className="h-1.5 w-1.5 rounded-full bg-[#34d399] nex-breath" />
            The Intelligence Layer for Modern Work
          </span>

          <h1
            className="nex-enter mt-6 text-4xl font-extrabold leading-[1.04] tracking-tight text-foreground sm:text-6xl lg:text-[4.4rem]"
            style={{ animationDelay: "140ms" }}
          >
            One assistant.
            <br />
            <span className="nex-text-gradient">Your entire digital world.</span>
          </h1>

          <p
            className="nex-enter mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={{ animationDelay: "220ms" }}
          >
            Orchestrate multi-model AI conversations, manage context seamlessly,
            and power intelligent user experiences with an enterprise-ready
            platform.
          </p>

          {/* Actions */}
          <div
            className="nex-enter mt-9 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row"
            style={{ animationDelay: "300ms" }}
          >
            <button
              type="button"
              onClick={onNavigateApp}
              className="nex-btn-primary group w-full sm:w-auto"
            >
              Get Started
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </button>
            <button
              type="button"
              onClick={handleScrollToProcedure}
              className="nex-btn-secondary group w-full sm:w-auto"
            >
              How It Works
              <span className="transition-transform group-hover:translate-y-0.5">↓</span>
            </button>
          </div>

          {/* Trust metrics */}
          <div
            className="nex-enter mt-12 grid w-full grid-cols-2 gap-3 sm:grid-cols-4"
            style={{ animationDelay: "380ms" }}
          >
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="nex-surface rounded-2xl px-4 py-3.5 transition-colors duration-300"
              >
                <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground font-mono">
                  {stat.label}
                </div>
                <div className="mt-1 text-lg font-bold text-foreground">
                  {stat.value}
                </div>
                <div className="text-[10px] font-mono text-muted-foreground/70">
                  {stat.suffix}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── 3D visual column ────────────────────────── */}
        <div className="nex-enter relative w-full lg:px-2" style={{ animationDelay: "240ms" }}>
          <HeroVisual className="w-full max-w-2xl lg:ml-auto lg:max-w-[600px]" />
        </div>
      </div>
    </section>
  );
}


