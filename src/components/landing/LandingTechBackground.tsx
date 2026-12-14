"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  depth: number;
  phase: number;
};
type Edge = { from: number; to: number; distance: number };

const PARTICLE_COUNT = 58;
const MAX_CONNECTION_DISTANCE = 230;
const MAX_CONNECTIONS_PER_PARTICLE = 4;
const DATA_PARTICLES = 16;

const makeParticle = (index: number, width: number, height: number): Particle => {
  const seed = (index * 1.61803398875) % 1;
  const secondSeed = (index * 2.41421356237) % 1;
  return {
    x: seed * width,
    y: secondSeed * height,
    vx: (0.045 + ((index * 17) % 9) / 120) * (index % 2 ? 1 : -1),
    vy: (0.035 + ((index * 11) % 8) / 130) * (index % 3 ? 1 : -1),
    radius: 1.55 + (index % 5) * 0.44,
    depth: 0.7 + (index % 7) / 10,
    phase: index * 0.73,
  };
};

const cssColor = (value: string, alpha: number) => `hsl(${value} / ${alpha})`;

export default function LandingTechBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;

    let animationFrame = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let elapsed = 0;
    let lastTime = performance.now();
    let particles: Particle[] = [];
    const pointer = { x: 0.5, y: 0.45, active: false };
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (particles.length === 0) {
        particles = Array.from({ length: PARTICLE_COUNT }, (_, index) => makeParticle(index, width, height));
      } else {
        particles.forEach((particle) => {
          particle.x = Math.min(particle.x, width);
          particle.y = Math.min(particle.y, height);
        });
      }
    };

    const getEdges = (): Edge[] => {
      const candidates: Edge[] = [];
      for (let from = 0; from < particles.length; from += 1) {
        for (let to = from + 1; to < particles.length; to += 1) {
          const dx = particles[to].x - particles[from].x;
          const dy = particles[to].y - particles[from].y;
          const distance = Math.hypot(dx, dy);
          if (distance < MAX_CONNECTION_DISTANCE) candidates.push({ from, to, distance });
        }
      }

      // Prefer the closest neighbors so the network feels intentional as it moves.
      candidates.sort((a, b) => a.distance - b.distance);
      const edges: Edge[] = [];
      const connections = new Array(particles.length).fill(0);
      candidates.forEach((edge) => {
        if (
          connections[edge.from] < MAX_CONNECTIONS_PER_PARTICLE &&
          connections[edge.to] < MAX_CONNECTIONS_PER_PARTICLE
        ) {
          edges.push(edge);
          connections[edge.from] += 1;
          connections[edge.to] += 1;
        }
      });
      return edges;
    };

    const draw = (time: number, animate: boolean) => {
      if (!width || !height) resize();
      const delta = Math.min(time - lastTime, 50);
      lastTime = time;
      if (animate) elapsed += delta / 1000;

      if (animate) {
        particles.forEach((particle, index) => {
          const mouseOffsetX = pointer.active ? (pointer.x - 0.5) * (5 + (index % 4)) : 0;
          const mouseOffsetY = pointer.active ? (pointer.y - 0.5) * (4 + (index % 3)) : 0;
          const floatX = Math.sin(elapsed * 0.72 + particle.phase) * 0.018;
          const floatY = Math.cos(elapsed * 0.58 + particle.phase * 1.3) * 0.016;
          particle.x += particle.vx * delta + floatX * delta + mouseOffsetX * 0.0015;
          particle.y += particle.vy * delta + floatY * delta + mouseOffsetY * 0.0015;
          if (particle.x < -12) particle.x = width + 12;
          if (particle.x > width + 12) particle.x = -12;
          if (particle.y < -12) particle.y = height + 12;
          if (particle.y > height + 12) particle.y = -12;
        });
      }

      context.clearRect(0, 0, width, height);
      const edges = getEdges();
      const isDark = document.documentElement.classList.contains("dark");
      const foreground = getComputedStyle(document.documentElement)
        .getPropertyValue("--foreground")
        .trim();
      // The canvas sits behind translucent landing sections, so keep the
      // network legible in both themes without competing with the content.
      const lineAlpha = isDark ? 0.46 : 0.38;
      const particleAlpha = isDark ? 0.9 : 0.76;
      const dataColor = cssColor(foreground, isDark ? 0.96 : 0.82);

      edges.forEach(({ from, to, distance }) => {
        const start = particles[from];
        const end = particles[to];
        const proximity = 1 - distance / MAX_CONNECTION_DISTANCE;
        context.beginPath();
        context.moveTo(start.x, start.y);
        context.lineTo(end.x, end.y);
        context.strokeStyle = cssColor(foreground, lineAlpha * (0.72 + proximity * 0.5));
        context.lineWidth = 0.55 + proximity * 0.9;
        context.stroke();
      });

      if (animate) {
        edges.slice(0, DATA_PARTICLES).forEach(({ from, to }, index) => {
          const progress = (elapsed * (0.12 + (index % 4) * 0.025) + index * 0.19) % 1;
          const start = particles[from];
          const end = particles[to];
          const x = start.x + (end.x - start.x) * progress;
          const y = start.y + (end.y - start.y) * progress;
          context.beginPath();
          context.shadowBlur = 8;
          context.shadowColor = dataColor;
          context.arc(x, y, 1.35 + (index % 3) * 0.25, 0, Math.PI * 2);
          context.fillStyle = dataColor;
          context.fill();
          context.shadowBlur = 0;
        });
      }

      particles.forEach((particle) => {
        const pulse = 0.9 + Math.sin(elapsed * 1.7 + particle.phase) * 0.1;
        const radius = particle.radius * pulse * particle.depth;
        const particleColor = cssColor(foreground, particleAlpha * (0.78 + particle.depth * 0.22));
        context.beginPath();
        context.shadowBlur = 6 + particle.depth * 8;
        context.shadowColor = particleColor;
        context.arc(particle.x, particle.y, radius, 0, Math.PI * 2);
        context.fillStyle = particleColor;
        context.fill();
        context.shadowBlur = 0;
      });

      if (animate) animationFrame = requestAnimationFrame((nextTime) => draw(nextTime, true));
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX / window.innerWidth;
      pointer.y = event.clientY / window.innerHeight;
      pointer.active = true;
    };
    const handlePointerLeave = () => { pointer.active = false; };

    resize();
    draw(performance.now(), !reducedMotion.matches);
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const themeObserver = new MutationObserver(() => draw(performance.now(), false));
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    if (finePointer) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      window.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    }

    return () => {
      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      if (finePointer) {
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerleave", handlePointerLeave);
      }
    };
  }, []);

  return (
    <div className="landing-tech-background" aria-hidden="true">
      <canvas ref={canvasRef} className="landing-tech-canvas" />
    </div>
  );
}


