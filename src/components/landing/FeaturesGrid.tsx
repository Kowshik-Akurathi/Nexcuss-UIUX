"use client";

import {
  Link2,
  ServerCog,
  Layers3,
  TerminalSquare,
  MonitorUp,
  ChartColumn
} from "./icons";
import Reveal from "@/components/Reveal";

const features = [
  {
    title: "Multi-Model Orchestration",
    description:
      "Route each request across OpenAI, Gemini and local models — with automatic fallbacks that keep conversations moving.",
    icon: Link2,
    tint: "text-[#a78bfa]"
  },
  {
    title: "Local-First Models",
    description:
      "Discover and run Ollama models on your own hardware with full privacy and zero cloud dependency.",
    icon: ServerCog,
    tint: "text-[#34d399]"
  },
  {
    title: "Context Management",
    description:
      "Isolated, persistent conversation context that carries memory across sessions without leaking between threads.",
    icon: Layers3,
    tint: "text-[#38bdf8]"
  },
  {
    title: "Workspace Terminal",
    description:
      "An integrated agent workspace for local operations — connect, query and automate from inside the platform.",
    icon: TerminalSquare,
    tint: "text-[#f59e0b]"
  },
  {
    title: "Live Screen Context",
    description:
      "Attach one fresh screen frame to a query so the model sees exactly what you see — nothing more.",
    icon: MonitorUp,
    tint: "text-[#f472b6]"
  },
  {
    title: "Usage Analytics",
    description:
      "Monitor requests, tokens and model performance with a live dashboard built into your workflow.",
    icon: ChartColumn,
    tint: "text-[#818cf8]"
  }
];

export default function FeaturesGrid() {
  return (
    <section id="features" className="border-t border-line/60 bg-base px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="nex-eyebrow justify-center">Platform Capabilities</span>
          <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Everything you need to <span className="nex-text-gradient">ship intelligent work</span>
          </h2>
          <p className="mt-5 text-base text-muted-foreground sm:text-lg">
            One surface for orchestration, context, local compute and analytics —
            engineered around how teams actually build.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <Reveal key={feature.title} delay={(i % 3) * 90}>
                <div className="nex-card group h-full rounded-2xl p-6">
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-elevated border border-line shadow-neu-sm transition-transform duration-300 group-hover:-translate-y-0.5">
                    <Icon className={`h-5 w-5 ${feature.tint}`} strokeWidth={1.8} />
                  </div>
                  <h3 className="text-base font-bold text-foreground">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

