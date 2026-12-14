"use client";

import { Check } from "./icons";
import Reveal from "@/components/Reveal";

export default function ApiInfrastructureSection() {
  return (
    <section id="solutions" className="py-24 px-4 sm:px-6 lg:px-8 bg-base border-t border-line/60">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* LEFT SIDE: Text & Bullet Points */}
        <Reveal className="space-y-8">
          <div className="space-y-5">
            <span className="nex-eyebrow">API Infrastructure</span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
              Your APIs. <br />
              <span className="nex-text-gradient">One Connection Layer.</span>
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
              Centralize API connections, credentials, authentication, and service integrations without rebuilding infrastructure for every application.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {[
              "Unified credential storage",
              "Single endpoint per service",
              "Secure authentication",
              "Cross-project reuse",
            ].map((bullet, idx) => (
              <div
                key={idx}
                className="nex-card flex items-center gap-3 rounded-xl px-4 py-3 font-mono text-sm text-foreground"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[hsl(262_70%_62%/0.14)]">
                  <Check className="h-3 w-3 text-[#a78bfa]" strokeWidth={2.4} />
                </span>
                <span>{bullet}</span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* RIGHT SIDE: API Console Mockup */}
        <Reveal delay={120}>
          <div className="nex-surface-2 relative rounded-3xl p-6 sm:p-7 font-mono text-xs transition-transform duration-300 group">
            <div className="flex items-center justify-between border-b border-line pb-4 mb-6">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                  <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                  <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                </div>
                <span className="text-xs text-muted-foreground ml-2">NEXUSS API CONSOLE</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#34d399] nex-breath" />
                <span className="text-xs font-semibold text-[#34d399]">STATUS: Connected</span>
              </div>
            </div>

            {/* Console Details */}
            <div className="space-y-4">
              <div className="bg-inset p-4 rounded-2xl border border-line shadow-inset-sm space-y-3">
                <div className="flex justify-between items-center border-b border-line pb-2">
                  <span className="text-muted-foreground">API KEY</span>
                  <span className="text-foreground font-mono font-bold tracking-widest">••••••••••••••••</span>
                </div>
                <div className="flex justify-between items-center border-b border-line pb-2">
                  <span className="text-muted-foreground">ENDPOINT</span>
                  <span className="text-[#34d399] font-mono font-bold">/api/v1/connect</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">AUTHENTICATION</span>
                  <span className="text-foreground bg-elevated px-2 py-0.5 rounded text-[11px] border border-line shadow-neu-sm">Secure (TLS 1.3)</span>
                </div>
              </div>

              {/* Connected Services */}
              <div className="bg-surface p-4 rounded-2xl border border-line space-y-2.5">
                <div className="text-[11px] text-muted-foreground uppercase tracking-wider mb-1 font-bold">
                  CONNECTED SERVICES
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {["OpenAI", "GitHub", "Firebase", "PostgreSQL"].map((svc, i) => (
                    <div
                      key={i}
                      className="p-2.5 rounded-xl bg-inset border border-line text-center text-foreground font-bold text-[11px] shadow-inset-sm"
                    >
                      {svc}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Status footer */}
            <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-[11px] text-muted-foreground">
              <span>LAST SYNC: just now</span>
              <span className="flex items-center gap-1.5 text-[#34d399]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#34d399] nex-breath" /> LIVE
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

