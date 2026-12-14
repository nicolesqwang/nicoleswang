"use client";

import { useEffect, useRef } from "react";

/**
 * Faint dot-grid background that fades out with a radial mask. On devices
 * with a fine pointer, dots within ~140px of the cursor brighten slightly.
 * Place inside a `relative` parent; it listens to pointer moves on that parent.
 */
export default function DotField({
  className = "",
  focus = "50% 40%",
  base = true,
  glow = true,
}: {
  className?: string;
  /** Center of the radial fade-out mask. */
  focus?: string;
  /** Show the faint resting dot grid. */
  base?: boolean;
  /** Reveal the grid around the cursor on fine pointers. */
  glow?: boolean;
}) {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = glowRef.current;
    const host = el?.parentElement?.parentElement;
    if (!el || !host) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    let frame = 0;
    function onMove(e: PointerEvent) {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el!.getBoundingClientRect();
        el!.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el!.style.setProperty("--my", `${e.clientY - r.top}px`);
        el!.style.opacity = "1";
      });
    }
    function onLeave() {
      el!.style.opacity = "0";
    }
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const pattern = "radial-gradient(var(--ink) 1px, transparent 1.3px)";
  const fade = `radial-gradient(ellipse 70% 65% at ${focus}, black 20%, transparent 75%)`;

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      {base && (
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: pattern,
          backgroundSize: "22px 22px",
          opacity: 0.07,
          maskImage: fade,
          WebkitMaskImage: fade,
        }}
      />
      )}
      {glow && (
      <div
        ref={glowRef}
        className="absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(var(--moss) 1.2px, transparent 1.5px)",
          backgroundSize: "22px 22px",
          opacity: 0,
          transition: "opacity var(--dur-slow) var(--ease-out)",
          maskImage: "radial-gradient(140px circle at var(--mx) var(--my), rgb(0 0 0 / 0.45), transparent)",
          WebkitMaskImage:
            "radial-gradient(140px circle at var(--mx) var(--my), rgb(0 0 0 / 0.45), transparent)",
        }}
      />
      )}
    </div>
  );
}
