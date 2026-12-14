"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";

export default function DeveloperSection() {
  const [activeTab, setActiveTab] = useState<"ts" | "python">("ts");

  const tsCode = `import { NexussClient } from "@nexuss/sdk";

const nexuss = new NexussClient({
  apiKey: process.env.NEXUSS_API_KEY || "your_api_key",
});

const connection = await nexuss.connect({
  service: "openai-gpt4",
  endpoint: "/api/v1/connect",
});

console.log("Status:", connection.status);`;

  const pythonCode = `from nexuss import NexussClient

client = NexussClient(api_key="your_api_key")

connection = client.connect(
    service="openai-gpt4",
    endpoint="/api/v1/connect"
)

print("Status:", connection.status)`;

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-base border-t border-line/60">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* LEFT COLUMN: Code Editor Mockup */}
        <Reveal>
          <div className="nex-surface overflow-hidden rounded-3xl font-mono text-xs">
            {/* Top Bar */}
            <div className="flex items-center justify-between bg-elevated px-4 py-3 border-b border-line">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <span className="w-3 h-3 rounded-full bg-[#28c840]" />
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => setActiveTab("ts")}
                  className={`px-3 py-1 rounded-lg text-xs transition-colors cursor-pointer ${
                    activeTab === "ts"
                      ? "bg-[hsl(262_70%_62%)] text-white shadow-neu-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  TypeScript
                </button>
                <button
                  onClick={() => setActiveTab("python")}
                  className={`px-3 py-1 rounded-lg text-xs transition-colors cursor-pointer ${
                    activeTab === "python"
                      ? "bg-[hsl(262_70%_62%)] text-white shadow-neu-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Python
                </button>
              </div>
            </div>

            {/* Code Body */}
            <div className="p-5 bg-inset border-x border-line overflow-x-auto shadow-inset-sm">
              <pre className="leading-relaxed font-mono text-neutral-300">
                <code>{activeTab === "ts" ? tsCode : pythonCode}</code>
              </pre>
            </div>

            {/* Footer Bar */}
            <div className="px-5 py-2.5 bg-elevated border-t border-line text-[11px] text-muted-foreground flex justify-between items-center font-mono">
              <span>NEXUSS SDK EXAMPLE</span>
              <span className="flex items-center gap-1.5 text-[#34d399]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#34d399] nex-breath" /> READY
              </span>
            </div>
          </div>
        </Reveal>

        {/* RIGHT COLUMN: Text & Stat Cards */}
        <Reveal delay={120} className="space-y-8">
          <div className="space-y-4">
            <span className="nex-eyebrow">Developers Experience</span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
              Built for Developers.
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
              Simple interfaces. Powerful infrastructure. Designed to disappear into your stack.
            </p>
          </div>

          {/* Two Stat Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="nex-card p-5 rounded-2xl space-y-1.5">
              <div className="text-2xl sm:text-3xl font-extrabold text-foreground font-mono">&lt; 5min</div>
              <div className="text-[11px] font-mono text-muted-foreground uppercase tracking-wider">
                Time to first connection
              </div>
            </div>
            <div className="nex-card p-5 rounded-2xl space-y-1.5">
              <div className="text-2xl sm:text-3xl font-extrabold text-foreground font-mono">100+</div>
              <div className="text-[11px] font-mono text-muted-foreground uppercase tracking-wider">
                Supported services
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

