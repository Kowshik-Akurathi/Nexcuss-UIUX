"use client";

import Reveal from "@/components/Reveal";

export default function ProcedureSection() {
  const steps = [
    {
      number: "01",
      title: "CONNECT",
      description: "Connect your APIs, AI models, databases, and external tools into a unified layer.",
    },
    {
      number: "02",
      title: "CONFIGURE",
      description: "Securely configure API keys, authentication, permissions, and connection settings.",
    },
    {
      number: "03",
      title: "ORCHESTRATE",
      description: "Manage how your AI services communicate through a unified infrastructure layer.",
    },
    {
      number: "04",
      title: "BUILD",
      description: "Use your connected infrastructure to build and ship intelligent applications faster.",
    },
  ];

  return (
    <section id="procedure" className="py-24 px-4 sm:px-6 lg:px-8 bg-base border-t border-line/60">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* 4 Process Cards */}
        <div className="pt-8 space-y-10">
          <Reveal className="border-b border-line/60 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-2">
            <div>
              <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest block mb-1.5">
                PROCEDURE STEPS
              </span>
              <h3 className="text-2xl font-bold text-foreground tracking-tight">Four Step Process</h3>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((step, i) => (
              <Reveal key={step.number} delay={i * 90}>
                <div className="nex-card flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="flex items-center gap-2.5 text-xs font-mono text-muted-foreground font-bold">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-elevated border border-line shadow-neu-sm text-foreground group-hover:text-white">
                          {step.number}
                        </span>
                      </span>
                      <span className="h-2 w-2 rounded-full bg-line" />
                    </div>
                    <h4 className="text-base font-bold text-foreground tracking-wider mb-2 font-mono">
                      {step.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

