"use client";

import { useState, useEffect } from "react";
import { Moon, Sun } from "./icons";
import { useChatStore } from "@/store";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "features", label: "Features" },
  { id: "product", label: "Product" },
  { id: "solutions", label: "Solutions" },
  { id: "security", label: "Security" },
  { id: "procedure", label: "How It Works" }
];

interface LandingNavbarProps {
  onNavigateAuth: () => void;
  onNavigateApp: () => void;
}

export default function LandingNavbar({ onNavigateAuth, onNavigateApp }: LandingNavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const theme = useChatStore((state) => state.theme);
  const setTheme = useChatStore((state) => state.setTheme);

  // The root layout applies localStorage before paint. Keep the store in sync
  // on the unauthenticated landing route, where Hydrate is not mounted.
  useEffect(() => {
    const initialTheme = document.documentElement.classList.contains("dark")
      ? "dark"
      : "light";
    if (theme !== initialTheme) void setTheme(initialTheme);
  }, [setTheme, theme]);

  const toggleTheme = () => {
    void setTheme(theme === "dark" ? "light" : "dark");
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const marker = window.scrollY + 120;
      let current = "home";
      NAV_LINKS.forEach(({ id }) => {
        const section = document.getElementById(id);
        if (section && section.offsetTop <= marker) current = id;
      });
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setActiveSection("home");
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.getBoundingClientRect().top + window.scrollY - 96,
        behavior: "smooth"
      });
      setActiveSection(id);
    }
  };

  return (
    <header
      className="fixed inset-x-0 top-0 z-[60] px-3 py-3 transition-all duration-300 sm:px-6"
    >
      <div className="mx-auto max-w-7xl">
        <div
          className={`landing-navbar-shell flex items-center justify-between rounded-2xl px-3 py-2.5 sm:px-4 ${scrolled ? "landing-navbar-shell-scrolled" : ""}`}
        >
          {/* Brand */}
          <button
            onClick={() => scrollToSection("home")}
            className="group flex cursor-pointer items-center gap-3 text-left focus:outline-none"
          >
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-elevated border border-line shadow-neu-sm transition-transform group-hover:scale-105">
              <img
                src="/nexuss-logo.png"
                alt="NEXUSS Logo"
                className="h-6 w-6 object-contain"
              />
            </span>
            <span className="text-lg font-extrabold uppercase tracking-wider text-white">
              NEXUSS
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                aria-current={activeSection === link.id ? "page" : undefined}
                className={`landing-navbar-link rounded-lg px-3.5 py-2 text-sm font-medium cursor-pointer ${activeSection === link.id ? "landing-navbar-link-active" : ""}`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={toggleTheme}
              className="landing-navbar-secondary h-10 w-10 cursor-pointer !rounded-xl !p-0"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={theme === "dark"}
              title={theme === "dark" ? "Light mode" : "Dark mode"}
            >
              {theme === "dark" ? <Moon className="h-4 w-4" aria-hidden="true" /> : <Sun className="h-4 w-4" aria-hidden="true" />}
            </button>
            <button
              onClick={onNavigateAuth}
              className="landing-navbar-secondary text-sm cursor-pointer"
            >
              Login
            </button>
            <button
              onClick={onNavigateApp}
              className="landing-navbar-cta !rounded-xl !px-5 !py-2.5 !text-sm"
            >
              Get Started
            </button>
          </div>

          {/* Mobile toggle */}
          <div className="flex items-center gap-1 lg:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              className="landing-navbar-secondary h-10 w-10 cursor-pointer !rounded-xl !p-0"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={theme === "dark"}
              title={theme === "dark" ? "Light mode" : "Dark mode"}
            >
              {theme === "dark" ? <Moon className="h-4 w-4" aria-hidden="true" /> : <Sun className="h-4 w-4" aria-hidden="true" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-xl text-foreground/70 lg:hidden cursor-pointer transition-colors hover:bg-foreground/10 hover:text-foreground"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="mx-3 mt-2 sm:mx-6">
          <div className="landing-navbar-shell animate-fade-in-up rounded-2xl p-3 lg:hidden">
            <nav className="flex flex-col gap-1 text-base font-medium">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  aria-current={activeSection === link.id ? "page" : undefined}
                  className={`landing-navbar-link rounded-xl px-3.5 py-2.5 text-left text-sm font-medium cursor-pointer ${activeSection === link.id ? "landing-navbar-link-active" : ""}`}
                >
                  {link.label}
                </button>
              ))}
            </nav>
            <button
              type="button"
              onClick={toggleTheme}
              className="landing-navbar-secondary mt-3 flex w-full items-center justify-center gap-2 !py-3"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={theme === "dark"}
            >
              {theme === "dark" ? <Moon className="h-4 w-4" aria-hidden="true" /> : <Sun className="h-4 w-4" aria-hidden="true" />}
              {theme === "dark" ? "Dark mode" : "Light mode"}
            </button>
            <div className="mt-3 flex flex-col gap-2.5 border-t border-line pt-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigateAuth();
                }}
                className="landing-navbar-secondary w-full !py-3"
              >
                Login
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigateApp();
                }}
                className="landing-navbar-cta w-full !py-3"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}


