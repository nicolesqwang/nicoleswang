"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

type Glow = {
  color: "butter" | "blush" | "chartreuse" | "sage";
  /** Ellipse size and center, as in radial-gradient(<w> <h> at <x> <y>). */
  w: string;
  h: string;
  x: string;
  y: string;
  /** How much of the color to use, 0 to 100. */
  strength?: number;
};

/**
 * Each preset is a few large, overlapping glows so neighbouring colors melt
 * into each other instead of reading as separate blobs. Colors sit next to
 * their natural neighbours (green, then butter, then blush)
 * so the overlaps stay clean rather than muddy.
 */
const PRESETS: Record<string, Glow[]> = {
  hero: [
    { color: "chartreuse", w: "70%", h: "70%", x: "8%", y: "0%", strength: 70 },
    { color: "sage", w: "40%", h: "45%", x: "0%", y: "35%", strength: 22 },
    { color: "butter", w: "65%", h: "65%", x: "92%", y: "2%", strength: 60 },
    { color: "blush", w: "40%", h: "40%", x: "88%", y: "72%", strength: 30 },
  ],
  work: [
    { color: "blush", w: "50%", h: "45%", x: "95%", y: "10%", strength: 40 },
    { color: "chartreuse", w: "45%", h: "45%", x: "0%", y: "90%", strength: 55 },
  ],
  hobbies: [
    { color: "blush", w: "50%", h: "60%", x: "5%", y: "30%", strength: 45 },
    { color: "butter", w: "55%", h: "60%", x: "95%", y: "70%", strength: 60 },
  ],
  contact: [
    { color: "butter", w: "55%", h: "70%", x: "0%", y: "100%", strength: 60 },
    { color: "chartreuse", w: "55%", h: "70%", x: "100%", y: "20%", strength: 60 },
  ],
};

/**
 * Soft color wash behind a section that drifts a little as it scrolls.
 * Place inside a `relative isolate overflow-hidden` parent.
 */
export default function SoftWash({
  preset,
  fadeTop = true,
}: {
  preset: keyof typeof PRESETS;
  /** Fade the wash in from the top edge. Off for the hero, which starts the page. */
  fadeTop?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  const background = PRESETS[preset]
    .map(
      (g) =>
        `radial-gradient(${g.w} ${g.h} at ${g.x} ${g.y}, color-mix(in oklab, var(--${g.color}) ${Math.round(
          (g.strength ?? 70) * 0.7
        )}%, transparent) 0%, transparent 100%)`
    )
    .join(", ");

  const mask = `linear-gradient(to bottom, ${fadeTop ? "transparent, black 18%" : "black"}, black 82%, transparent)`;

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10"
      // Fade out at the top and bottom so neighbouring sections blend
      // instead of meeting at a hard edge.
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      <motion.div className="absolute inset-x-0 -inset-y-10" style={{ y, background }} />
    </div>
  );
}

type Blob = {
  color: "butter" | "blush" | "chartreuse" | "sage";
  /** Center position and diameter as CSS lengths. */
  left: string;
  top: string;
  size: string;
  opacity: number;
  /** Parallax travel in px across the section's scroll. */
  drift: number;
};

/**
 * Distinct soft color blobs on a white field (the landing page). Each blob
 * has a soft but readable edge and sits apart from the others so colors
 * stay clean instead of mixing into one wash.
 */
const BLOBS: Blob[] = [
  { color: "butter", left: "74%", top: "-20%", size: "30rem", opacity: 0.75, drift: -25 },
  { color: "blush", left: "80%", top: "56%", size: "24rem", opacity: 0.6, drift: 30 },
  { color: "chartreuse", left: "-8%", top: "70%", size: "18rem", opacity: 0.35, drift: 20 },
];

export function HeroBlobs() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10"
      // White field that eases into the site's paper color at the bottom.
      // Blobs fade out before the section's bottom edge so nothing gets clipped.
      style={{
        background: "linear-gradient(to bottom, #ffffff 0%, #ffffff 70%, var(--paper) 100%)",
        maskImage: "linear-gradient(to bottom, black 70%, transparent)",
        WebkitMaskImage: "linear-gradient(to bottom, black 70%, transparent)",
      }}
    >
      {BLOBS.map((b, i) => (
        <BlobDot key={i} blob={b} progress={scrollYProgress} />
      ))}
    </div>
  );
}

function BlobDot({
  blob: b,
  progress,
}: {
  blob: Blob;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const y = useTransform(progress, [0, 1], [0, b.drift * 4]);
  const tint = `color-mix(in oklab, var(--${b.color}) 70%, white)`;
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        y,
        left: b.left,
        top: b.top,
        width: b.size,
        height: b.size,
        opacity: b.opacity,
        // Lifted toward white so the blobs read as light tints, not deep color.
        background: `radial-gradient(circle at 50% 50%, ${tint} 0%, ${tint} 40%, color-mix(in oklab, ${tint} 45%, transparent) 60%, transparent 72%)`,
        filter: "blur(10px)",
      }}
    />
  );
}
