"use client";

import { useEffect, useState, ViewTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, useVelocity } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, type Project } from "@/data/projects";
import { EXPERIENCE, type Experience } from "@/data/experience";
import DashedFrame, { RegistrationMarks } from "./DashedFrame";
import DotField from "./DotField";
import Reveal from "./Reveal";
import SoftWash from "./SoftWash";
import { EASE_OUT } from "./animations";

type View = "projects" | "experience";

/** Hover card size per view. Experience cards carry text, so they're bigger. */
const PREVIEW = {
  projects: { w: 340, h: 226 },
  experience: { w: 384, h: 288 },
} as const;

const VIEWS: { id: View; label: string; eyebrow: string }[] = [
  { id: "projects", label: "Projects", eyebrow: "Selected work, 2024 to now" },
  { id: "experience", label: "Experience", eyebrow: "Where I've worked, and where I'm headed" },
];

/** Each row gets one soft tint, cycling through the palette. */
const TINTS = ["blush", "butter", "chartreuse"] as const;
const tint = (i: number) => `var(--${TINTS[i % TINTS.length]})`;

function num(i: number) {
  return String(i + 1).padStart(2, "0");
}

/** What a list row needs, whichever view it comes from. */
type Row = {
  key: string;
  title: string;
  /** Only projects share their title with the case study page. */
  transitionName?: string;
  line: string;
  chip: string;
  meta: string;
  href?: string;
};

const PROJECT_ROWS: Row[] = PROJECTS.map((p) => ({
  key: p.slug,
  title: p.title,
  transitionName: `project-title-${p.slug}`,
  line: p.outcome,
  chip: p.kind,
  meta: `${p.role.split(",")[0]} / ${p.year}`,
  href: `/work/${p.slug}`,
}));

const EXPERIENCE_ROWS: Row[] = EXPERIENCE.map((e) => ({
  key: e.slug,
  title: e.company,
  line: e.outcome,
  chip: e.role,
  meta: e.period,
  href: e.href,
}));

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

