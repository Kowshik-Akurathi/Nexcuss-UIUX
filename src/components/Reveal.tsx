"use client";

import { type CSSProperties, type ReactNode } from "react";
import { useInView } from "@/hooks/useInView";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "span";
}

export default function Reveal({
  children,
  className = "",
  delay = 0,
  as = "div"
}: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const Tag = as as "div";

  const style: CSSProperties = {};

  if (delay > 0) {
    style.transitionDelay = `${delay}ms`;
  }

  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? "reveal-visible" : ""} ${className}`}
      style={style}
    >
      {children}
    </Tag>
  );
}

