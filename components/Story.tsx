"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import DashedFrame, { RegistrationMarks } from "./DashedFrame";
import Reveal from "./Reveal";
import { EASE_OUT } from "./animations";
import PhotoPlaceholder from "./PhotoPlaceholder";
import { useOpenToLabel } from "@/lib/useOpenToLabel";
import { NOW_PHOTO, type Photo } from "@/data/site";

type Chapter = {
  label: string;
  /** null shows a soft placeholder until the photo is added. */
  image: Photo;
  caption: string;
};

const CHAPTERS: Chapter[] = [
  {
    label: "Who I am",
    image: { src: "/me/matcha.jpg", alt: "Nicole sipping an iced matcha at a cafe.", position: "50% 30%" },
    caption: "Berkeley, California",
  },
  {
    label: "Right now",
    image: NOW_PHOTO,
    caption: "At Zoox",
  },
  {
    label: "What's next",
    image: {
      src: "/me/friends-portrait.jpg",
      alt: "Nicole with two friends, arms around each other in front of a redwood on a sunny day.",
      position: "50% 40%",
    },
    caption: "Berkeley, with friends",
  },
];

/**
 * Sticky scroll story. On large screens with motion allowed, the image
 * column pins while the three chapters scroll past; the pinned image,
 * caption and progress rail follow the active chapter. On phones and with
 * reduced motion it is a plain stacked layout.
 */