/** A small slide: logo, role, a short blurb, and three numbers on a tinted band. */
function ExperienceCard({ exp, index, className = "" }: { exp: Experience; index: number; className?: string }) {
  const { logo } = exp;
  return (
    <div className={`flex flex-col bg-paper ${className}`}>
      <div className="flex items-start justify-between gap-3 px-5 pt-5">
        <span className="flex min-h-10 items-center gap-2.5">
          <Image
            src={logo.src}
            alt={logo.kind === "wordmark" ? exp.company : ""}
            width={160}
            height={logo.height}
            unoptimized
            className="w-auto max-w-[150px] object-contain object-left"
            style={{ height: logo.height }}
          />
          {logo.kind === "mark" && (
            <span className="font-serif text-step-1 leading-[1.1] text-ink">{exp.company}</span>
          )}
        </span>
        <span className="shrink-0 rounded-full border border-line-strong px-2.5 py-0.5 font-mono text-step--2 text-ink">
          {exp.period}
        </span>
      </div>

      <div className="px-5 pt-3">
        <p className="font-mono text-step--2 uppercase tracking-[0.06em] text-moss">{exp.role}</p>
        <p className="mt-1.5 text-[0.8rem] leading-[1.5] text-ink">{exp.blurb}</p>
      </div>

      <div className="relative mt-auto pt-4">
        <div className="divider-dashed" aria-hidden />
        <dl className="grid grid-cols-3" style={{ background: `color-mix(in oklab, ${tint(index)} 70%, var(--paper))` }}>
          {exp.stats.map((s, i) => (
            <div key={s.label} className={`px-4 py-3 ${i > 0 ? "border-l border-dashed border-line-strong" : ""}`}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-serif text-step-1 leading-none text-ink">{s.value}</dd>
              <dd className="mt-1.5 font-mono text-[0.65rem] leading-tight text-ink-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

/** Two-way switch between the project and experience lists. */
function ViewToggle({ view, onChange }: { view: View; onChange: (v: View) => void }) {
  return (
    <div
      role="group"
      aria-label="Show projects or experience"
      className="relative inline-flex rounded-full border border-line-strong bg-paper/70 p-1 backdrop-blur-sm"
    >
      {VIEWS.map((v) => {
        const active = view === v.id;
        return (
          <button
            key={v.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(v.id)}
            className={`relative rounded-full px-4 py-1.5 font-mono text-step--1 transition-colors duration-200 ${
              active ? "text-ink" : "text-ink-muted hover:text-ink"
            }`}
          >
            {active && (
              <motion.span
                layoutId="work-view-pill"
                aria-hidden
                className="absolute inset-0 -z-10 rounded-full bg-butter"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            {v.label}
          </button>
        );
      })}
    </div>
  );
}

/** Link when the row has somewhere to go, otherwise a focusable block (so keyboard users still get the card). */
function RowShell({
  href,
  className,
  children,
  ...handlers
}: {
  href?: string;
  className: string;
  children: React.ReactNode;
  onPointerEnter: () => void;
  onFocus: () => void;
  onBlur: () => void;
}) {
  if (href) {
    return (
      <Link href={href} className={className} {...handlers}>
        {children}
      </Link>
    );
  }
  return (
    <div tabIndex={0} className={className} {...handlers}>
      {children}
    </div>
  );
}

export default function WorkIndex() {
  const [view, setView] = useState<View>("projects");
  const [hovered, setHovered] = useState<number | null>(null);
  const [finePointer, setFinePointer] = useState(false);

  const rows = view === "projects" ? PROJECT_ROWS : EXPERIENCE_ROWS;
  const { w: PREVIEW_W, h: PREVIEW_H } = PREVIEW[view];
  const eyebrow = VIEWS.find((v) => v.id === view)!.eyebrow;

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

  function switchView(v: View) {
    setHovered(null);
    setView(v);
  }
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
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
            <div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={view}
                  className="eyebrow"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: EASE_OUT }}
                >
                  {eyebrow}
                </motion.p>
              </AnimatePresence>
              <h2 className="display mt-3 text-step-5">Work</h2>
            </div>
            <ViewToggle view={view} onChange={switchView} />
          </div>
        </Reveal>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={view}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.14 } }}
            transition={{ duration: 0.2 }}
          >
            {/* Desktop: large type rows */}
            <ul className="mt-12 hidden lg:block" onPointerMove={onMove} onPointerLeave={() => setHovered(null)}>
              {rows.map((r, i) => {
                const dim = hovered !== null && hovered !== i;
                const title = <span>{r.title}</span>;
                return (
                  <Reveal as="li" key={r.key} delay={i * 0.04}>
                    <div className="divider-dashed" aria-hidden />
                    <RowShell
                      href={r.href}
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
                          {r.transitionName ? <ViewTransition name={r.transitionName}>{title}</ViewTransition> : title}
                          {r.href && (
                            <ArrowRight
                              size={26}
                              className="shrink-0 -translate-x-2 self-center text-rose-ink opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100"
                              aria-hidden
                            />
                          )}
                        </span>
                        <span className="mt-2 block text-step--1 text-ink-muted transition-transform duration-[400ms] ease-out group-hover:translate-x-2">
                          {r.line}
                        </span>
                      </span>
                      <span className="flex flex-col items-end gap-2 text-right">
                        <span className="rounded-full border border-line-strong bg-paper/60 px-3 py-1 font-mono text-step--2 text-ink">
                          {r.chip}
                        </span>
                        <span className="font-mono text-step--2 text-ink-muted">{r.meta}</span>
                      </span>
                    </RowShell>
                  </Reveal>
                );
              })}
              <div className="divider-dashed" aria-hidden />
            </ul>

            {/* Phones and tablets: cards */}
            <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:hidden">
              {view === "projects"
                ? PROJECTS.map((p, i) => (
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
                  ))
                : EXPERIENCE.map((e, i) => {
                    const card = (
                      <DashedFrame className="h-full overflow-hidden rounded-[var(--radius-md)]">
                        <ExperienceCard exp={e} index={i} className="h-full" />
                      </DashedFrame>
                    );
                    return (
                      <Reveal as="li" key={e.slug} delay={(i % 2) * 0.05} className="h-full">
                        {e.href ? (
                          <Link href={e.href} className="block h-full">
                            {card}
                          </Link>
                        ) : (
                          card
                        )}
                      </Reveal>
                    );
                  })}
            </ul>
          </motion.div>
        </AnimatePresence>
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
                    key={`${view}-${hovered}`}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28, ease: EASE_OUT }}
                  >
                    {view === "projects" ? (
                      <Cover project={PROJECTS[hovered]} index={hovered} sizes={`${PREVIEW_W}px`} />
                    ) : (
                      <ExperienceCard exp={EXPERIENCE[hovered]} index={hovered} className="absolute inset-0" />
                    )}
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
