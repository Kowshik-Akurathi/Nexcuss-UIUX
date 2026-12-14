"use client";

import {
  Lock,
  KeyRound,
  ShieldCheck,
  ServerCog,
  ScrollText,
  Eye
} from "./icons";
import Reveal from "@/components/Reveal";

const securityCards = [
  {
    title: "Encrypted Connections",
    description: "All connections are enforced using TLS 1.3 encryption protocols.",
    icon: Lock,
    tint: "text-[#34d399]"
  },
  {
    title: "Secure API Keys",
    description: "API keys are encrypted at rest and never exposed to unauthorized clients.",
    icon: KeyRound,
    tint: "text-[#38bdf8]"
  },
  {
    title: "Access Controls",
    description: "Role-based access rules and strict user identity validation.",
    icon: ShieldCheck,
    tint: "text-[#a78bfa]"
  },
  {
    title: "Environment Management",
    description: "Separate keys and endpoints for development, staging, and production.",
    icon: ServerCog,
    tint: "text-[#f59e0b]"
  },
  {
    title: "Audit Logs",
    description: "Detailed logging of connection events, authentication attempts, and usage.",
    icon: ScrollText,
    tint: "text-[#f472b6]"
  },
  {
    title: "Permission Management",
    description: "Fine-grained permissions to manage service access across teams.",
    icon: Eye,
    tint: "text-[#818cf8]"
  }
];

export default function SecuritySection() {
  return (
    <section id="security" className="py-24 px-4 sm:px-6 lg:px-8 bg-base border-t border-line/60">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <Reveal className="text-center max-w-3xl mx-auto space-y-4">
          <span className="nex-eyebrow justify-center">Security & Governance</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight">
            Your Connections. <span className="nex-text-gradient">Your Control.</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            Enterprise-grade controls to protect your infrastructure at every layer.
          </p>
        </Reveal>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {securityCards.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={(idx % 3) * 90}>
                <div className="nex-card group h-full rounded-2xl p-6">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-elevated border border-line shadow-neu-sm transition-transform duration-300 group-hover:scale-105">
                    <Icon className={`h-5 w-5 ${item.tint}`} strokeWidth={1.8} />
                  </div>
                  <h3 className="text-lg font-bold text-foreground tracking-wide mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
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

