"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Logo from "./Logo";

const SECTIONS = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "hobbies", label: "Hobbies" },
  { id: "contact", label: "Contact" },
];

/**
 * Sticky top bar. Condenses and blurs once the page scrolls. On the home
 * page it tracks the section in view and marks it with an accent dot; on
 * case studies it shows a link back to the work index instead.
 */
export default function Nav({ variant = "home" }: { variant?: "home" | "case" }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (variant !== "home") return;
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => observer.observe(el));
    const onTop = () => {
      if (window.scrollY < window.innerHeight * 0.4) setActive(null);
    };
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, [variant]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-[background-color,padding,backdrop-filter] duration-300 ease-out"
      style={{
        backgroundColor: scrolled ? "color-mix(in oklab, var(--paper) 82%, transparent)" : "transparent",
        backdropFilter: scrolled ? "blur(12px) saturate(1.2)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(12px) saturate(1.2)" : "none",
      }}
    >
      <div
        className={`container-site flex items-center justify-between transition-[padding] duration-300 ease-out ${
          scrolled ? "py-3" : "py-5 sm:py-6"
        }`}
      >
        <Link href="/" className="group -m-2 p-2 text-ink" aria-label="Nicole Wang, home">
          <Logo size={scrolled ? 22 : 26} />
        </Link>

        {variant === "home" ? (
          <nav aria-label="Sections">
            <ul className="flex items-center gap-4 sm:gap-7">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="relative flex items-center py-2 text-step--1 text-ink-muted transition-colors hover:text-ink aria-[current=true]:text-ink"
                    aria-current={active === s.id ? "true" : undefined}
                  >
                    {active === s.id && (
                      <motion.span
                        layoutId="nav-dot"
                        className="absolute -left-2.5 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-rose-ink"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : (
          <Link
            href="/#work"
            className="group inline-flex items-center gap-1.5 py-2 text-step--1 text-ink-muted transition-colors hover:text-ink"
          >
            <ArrowLeft size={15} className="transition-transform duration-300 ease-out group-hover:-translate-x-0.5" />
            All work
          </Link>
        )}
      </div>
      <div
        className="divider-dashed transition-opacity duration-300"
        style={{ opacity: scrolled ? 1 : 0 }}
        aria-hidden
      />
    </header>
  );
}
