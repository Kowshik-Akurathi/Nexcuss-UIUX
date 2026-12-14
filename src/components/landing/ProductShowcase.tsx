"use client";

import { Sparkles, ShieldCheck, Gauge } from "./icons";
import Reveal from "@/components/Reveal";

export default function ProductShowcase() {
  return (
    <section id="product" className="border-t border-line/60 bg-base px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="nex-eyebrow justify-center">Product Tour</span>
          <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            One workspace. <span className="nex-text-gradient">Every model.</span>
          </h2>
          <p className="mt-5 text-base text-muted-foreground sm:text-lg">
            Sidebar-first conversations, a neumorphic composer, live usage
            insights — the interface you see is the interface we ship.
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-14">
          <div className="nex-surface-2 relative mx-auto max-w-5xl overflow-hidden rounded-3xl p-2 sm:p-3">
            {/* Browser chrome */}
            <div className="mb-2 flex items-center gap-2 px-3 pt-2.5 pb-2">
              <span className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              </span>
              <span className="mx-auto flex items-center gap-2 rounded-full bg-inset px-4 py-1 text-[11px] font-mono text-muted-foreground shadow-inset-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#34d399] nex-breath" />
                app.nexuss.in
              </span>
              <span className="hidden h-6 w-6 sm:block" />
            </div>

            {/* App window */}
            <div className="overflow-hidden rounded-2xl border border-line bg-background">
              <AppWindow />
            </div>
          </div>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { icon: Sparkles, tint: "text-[#a78bfa]", title: "Refined to the details", body: "Neumorphic surfaces and soft elevation make scanning conversations effortless." },
            { icon: Gauge, tint: "text-[#34d399]", title: "Fast by default", body: "Streaming-first chat and local model routing keep every turn snappy." },
            { icon: ShieldCheck, tint: "text-[#38bdf8]", title: "Private foundations", body: "Isolated context and local-first compute keep your data under your control." }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={120}>
                <div className="nex-card flex h-full items-start gap-3.5 rounded-2xl p-5">
                  <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${item.tint}`} strokeWidth={1.8} />
                  <div>
                    <h3 className="text-sm font-bold text-foreground">{item.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{item.body}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function AppWindow() {
  return (
    <div className="flex h-[420px] sm:h-[520px]">
      {/* Sidebar */}
      <div className="hidden w-52 shrink-0 flex-col gap-3 border-r border-line bg-surface p-3 sm:flex">
        <div className="flex items-center gap-2 px-1.5 py-1">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-elevated border border-line shadow-neu-sm">
            <img src="/nexuss-logo.png" alt="NEXUSS" className="h-4.5 w-4.5 object-contain" style={{ width: 18, height: 18 }} />
          </span>
          <span className="text-[11px] font-bold uppercase tracking-widest text-foreground">Nexuss</span>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-inset px-2.5 py-2 shadow-inset-sm">
          <svg className="h-3 w-3 text-muted-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <span className="text-[10px] font-mono text-muted-foreground">Search conversations…</span>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-[hsl(262_70%_62%/0.12)] px-2.5 py-2 border border-line">
          <span className="h-3.5 w-3.5 rounded-sm bg-[hsl(262_70%_62%)] opacity-70" />
          <span className="text-[11px] font-semibold text-foreground">New conversation</span>
        </div>
        {[
          { title: "Orchestration deep-dive", time: "2m" },
          { title: "Token budget review", time: "1h" },
          { title: "Local model benchmark", time: "3h" }
        ].map((chat, i) => (
          <div key={chat.title} className="rounded-xl border border-line bg-elevated px-2.5 py-2 shadow-neu-sm">
            <div className="truncate text-[11px] font-semibold text-foreground">{chat.title}</div>
            <div className="mt-1 flex items-center gap-1.5">
              <span className={`h-1.5 w-1.5 rounded-full ${i === 0 ? "bg-[#34d399]" : "bg-line"}`} />
              <span className="text-[9px] font-mono text-muted-foreground">{chat.time}</span>
            </div>
          </div>
        ))}
        <div className="mt-auto flex items-center gap-2 rounded-xl border border-line bg-elevated px-2.5 py-2.5 shadow-neu-sm">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[hsl(262_70%_62%)] text-[10px] font-bold text-white">N</span>
          <div className="min-w-0">
            <div className="truncate text-[10px] font-semibold text-foreground">New conversation</div>
            <div className="text-[9px] font-mono text-muted-foreground">online</div>
          </div>
          <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#34d399] nex-breath" />
        </div>
      </div>

      {/* Main chat area */}
      <div className="flex min-w-0 flex-1 flex-col bg-background">
        <div className="flex shrink-0 items-center gap-3 border-b border-line px-4 py-3">
          <span className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-muted-foreground">Nexuss AI</span>
          <span className="text-[10px] text-line">•</span>
          <span className="truncate text-[11px] font-semibold text-foreground">Token budget review</span>
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden px-4 py-4 sm:px-6">
          <div className="mx-auto flex w-full max-w-xl flex-col gap-3">
            <div className="flex items-end gap-2">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-elevated text-[9px] font-bold text-foreground shadow-neu-sm">N</span>
              <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-elevated px-3.5 py-2.5 shadow-neu-sm">
                <p className="text-xs leading-relaxed text-foreground">
                  Here&apos;s the breakdown — three models were orchestrated and usage tracked in real time.
                </p>
              </div>
            </div>

            <div className="ml-auto flex w-4/5 flex-col items-end gap-2">
              <div className="rounded-2xl rounded-br-md bg-[hsl(262_70%_62%)] px-3.5 py-2.5 shadow-btn">
                <p className="text-xs leading-relaxed text-white">Show me the token usage chart.</p>
              </div>
            </div>

            <div className="flex items-end gap-2">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-elevated text-[9px] font-bold text-foreground shadow-neu-sm">N</span>
              <div className="w-full max-w-[90%] rounded-2xl rounded-bl-md bg-elevated px-3.5 py-3 shadow-neu-sm">
                <div className="flex items-center justify-between pb-2">
                  <span className="text-[9px] font-mono uppercase tracking-widest text-muted-foreground">Requests (7d)</span>
                  <span className="text-[10px] font-bold text-foreground">128,402</span>
                </div>
                <div className="flex items-end gap-1">
                  {[40, 62, 48, 78, 55, 88, 70, 96, 64, 82].map((h, i) => (
                    <span
                      key={i}
                      className="w-full rounded-t-sm"
                      style={{
                        height: `${h * 0.42}px`,
                        background:
                          i === 7
                            ? "hsl(262 70% 62%)"
                            : "hsl(262 70% 62% / 0.24)",
                        boxShadow: i === 7 ? "0 0 12px hsl(262 70% 62% / 0.4)" : "none"
                      }}
                    />
                  ))}
                </div>
                <div className="mt-2.5 flex items-center gap-2 border-t border-line pt-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                  <span className="text-[9px] font-mono text-muted-foreground">input 9.1M · output 1.8M · 0.2% errors</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Composer */}
        <div className="shrink-0 px-4 pb-4 sm:px-6">
          <div className="mx-auto flex w-full max-w-xl items-center gap-2 rounded-2xl bg-inset px-3 py-2.5 shadow-inset">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-line bg-elevated text-muted-foreground shadow-neu-sm">
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
            </span>
            <span className="flex-1 truncate font-mono text-[11px] text-muted-foreground">Ask anything…</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[hsl(262_70%_62%)] text-white shadow-btn">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="m22 2-7 20-4-9-9-4Z" /></svg>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

