"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { HOBBY_CARDS, HOBBY_INTRO, type HobbyCard, type HobbyTag } from "@/data/hobbies";
import DotField from "./DotField";
import Reveal from "./Reveal";
import SoftWash from "./SoftWash";
import { FlowerDoodle } from "./Doodles";

const TILTS = [-2.5, 1.8, -1.2, 2.4, -2, 1.2];

const TAG_TINT: Record<HobbyTag, string> = {
  Painting: "bg-blush",
  Video: "bg-chartreuse",
  Hiking: "bg-wash",
  Eating: "bg-butter",
};

function Card({ card, index }: { card: HobbyCard; index: number }) {
  const tilt = TILTS[index % TILTS.length];
  const tall = card.orientation === "portrait";

  const body = (
    <figure
      className="group/card relative w-[240px] shrink-0 snap-start rounded-[var(--radius-md)] bg-paper p-2.5 pb-4 shadow-[0_1px_0_var(--line),0_12px_28px_-20px_color-mix(in_oklab,var(--ink)_55%,transparent)] transition-[transform,box-shadow] duration-300 ease-out hover:shadow-[var(--shadow-lift)] focus-within:shadow-[var(--shadow-lift)] motion-safe:[transform:rotate(var(--tilt))] motion-safe:hover:[transform:rotate(0deg)_translateY(-6px)] motion-safe:focus-within:[transform:rotate(0deg)_translateY(-6px)] motion-safe:group-focus-visible:[transform:rotate(0deg)_translateY(-6px)] sm:w-[260px]"
      style={{ "--tilt": `${tilt}deg` } as React.CSSProperties}
    >
      <div className={`relative overflow-hidden rounded-[6px] bg-wash ${tall ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
        <Image
          src={card.src}
          alt={card.alt}
          fill
          sizes="260px"
          className="object-cover"
          draggable={false}
        />
      </div>
      <figcaption className="mt-3 px-1">
        <span className="inline-flex items-center gap-1.5 font-mono text-step--2 text-ink-muted">
          <span className={`h-2 w-2 rounded-full ${TAG_TINT[card.tag]} shadow-[inset_0_0_0_1px_var(--line-strong)]`} aria-hidden />
          {card.tag}
          {card.href && <ArrowUpRight size={12} className="arrow-nudge" aria-hidden />}
        </span>
        <span className="mt-1.5 block text-step--1 leading-snug text-ink">{card.caption}</span>
        {card.beli && (
          <span className="mt-2 inline-flex items-center gap-2 text-step--2 text-ink-muted">
            <span className="rounded-full border-[1.5px] border-ink px-2 pb-px font-serif text-[0.95rem] font-semibold italic leading-tight tracking-[-0.01em] text-ink">
              beli
            </span>
            <span className="font-mono">@{card.beli}</span>
          </span>
        )}
      </figcaption>
    </figure>
  );

  if (card.href) {
    return (
      <a
        href={card.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group block shrink-0 rounded-[var(--radius-md)]"
        draggable={false}
      >
        {body}
        <span className="sr-only">(opens on YouTube)</span>
      </a>
    );
  }
  return body;
}

export default function Hobbies() {
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: 0 });
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const update = () =>
      setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    // Start in the middle of the row so there's something to find in both directions.
    el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Mouse drag-to-scroll. Touch and trackpads use native scrolling.
  function onPointerDown(e: React.PointerEvent) {
    if (e.pointerType !== "mouse" || !trackRef.current) return;
    drag.current = { active: true, startX: e.clientX, startScroll: trackRef.current.scrollLeft, moved: 0 };
    trackRef.current.style.scrollSnapType = "none";
  }
  function onPointerMove(e: React.PointerEvent) {
    const d = drag.current;
    if (!d.active || !trackRef.current) return;
    const dx = e.clientX - d.startX;
    d.moved = Math.max(d.moved, Math.abs(dx));
    trackRef.current.scrollLeft = d.startScroll - dx;
  }
  function endDrag() {
    if (!trackRef.current) return;
    drag.current.active = false;
    trackRef.current.style.scrollSnapType = "";
  }
  function onClickCapture(e: React.MouseEvent) {
    // A drag shouldn't also open a link.
    if (drag.current.moved > 6) {
      e.preventDefault();
      e.stopPropagation();
    }
    drag.current.moved = 0;
  }

  function step(dir: 1 | -1) {
    trackRef.current?.scrollBy({ left: dir * 280, behavior: "smooth" });
  }

  return (
    <section id="hobbies" className="relative isolate overflow-hidden pb-[var(--section-gap)]">
      <SoftWash preset="hobbies" />
      <div className="container-site">
        <hr className="divider-dashed mb-[var(--section-gap)]" />
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal className="relative">
            <FlowerDoodle size={40} className="draw-in absolute -top-12 left-40 text-rose-ink/60 sm:left-56" />
            <p className="eyebrow">Off the clock</p>
            <h2 className="display mt-3 text-step-5">Hobbies</h2>
            <p className="measure mt-5 max-w-[52ch] text-ink-muted">{HOBBY_INTRO}</p>
          </Reveal>
          <div className="hidden gap-2 md:flex">
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={edges.start}
              aria-label="Scroll photos left"
              className="btn btn-ghost h-10 w-10 justify-center p-0 disabled:pointer-events-none disabled:opacity-35"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={edges.end}
              aria-label="Scroll photos right"
              className="btn btn-ghost h-10 w-10 justify-center p-0 disabled:pointer-events-none disabled:opacity-35"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="relative mt-6">
        <DotField focus="50% 50%" />
        <div
          ref={trackRef}
          role="region"
          aria-label="Hobby photos, scroll sideways"
          tabIndex={0}
          className="no-scrollbar relative flex cursor-grab snap-x snap-mandatory items-start gap-6 overflow-x-auto py-10 active:cursor-grabbing"
          style={{
            paddingInline: "max(var(--gutter), calc((100vw - var(--container)) / 2))",
            scrollPaddingInline: "max(var(--gutter), calc((100vw - var(--container)) / 2))",
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          onClickCapture={onClickCapture}
        >
          {HOBBY_CARDS.map((card, i) => (
            <Card key={card.src} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
