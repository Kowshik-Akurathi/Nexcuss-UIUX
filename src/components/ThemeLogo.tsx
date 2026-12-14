"use client";

import { useChatStore } from "@/store";

interface ThemeLogoProps {
  alt?: string;
  className?: string;
}

/** Theme-aware brand asset used by the Main Application only. */
export default function ThemeLogo({ alt = "NEXUSS", className = "" }: ThemeLogoProps) {
  const theme = useChatStore((state) => state.theme);
  const source = theme === "dark"
    ? "/brand/nexuss-logo-white-transparent.png"
    : "/brand/nexuss-logo-black-transparent.png";

  return (
    <img
      src={source}
      alt={alt}
      className={className}
      onError={(event) => {
        // The supplied assets can be added independently of this code change.
        // Keep the existing prototype logo as a temporary non-breaking fallback
        // until those files are present in public/brand.
        const image = event.currentTarget;
        if (image.dataset.fallbackApplied === "true") return;
        image.dataset.fallbackApplied = "true";
        image.src = "/nexuss-logo.png";
      }}
    />
  );
}
