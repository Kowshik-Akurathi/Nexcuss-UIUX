"use client";

import { useChatStore } from "@/store";
import { PanelLeftIcon } from "@/components/icons";
import ThemeLogo from "@/components/ThemeLogo";
import { Moon, Sun } from "@/components/landing/icons";

interface ChatHeaderProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export default function ChatHeader({
  sidebarOpen,
  onToggleSidebar
}: ChatHeaderProps) {
  const currentChat = useChatStore((s) => s.currentChat);
  const theme = useChatStore((s) => s.theme);
  const setTheme = useChatStore((s) => s.setTheme);

  return (
    <header className="main-app__header flex shrink-0 items-center justify-between border-b border-border bg-card px-4 py-3">
      <div className="flex min-w-0 items-center gap-3">
        {/* Sidebar Toggle Button */}
        <button
          type="button"
          onClick={onToggleSidebar}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
          title={sidebarOpen ? "Close sidebar" : "Open sidebar"}
          aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
        >
          <PanelLeftIcon className="h-4 w-4" />
        </button>

        <div className="flex min-w-0 flex-col">
          <div className="flex items-center gap-2">
            <ThemeLogo alt="NEXUSS" className="h-6 w-6 shrink-0 object-contain" />
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-muted-foreground">
              NEXUSS AI
            </span>
            <span className="text-[11px] font-mono text-muted-foreground">•</span>
            <span className="truncate text-xs font-semibold text-foreground">
              {currentChat?.title || "New conversation"}
            </span>
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => void setTheme(theme === "dark" ? "light" : "dark")}
        className="main-app__theme-toggle flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground hover:text-foreground"
        aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        aria-pressed={theme === "dark"}
        title={theme === "dark" ? "Light mode" : "Dark mode"}
      >
        {theme === "dark" ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
      </button>
    </header>
  );
}
