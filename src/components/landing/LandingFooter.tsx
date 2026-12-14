"use client";

interface LandingFooterProps {
  onNavigateAuth: () => void;
  onNavigateApp: () => void;
}

export default function LandingFooter({ onNavigateAuth, onNavigateApp }: LandingFooterProps) {
  const scrollTo = (id: string) => {
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-base border-t border-line/60 pt-16 pb-12 px-4 sm:px-6 lg:px-8 text-sm">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-line/60">
        {/* Brand Column */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-elevated border border-line shadow-neu-sm">
              <img
                src="/nexuss-logo.png"
                alt="NEXUSS Logo"
                className="h-5 w-5 object-contain"
              />
            </div>
            <span className="text-lg font-extrabold tracking-wider text-foreground uppercase">
              NEXUSS
            </span>
          </div>
          <p className="text-muted-foreground text-xs sm:text-sm max-w-sm leading-relaxed">
            The intelligence layer for modern work. Connecting AI infrastructure, APIs, and models into a single enterprise layer.
          </p>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#34d399] nex-breath" />
            <span className="text-[11px] font-mono text-muted-foreground">All systems operational</span>
          </div>
        </div>

        {/* PRODUCT */}
        <div className="space-y-3">
          <div className="text-xs font-mono text-foreground font-bold uppercase tracking-wider">PRODUCT</div>
          <ul className="space-y-2.5 text-muted-foreground text-xs">
            <li>
              <button onClick={() => scrollTo("features")} className="transition-colors hover:text-foreground cursor-pointer">
                Features
              </button>
            </li>
            <li>
              <button onClick={() => scrollTo("product")} className="transition-colors hover:text-foreground cursor-pointer">
                Product Tour
              </button>
            </li>
            <li>
              <button onClick={() => scrollTo("procedure")} className="transition-colors hover:text-foreground cursor-pointer">
                How It Works
              </button>
            </li>
          </ul>
        </div>

        {/* PLATFORM */}
        <div className="space-y-3">
          <div className="text-xs font-mono text-foreground font-bold uppercase tracking-wider">PLATFORM</div>
          <ul className="space-y-2.5 text-muted-foreground text-xs">
            <li>
              <button onClick={() => scrollTo("solutions")} className="transition-colors hover:text-foreground cursor-pointer">
                API Infrastructure
              </button>
            </li>
            <li>
              <button onClick={() => scrollTo("solutions")} className="transition-colors hover:text-foreground cursor-pointer">
                Solutions
              </button>
            </li>
            <li>
              <button onClick={() => scrollTo("technology")} className="transition-colors hover:text-foreground cursor-pointer">
                Technologies
              </button>
            </li>
            <li>
              <button onClick={() => scrollTo("security")} className="transition-colors hover:text-foreground cursor-pointer">
                Security
              </button>
            </li>
          </ul>
        </div>

        {/* ACCOUNT */}
        <div className="space-y-3">
          <div className="text-xs font-mono text-foreground font-bold uppercase tracking-wider">ACCOUNT</div>
          <ul className="space-y-2.5 text-muted-foreground text-xs">
            <li>
              <button onClick={onNavigateAuth} className="transition-colors hover:text-foreground cursor-pointer">
                Login
              </button>
            </li>
            <li>
              <button onClick={onNavigateApp} className="transition-colors hover:text-foreground cursor-pointer">
                Get Started
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-muted-foreground gap-4">
        <div>© 2026 NEXUSS. All rights reserved.</div>
        <div className="flex items-center gap-6">
          <span className="cursor-pointer transition-colors hover:text-foreground">Privacy Policy</span>
          <span className="cursor-pointer transition-colors hover:text-foreground">Terms of Service</span>
          <span className="cursor-pointer transition-colors hover:text-foreground">Security Policy</span>
        </div>
      </div>
    </footer>
  );
}