export default function Story({ initialLabel }: { initialLabel: string }) {
  const listRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [hi, setHi] = useState(false);
  const season = useOpenToLabel(initialLabel);

  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 55%", "end 55%"] });
  const rail = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setActive(Math.min(CHAPTERS.length - 1, Math.max(0, Math.floor(p * CHAPTERS.length))));
  });

  const chapterBody = [
    <>
      <p>
        I&apos;m a Data Science and Economics student at UC Berkeley, graduating in May 2028. What keeps
        pulling me in is how differently data drives decisions from one field to the next: which
        driving scenarios a robotaxi still needs to see, where a research division&apos;s funding goes,
        how people respond to an economic policy.
      </p>
      <p>
        I like starting from the people on the other end. Before I build anything I ask what would
        actually make their work easier, and I work backward from there. It&apos;s why my projects tend to
        cite their sources and explain their numbers: the people deciding should be able to trust what
        they&apos;re looking at.
      </p>
    </>,
    <>
      <p>
        I&apos;m a data analyst at Zoox, building PySpark and SQL pipelines over vehicle sensor logs that
        measure how much highway driving the fleet has covered for robotaxi validation, and turning fleet
        data into dashboards the team uses to decide what to collect next.
      </p>
      <p>
        Off the clock I&apos;m whisking a lot of matcha and trying to finish a crochet sweater instead of
        abandoning it at the sleeves.
      </p>
    </>,
    <>
      <p>
        I&apos;m looking for {season} internships in AI engineering, data engineering, software engineering or product management, on teams
        that ship things real people use.
      </p>
      <p>
        If that sounds like your team, <a href="#contact" className="link-inline">say hi</a> or grab my{" "}
        <a href="/Nicole_Wang_Resume.pdf" download className="link-inline">resume</a>.
      </p>
    </>,
  ];

  const titles = ["Data, across disciplines.", "Zoox.", `Looking for ${season} roles.`];

  return (
    <section id="about" className="pb-[var(--section-gap)]">
      <div className="container-site">
        {/* The work list above already ends on a dashed rule. */}
        <div className="grid grid-cols-1 gap-12 lg:motion-safe:grid-cols-[5fr_6fr] lg:motion-safe:gap-20">
          {/* Pinned column */}
          <div className="lg:motion-safe:sticky lg:motion-safe:top-28 lg:motion-safe:h-fit">
            <Reveal>
              <p className="eyebrow">About</p>
              <h2 className="display mt-3 text-step-5">Hi, I&apos;m Nicole.</h2>
            </Reveal>

            <Reveal delay={0.08} className="mt-10 max-w-[420px]">
              <div
                className="relative"
                onPointerEnter={(e) => e.pointerType === "mouse" && setHi(true)}
                onPointerLeave={() => setHi(false)}
                onClick={() => setHi((v) => !v)}
              >
                <DashedFrame className="aspect-[4/5] overflow-hidden rounded-[var(--radius-md)] bg-wash" radius={10}>
                  {CHAPTERS.map((c, i) => (
                    <motion.div
                      key={c.label}
                      className={`absolute inset-0 ${i === 0 ? "" : "hidden lg:motion-safe:block"}`}
                      initial={false}
                      animate={{ opacity: active === i ? 1 : 0, scale: active === i ? 1 : 1.03 }}
                      transition={{ duration: 0.4, ease: EASE_OUT }}
                    >
                      {c.image ? (
                        <Image
                          src={c.image.src}
                          alt={i === 0 || active === i ? c.image.alt : ""}
                          fill
                          sizes="(min-width: 1024px) 420px, 90vw"
                          className="object-cover"
                          style={{ objectPosition: c.image.position ?? "50% 0%" }}
                          priority={i === 0}
                        />
                      ) : (
                        <PhotoPlaceholder label="Photo for Right now" hint="Set NOW_PHOTO in data/site.ts" />
                      )}
                    </motion.div>
                  ))}
                </DashedFrame>
                <RegistrationMarks />
                {/* Small delight: a hello note on the portrait */}
                <AnimatePresence>
                  {hi && active === 0 && (
                    <motion.span
                      aria-hidden
                      className="absolute -right-3 top-8 rounded-full bg-paper px-3 py-1 font-serif text-step-1 italic text-rose-ink shadow-[var(--shadow-lift)]"
                      initial={{ opacity: 0, y: 6, rotate: -2 }}
                      animate={{ opacity: 1, y: 0, rotate: -6 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.25, ease: EASE_OUT }}
                    >
                      hi :)
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>

              {/* Caption and progress rail, pinned layout only */}
              <div className="mt-5 hidden items-center gap-4 font-mono text-step--2 text-moss lg:motion-safe:flex">
                <span className="tabular-nums text-ink">{String(active + 1).padStart(2, "0")}</span>
                <div className="relative h-px flex-1">
                  <div className="divider-dashed absolute inset-0" />
                  <motion.div className="absolute inset-0 origin-left bg-rose-ink" style={{ scaleX: rail }} />
                  {CHAPTERS.map((_, i) => (
                    <span
                      key={i}
                      className={`absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-colors duration-300 ${
                        i <= active ? "border-rose-ink bg-rose-ink" : "border-line-strong bg-paper"
                      }`}
                      style={{ left: `${(i / (CHAPTERS.length - 1)) * 100}%` }}
                    />
                  ))}
                </div>
                <span className="relative w-44 overflow-hidden text-right">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={active}
                      className="block truncate"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: EASE_OUT }}
                    >
                      {CHAPTERS[active].caption}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </div>
            </Reveal>
          </div>

          {/* Scrolling chapters */}
          <div ref={listRef}>
            {CHAPTERS.map((c, i) => (
              <article
                key={c.label}
                className={`flex flex-col justify-center py-8 transition-opacity duration-500 ease-out lg:motion-safe:min-h-[72vh] lg:motion-safe:py-0 ${
                  active === i ? "" : "lg:motion-safe:opacity-40"
                }`}
              >
                {i > 0 && <div className="divider-dashed mb-8 lg:motion-safe:hidden" aria-hidden />}
                <Reveal>
                  <p className="eyebrow">
                    <span className="text-ink">{String(i + 1).padStart(2, "0")}</span>
                    <span className="mx-2">/</span>
                    {c.label}
                  </p>
                  <h3 className="display mt-4 text-step-4">{titles[i]}</h3>
                  <div className="measure mt-5 space-y-4 text-ink-muted [&_a]:text-ink">{chapterBody[i]}</div>
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
