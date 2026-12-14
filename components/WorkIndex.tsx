"use client";

import { useEffect, useState, ViewTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, useVelocity } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, type Project } from "@/data/projects";
import DashedFrame, { RegistrationMarks } from "./DashedFrame";
import DotField from "./DotField";
import Reveal from "./Reveal";
import SoftWash from "./SoftWash";
import { EASE_OUT } from "./animations";

const PREVIEW_W = 340;
const PREVIEW_H = 226;

/** Each row gets one soft tint, cycling through the palette. */
const TINTS = ["blush", "butter", "chartreuse"] as const;
const tint = (i: number) => `var(--${TINTS[i % TINTS.length]})`;

function num(i: number) {
  return String(i + 1).padStart(2, "0");
}

/** Cover image, or a drawn placeholder for projects without screenshots. */
function Cover({ project, index, sizes }: { project: Project; index: number; sizes: string }) {
  const cover = project.visuals[0];
  if (cover) {
    return <Image src={cover.src} alt="" fill sizes={sizes} className="object-cover object-top" />;
  }
  return (
    <div className="absolute inset-0 flex flex-col justify-between p-5" style={{ background: tint(index) }}>
      <DotField />
      <span className="relative font-mono text-step--2 text-moss">{num(index)}</span>
      <span className="relative font-serif text-step-2 leading-tight text-ink">{project.kind}</span>
    </div>
  );
}

export default function WorkIndex() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [finePointer, setFinePointer] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.5 });
  // The card leans into the direction the cursor is moving.
  const vx = useVelocity(sx);
  const rotate = useSpring(useTransform(vx, [-1600, 0, 1600], [-7, 0, 7], { clamp: true }), {
    stiffness: 200,
    damping: 20,
  });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (min-width: 1024px)");
    const update = () => setFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  function onMove(e: React.PointerEvent) {
    // Below and to the right of the cursor, flipping left near the right edge.
    const flip = e.clientX + 28 + PREVIEW_W > window.innerWidth - 16;
    x.set(flip ? e.clientX - 28 - PREVIEW_W : e.clientX + 28);
    const below = e.clientY + 28 + PREVIEW_H > window.innerHeight - 16;
    y.set(below ? e.clientY - 28 - PREVIEW_H : e.clientY + 28);
  }

  return (
    <section id="work" className="relative isolate overflow-hidden pt-[calc(var(--section-gap)*0.5)] pb-[var(--section-gap)]">
      <SoftWash preset="work" />
      <DotField focus="50% 30%" />
      <div className="container-site relative">
        <Reveal>
          <div>
            <p className="eyebrow">Selected work, 2024 to now</p>
            <h2 className="display mt-3 text-step-5">Work</h2>
          </div>
        </Reveal>

        {/* Desktop: large type rows that link to the case study */}
        <ul className="mt-12 hidden lg:block" onPointerMove={onMove} onPointerLeave={() => setHovered(null)}>
          {PROJECTS.map((p, i) => {
            const dim = hovered !== null && hovered !== i;
            return (
              <Reveal as="li" key={p.slug} delay={i * 0.04}>
                <div className="divider-dashed" aria-hidden />
                <Link
                  href={`/work/${p.slug}`}
                  onPointerEnter={() => setHovered(i)}
                  onFocus={() => setHovered(i)}
                  onBlur={() => setHovered(null)}
                  className={`group relative isolate grid grid-cols-[3.5rem_1fr_auto] items-center gap-6 py-7 transition-opacity duration-300 ease-out ${
                    dim ? "opacity-45" : "opacity-100"
                  }`}
                >
                  {/* Tinted sweep from the left */}
                  <span
                    aria-hidden
                    className="absolute inset-x-[-1rem] inset-y-1 -z-10 origin-left scale-x-0 rounded-[var(--radius-md)] transition-transform duration-[400ms] ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                    style={{ background: tint(i) }}
                  />
                  <span className="self-start pt-3 font-mono text-step--1 text-moss">{num(i)}</span>
                  <span className="min-w-0">
                    <span className="flex items-baseline gap-3 font-serif text-step-4 leading-[1.05] tracking-[-0.015em] text-ink transition-transform duration-[400ms] ease-out group-hover:translate-x-2">
                      <ViewTransition name={`project-title-${p.slug}`}>
                        <span>{p.title}</span>
                      </ViewTransition>
                      <ArrowRight
                        size={26}
                        className="shrink-0 -translate-x-2 self-center text-rose-ink opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100"
                        aria-hidden
                      />
                    </span>
                    <span className="mt-2 block text-step--1 text-ink-muted transition-transform duration-[400ms] ease-out group-hover:translate-x-2">
                      {p.outcome}
                    </span>
                  </span>
                  <span className="flex flex-col items-end gap-2 text-right">
                    <span className="rounded-full border border-line-strong bg-paper/60 px-3 py-1 font-mono text-step--2 text-ink">
                      {p.kind}
                    </span>
                    <span className="font-mono text-step--2 text-ink-muted">
                      {p.role.split(",")[0]} / {p.year}
                    </span>
                  </span>
                </Link>
              </Reveal>
            );
          })}
          <div className="divider-dashed" aria-hidden />
        </ul>

        {/* Phones and tablets: image cards */}
        <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:hidden">
          {PROJECTS.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={(i % 2) * 0.05}>
              <Link href={`/work/${p.slug}`} className="group block">
                <DashedFrame className="aspect-[3/2] overflow-hidden rounded-[var(--radius-md)]" marching>
                  <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                    <Cover project={p} index={i} sizes="(min-width: 640px) 45vw, 90vw" />
                  </div>
                </DashedFrame>
                <div className="mt-4 flex items-start gap-3">
                  <span className="pt-1 font-mono text-step--2 text-moss">{num(i)}</span>
                  <span className="flex-1">
                    <span className="flex items-center gap-1.5 font-serif text-step-2 leading-tight text-ink">
                      {p.title}
                      <ArrowUpRight size={16} className="arrow-nudge text-rose-ink" aria-hidden />
                    </span>
                    <span className="mt-1 block text-step--1 text-ink-muted">{p.outcome}</span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>

      {/* Cursor-following preview, fine pointers only */}
      {finePointer && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-40"
          style={{ x: sx, y: sy, rotate, width: PREVIEW_W, height: PREVIEW_H }}
          initial={false}
          animate={{ opacity: hovered === null ? 0 : 1, scale: hovered === null ? 0.9 : 1 }}
          transition={{ duration: 0.24, ease: EASE_OUT }}
        >
          <div className="relative h-full w-full rounded-[var(--radius-md)] bg-paper p-1.5 shadow-[var(--shadow-lift)]">
            <DashedFrame className="h-full w-full overflow-hidden rounded-[8px]" radius={8}>
              <AnimatePresence initial={false}>
                {hovered !== null && (
                  <motion.div
                    key={hovered}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28, ease: EASE_OUT }}
                  >
                    <Cover project={PROJECTS[hovered]} index={hovered} sizes={`${PREVIEW_W}px`} />
                  </motion.div>
                )}
              </AnimatePresence>
            </DashedFrame>
            <RegistrationMarks offset={6} />
          </div>
        </motion.div>
      )}
    </section>
  );
}
