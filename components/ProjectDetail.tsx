import { ViewTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, projectNumber, type Project } from "@/data/projects";
import Nav from "./Nav";
import Footer from "./Footer";
import Reveal from "./Reveal";
import DashedFrame from "./DashedFrame";
import DotField from "./DotField";
import { tintFor } from "@/data/visual-tints";

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Reveal as="section" className="grid grid-cols-1 gap-4 py-12 md:grid-cols-[12rem_1fr] md:gap-10 md:py-16">
      <h2 className="eyebrow pt-1">{label}</h2>
      <div className="min-w-0">{children}</div>
    </Reveal>
  );
}

export default function ProjectDetail({ project: p }: { project: Project }) {
  const index = PROJECTS.findIndex((x) => x.slug === p.slug);
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const [cover, ...rest] = p.visuals;

  return (
    <>
      <Nav variant="case" />
      <main className="relative">
        {/* Cursor-revealed grid across the whole page, as on the home page */}
        <DotField base={false} />

        {/* Header: title and summary on the left, cover snapshot on the right */}
        <header className="relative overflow-hidden pt-32 pb-12 sm:pt-40">
          <DotField focus="25% 30%" glow={false} />
          <div className="container-site relative">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
              <div>
                <Reveal>
                  <p className="eyebrow">
                    <span className="text-ink">{projectNumber(p.slug)}</span>
                    <span className="mx-2">/</span>
                    {p.kind}
                  </p>
                </Reveal>
                <h1 className="display mt-4 text-[clamp(2.75rem,6.5vw,4.75rem)]">
                  <ViewTransition name={`project-title-${p.slug}`}>
                    <span className="inline-block">{p.title}</span>
                  </ViewTransition>
                </h1>
                <Reveal delay={0.08}>
                  <p className="mt-6 max-w-[34ch] font-serif text-step-2 leading-[1.25]">{p.summary}</p>
                </Reveal>
              </div>

              {cover && (
                <Reveal delay={0.12}>
                  <DashedFrame
                    className="aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)]"
                    radius={16}
                    marks
                  >
                    <div className="absolute inset-0" style={{ background: tintFor(cover.src) }} />
                    <Image
                      src={cover.src}
                      alt={cover.alt}
                      fill
                      priority
                      sizes="(min-width: 1024px) 560px, 100vw"
                      className="object-contain p-4 sm:p-6"
                    />
                  </DashedFrame>
                </Reveal>
              )}
            </div>

            <Reveal delay={0.14}>
              <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-6 font-mono text-step--1 md:grid-cols-[1fr_0.5fr_2fr_1fr]">
                <div>
                  <dt className="text-moss">Role</dt>
                  <dd className="mt-1 text-ink">{p.role}</dd>
                </div>
                <div>
                  <dt className="text-moss">Year</dt>
                  <dd className="mt-1 text-ink">{p.year}</dd>
                </div>
                <div className="col-span-2 md:col-span-1">
                  <dt className="text-moss">Tools</dt>
                  <dd className="mt-1 text-ink">{p.tools.join(", ")}</dd>
                </div>
                {(p.links?.length || p.award) && (
                  <div className="col-span-2 md:col-span-1">
                    <dt className="text-moss">{p.links?.length ? "Links" : "Recognition"}</dt>
                    <dd className="mt-1 flex flex-col gap-1">
                      {p.links?.map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1 text-ink"
                        >
                          <span className="link">{l.label}</span>
                          <ArrowUpRight size={13} className="arrow-nudge" aria-hidden />
                        </a>
                      ))}
                      {p.award && <span className="text-ink-muted">{p.award}</span>}
                    </dd>
                  </div>
                )}
              </dl>
            </Reveal>
          </div>
        </header>

        <div className="container-site relative">
          <div className="mt-8">
            <Section label="The problem">
              <p className="measure text-step-1 leading-[1.5] text-ink">{p.problem}</p>
            </Section>
            <hr className="divider-dashed" />

            <Section label="What I built">
              <ol className="measure space-y-5">
                {p.built.map((b, i) => (
                  <li key={i} className="grid grid-cols-[2.25rem_1fr] gap-2">
                    <span className="pt-0.5 font-mono text-step--1 text-moss">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-ink">{b}</span>
                  </li>
                ))}
              </ol>
            </Section>
            <hr className="divider-dashed" />

            {p.features && (
              <>
                <Section label="Under the hood">
                  <dl className="measure space-y-6">
                    {p.features.map((f) => (
                      <div key={f.title}>
                        <dt className="font-serif text-step-1 text-ink">{f.title}</dt>
                        <dd className="mt-1.5 text-ink-muted">{f.text}</dd>
                      </div>
                    ))}
                  </dl>
                  {p.stackNote && (
                    <p className="measure mt-8 font-mono text-step--1 leading-relaxed text-ink-muted">{p.stackNote}</p>
                  )}
                </Section>
                <hr className="divider-dashed" />
              </>
            )}

            {p.deepDive && (
              <>
                <Section label={p.deepDive.title}>
                  <div className="measure space-y-4 text-ink-muted">
                    {p.deepDive.paragraphs.map((para, i) => (
                      <p key={i} className={i === 0 ? "text-step-1 text-ink" : ""}>
                        {para}
                      </p>
                    ))}
                  </div>
                </Section>
                <hr className="divider-dashed" />
              </>
            )}

            <Section label="Results">
              {p.stats && (
                <dl
                  className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-md)] bg-line sm:[grid-template-columns:repeat(var(--stat-cols),minmax(0,1fr))]"
                  style={{ "--stat-cols": p.stats.length } as React.CSSProperties}
                >
                  {p.stats.map((s) => (
                    <div key={s.label} className="bg-paper p-4 sm:p-5">
                      <dt className="sr-only">{s.label}</dt>
                      <dd>
                        <span className="block font-serif text-step-4 leading-none tracking-[-0.02em] text-ink">
                          {s.value}
                        </span>
                        <span className="mt-2 block text-step--1 leading-snug text-ink-muted" aria-hidden>
                          {s.label}
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
              <ul className={`measure space-y-3 ${p.stats ? "mt-8" : ""}`}>
                {p.results.map((r, i) => (
                  <li key={i} className="flex gap-3 text-ink">
                    <span className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-rose-ink" aria-hidden />
                    {r}
                  </li>
                ))}
              </ul>
            </Section>

            {rest.length > 0 && (
              <>
                <hr className="divider-dashed" />
                <Section label="Visuals">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {rest.map((v) => (
                      <figure key={v.src}>
                        <DashedFrame className="aspect-[16/10] overflow-hidden rounded-[var(--radius-md)]">
                          <div className="absolute inset-0" style={{ background: tintFor(v.src) }} />
                          {/* Described by the figcaption below */}
                          <Image
                            src={v.src}
                            alt=""
                            fill
                            sizes="(min-width: 768px) 440px, 100vw"
                            className="object-contain p-3"
                          />
                        </DashedFrame>
                        <figcaption className="mt-2 text-step--1 text-ink-muted">{v.alt}</figcaption>
                      </figure>
                    ))}
                  </div>
                </Section>
              </>
            )}

            {p.team && (
              <p className="pb-4 font-mono text-step--1 text-ink-muted">Built with {p.team.join(", ")}</p>
            )}
          </div>

          {/* Next project */}
          <hr className="divider-dashed mt-12" />
          <Link href={`/work/${next.slug}`} className="group flex items-end justify-between gap-6 py-14">
            <span>
              <span className="eyebrow block">Next project</span>
              <span className="display mt-3 block text-step-4 transition-transform duration-300 ease-out group-hover:translate-x-1">
                {next.title}
              </span>
            </span>
            <ArrowRight size={28} className="arrow-slide mb-2 shrink-0 text-rose-ink" aria-hidden />
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
