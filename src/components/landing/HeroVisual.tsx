"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface HeroVisualProps {
  className?: string;
}

const RANGE = { rx: [8, 20] as const, ry: [-24, -10] as const };

export default function HeroVisual({ className = "" }: HeroVisualProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const stage = stageRef.current;
    if (!stage) return;

    let rafId = 0;
    let mounted = true;
    const current: { rx: number; ry: number } = { rx: 14, ry: -16 };
    const target: { rx: number; ry: number } = { rx: 14, ry: -16 };

    const apply = () => {
      if (!mounted) return;
      const k = 0.12;
      current.rx += (target.rx - current.rx) * k;
      current.ry += (target.ry - current.ry) * k;
      stage.style.transform = `perspective(1600px) rotateX(${current.rx.toFixed(
        2
      )}deg) rotateY(${current.ry.toFixed(2)}deg)`;
      rafId = requestAnimationFrame(apply);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      if (rect.width === 0) return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      target.rx = RANGE.rx[0] + -ny * 2 * (RANGE.rx[1] - RANGE.rx[0]);
      target.ry = RANGE.ry[0] + nx * 2 * (RANGE.ry[1] - RANGE.ry[0]);
    };

    const onPointerLeave = () => {
      target.rx = 14;
      target.ry = -16;
    };

    apply();
    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerleave", onPointerLeave);
    return () => {
      mounted = false;
      cancelAnimationFrame(rafId);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [reducedMotion]);

  return (
    <div className={`hero3d ${className}`} aria-hidden="true">
      <div className="hero3d__glow" />
      <div className="hero3d__ground" />
      <div className="hero3d__reflection" />

      <div ref={stageRef} className="hero3d__stage">
        {/* Floating chip — context engine */}
        <div className="hero3d__chip nex-float hidden sm:flex -top-10 -left-8 lg:-left-16">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-elevated shadow-neu-sm">
            <svg className="h-4 w-4 text-[#a78bfa]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
            </svg>
          </span>
          <span className="text-left">
            <span className="block text-xs font-semibold text-foreground">Context Engine</span>
            <span className="block text-[10px] font-mono text-muted-foreground">Live · Isolated</span>
          </span>
        </div>

        {/* Floating chip — latency stat */}
        <div className="hero3d__chip nex-float-slow -top-6 right-0 lg:-right-10">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-elevated shadow-neu-sm">
            <svg className="h-4 w-4 text-[#34d399]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <polyline points="12 7 12 12 15 14" />
            </svg>
          </span>
          <span className="text-left">
            <span className="block text-xs font-semibold text-foreground">&lt; 25ms</span>
            <span className="block text-[10px] font-mono text-muted-foreground">Latency</span>
          </span>
        </div>

        {/* Floating chip — model routing */}
        <div className="hero3d__chip nex-float hidden md:flex -bottom-8 -left-6 lg:-left-12">
          <div className="flex -space-x-1.5">
            {["#a78bfa", "#34d399", "#38bdf8"].map((c) => (
              <span
                key={c}
                className="h-5 w-5 rounded-full border border-line"
                style={{ backgroundColor: c, opacity: 0.9 }}
              />
            ))}
          </div>
          <span className="text-left">
            <span className="block text-xs font-semibold text-foreground">Multi-Model</span>
            <span className="block text-[10px] font-mono text-muted-foreground">Routing Active</span>
          </span>
        </div>

        {/* Floating card — requests chart */}
        <div className="hero3d__chip nex-float-slow flex-col -right-2 bottom-10 items-start lg:-right-14">
          <span className="text-[9px] font-mono uppercase tracking-widest text-muted-foreground">
            AI Requests
          </span>
          <div className="mt-1.5 flex items-end gap-1">
            {[34, 58, 42, 72, 50, 84, 66].map((h, i) => (
              <span
                key={i}
                className="w-2 rounded-sm"
                style={{
                  height: `${h * 0.34}px`,
                  background:
                    i === 5
                      ? "hsl(262 70% 62%)"
                      : i === 3
                        ? "hsl(262 70% 62% / 0.6)"
                        : "hsl(262 70% 62% / 0.28)",
                  boxShadow: i === 5 ? "0 0 10px hsl(262 70% 62% / 0.45)" : "none"
                }}
              />
            ))}
          </div>
          <span className="mt-1.5 text-xs font-semibold text-foreground">+128%</span>
        </div>

        {/* ── The laptop ─────────────────────────────────── */}
        <div className="hero3d__laptop">
          <div className="hero3d__screen">
            <div className="hero3d__display">
              <MiniDashboard />
              <div className="hero3d__glare" />
            </div>
          </div>

          <div className="hero3d__deck">
            <div className="hero3d__keys">
              {Array.from({ length: 52 }).map((_, i) => (
                <span key={i} className="hero3d__key" />
              ))}
            </div>
            <div className="hero3d__deckbottom">
              <div className="hero3d__trackpad" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MiniDashboard() {
  return (
    <div className="flex h-full w-full flex-col bg-background text-left font-sans">
      {/* Window top bar */}
      <div className="flex shrink-0 items-center justify-between border-b border-line px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]" />
        </div>
        <span className="font-mono text-[8px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Nexuss AI
        </span>
        <span className="flex items-center justify-center rounded-full border border-line bg-elevated text-[7px] font-bold text-muted-foreground"
          style={{ width: 18, height: 18 }}
        >
          N
        </span>
      </div>

      {/* Stat pills */}
      <div className="grid shrink-0 grid-cols-2 gap-1.5 px-3 pt-2.5">
        <div className="flex items-center justify-between rounded-lg bg-inset px-2.5 py-1.5 shadow-inset-sm">
          <span className="font-mono text-[7px] uppercase tracking-widest text-muted-foreground">Models</span>
          <span className="text-[9px] font-bold text-foreground">6</span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-inset px-2.5 py-1.5 shadow-inset-sm">
          <span className="font-mono text-[7px] uppercase tracking-widest text-muted-foreground">Context</span>
          <span className="flex items-center gap-1 text-[9px] font-bold text-[#34d399]">
            <span className="h-1 w-1 rounded-full bg-[#34d399]" /> Synced
          </span>
        </div>
      </div>

      {/* Mini messages */}
      <div className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-hidden px-3 py-2.5">
        <div className="flex w-4/5 gap-1.5">
          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-elevated text-[6px] font-bold text-foreground shadow-neu-sm">
            N
          </span>
          <div className="rounded-xl rounded-tl-sm bg-elevated px-2 py-1.5 shadow-neu-sm">
            <p className="text-[8px] leading-relaxed text-foreground">
              Orchestrated 3 models for that answer — route optimized.
            </p>
            <span className="mt-1 inline-flex items-center gap-1 rounded-full border border-line bg-inset px-1.5 py-0.5 font-mono text-[6px] uppercase tracking-wider text-muted-foreground">
              <span className="h-1 w-1 rounded-full bg-[#a78bfa]" /> context · 0.4s
            </span>
          </div>
        </div>

        <div className="ml-auto flex max-w-[80%] flex-col items-end gap-1">
          <div className="rounded-xl rounded-tr-sm bg-[hsl(262_70%_62%)] px-2 py-1.5 shadow-btn">
            <p className="text-[8px] font-medium leading-relaxed text-white">
              Show me the token usage for this week.
            </p>
          </div>
        </div>

        <div className="flex w-4/5 gap-1.5">
          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-elevated text-[6px] font-bold text-foreground shadow-neu-sm">
            N
          </span>
          <div className="rounded-xl rounded-tl-sm bg-elevated px-2 py-1.5 shadow-neu-sm">
            <span className="flex items-center gap-1 text-[8px] text-muted-foreground">
              Computing
              <span className="flex gap-0.5">
                <span className="h-1 w-1 rounded-full bg-muted-foreground/60 animate-fade-in" />
                <span className="h-1 w-1 rounded-full bg-muted-foreground/60 animate-fade-in" style={{ animationDelay: "120ms" }} />
                <span className="h-1 w-1 rounded-full bg-muted-foreground/60 animate-fade-in" style={{ animationDelay: "240ms" }} />
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Composer */}
      <div className="shrink-0 bg-background px-3 pb-2.5">
        <div className="flex items-center gap-1.5 rounded-xl bg-inset px-2.5 py-1.5 shadow-inset-sm">
          <span className="flex h-4 w-4 items-center justify-center rounded-md border border-line bg-elevated">
            <svg className="h-2 w-2 text-muted-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
          <span className="flex-1 font-mono text-[8px] text-muted-foreground">
            What&apos;s the mission?
          </span>
          <span className="flex h-5 w-5 items-center justify-center rounded-lg bg-[hsl(262_70%_62%)] text-white shadow-btn">
            <svg className="h-2.5 w-2.5" viewBox="0 0 24 24" fill="currentColor">
              <path d="m22 2-7 20-4-9-9-4Z" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}

