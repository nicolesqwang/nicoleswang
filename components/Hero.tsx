import Image from "next/image";
import { ArrowDown, Download } from "lucide-react";
import DotField from "./DotField";
import Reveal from "./Reveal";
import StatusBadge from "./StatusBadge";
import MagneticButton from "./MagneticButton";
import { HeroBlobs } from "./SoftWash";
import PhotoPlaceholder from "./PhotoPlaceholder";
import { RegistrationMarks } from "./DashedFrame";
import { SeedlingDoodle } from "./Doodles";
import { getOpenToLabel } from "@/lib/season";
import { HERO_PHOTO } from "@/data/site";

const SPEC = [
  { k: "Currently", v: "Data Analyst, Zoox" },
  { k: "Studying", v: "Data Science and Economics, UC Berkeley" },
  { k: "Graduating", v: "May 2028" },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20">
      <HeroBlobs />
      <DotField focus="70% 35%" />

      <div className="container-site relative grid grid-cols-1 items-center gap-14 md:grid-cols-[1.3fr_1fr] md:gap-12 lg:gap-20">
        <div>
          <Reveal>
            <StatusBadge initial={getOpenToLabel()} />
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="display mt-7 text-display">
              Nicole <em className="text-moss">Wang</em>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-5 max-w-[24ch] font-serif text-step-3 leading-[1.15] tracking-[-0.01em] sm:text-step-4">
              I like seeing how data <em className="text-rose-ink">drives the decisions</em> behind real work.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="measure mt-6 max-w-[54ch] text-ink-muted">
              Hi, I&apos;m Nicole! I&apos;m currently working at Zoox as a data analyst and a student at UC Berkeley; feel free to explore my page and{" "}
              <a href="#contact" className="link-inline text-ink">
                reach out
              </a>{" "}
              if you&apos;d like to chat!
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <MagneticButton href="#work" className="btn btn-primary group">
                See the work
                <ArrowDown size={16} className="transition-transform duration-300 ease-out group-hover:translate-y-0.5" />
              </MagneticButton>
              <a href="/Nicole_Wang_Resume.pdf" download className="btn btn-ghost bg-paper/60 backdrop-blur-sm">
                <Download size={16} />
                Resume
              </a>
            </div>
          </Reveal>
        </div>

        {/* Photo */}
        <Reveal delay={0.15} className="relative mx-auto w-full max-w-[380px] md:mx-0 md:justify-self-end">
          <SeedlingDoodle size={46} className="draw-in absolute -top-14 -left-4 text-moss/70" />
          <div className="relative rotate-[1.5deg] transition-transform duration-500 ease-out hover:rotate-0">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] bg-paper shadow-[var(--shadow-lift)]">
              {HERO_PHOTO ? (
                <Image
                  src={HERO_PHOTO.src}
                  alt={HERO_PHOTO.alt}
                  fill
                  priority
                  sizes="(min-width: 768px) 380px, 90vw"
                  className="object-cover"
                  style={{ objectPosition: HERO_PHOTO.position ?? "50% 30%" }}
                />
              ) : (
                <PhotoPlaceholder label="Your photo here" hint="Set HERO_PHOTO in data/site.ts" />
              )}
            </div>
            <RegistrationMarks />
          </div>
        </Reveal>
      </div>

      {/* Spec strip */}
      <div className="container-site relative mt-16">
        <Reveal delay={0.25}>
          <dl className="rule-dashed-top grid grid-cols-1 gap-x-8 pt-5 font-mono text-step--1 sm:grid-cols-3">
            {SPEC.map((row) => (
              <div key={row.k} className="flex items-baseline justify-between gap-4 py-2 lg:block">
                <dt className="text-moss">{row.k}</dt>
                <dd className="text-right text-ink lg:mt-1 lg:text-left">{row.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
