"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "./Icons";
import Reveal from "./Reveal";
import SoftWash from "./SoftWash";
import { EASE_OUT } from "./animations";

const EMAIL = "nicoleswang@berkeley.edu";

const SOCIALS = [
  { label: "LinkedIn", href: "https://linkedin.com/in/nicoleswang", Icon: LinkedInIcon },
  { label: "GitHub", href: "https://github.com/nicolesqwang", Icon: GitHubIcon },
  { label: "Instagram", href: "https://instagram.com/nicoleswang", Icon: InstagramIcon },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked: fall back to the mail client.
      window.location.href = `mailto:${EMAIL}`;
    }
  }

  return (
    <section id="contact" className="relative isolate overflow-hidden pb-16">
      <SoftWash preset="contact" />
      <div className="container-site">
        <hr className="divider-dashed mb-[var(--section-gap)]" />
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2 className="display mt-3 text-step-5">Say hi.</h2>
          <p className="measure mt-5 text-ink-muted">
            Email is best. I&apos;m always happy to talk about roles, projects, or how I could help with what you&apos;re working on.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-10">
          <button
            type="button"
            onClick={copy}
            className="group relative flex max-w-full flex-wrap items-center gap-x-4 gap-y-2 text-left"
            aria-label={`Copy email address ${EMAIL}`}
          >
            <span className="link break-all font-serif text-[clamp(1.75rem,6vw,4.05rem)] leading-[1.1] tracking-[-0.02em] text-ink">
              {EMAIL}
            </span>
            <span className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 font-mono text-step--2 text-ink-muted shadow-[inset_0_0_0_1px_var(--line-strong)] transition-colors group-hover:text-ink">
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <motion.span
                    key="copied"
                    className="inline-flex items-center gap-1.5 text-rose-ink"
                    initial={{ opacity: 0, y: 6, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                  >
                    <Check size={14} strokeWidth={2.4} />
                    Copied
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    className="inline-flex items-center gap-1.5"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                  >
                    <Copy size={14} />
                    Copy
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
          </button>
          <span className="sr-only" role="status" aria-live="polite">
            {copied ? "Email address copied" : ""}
          </span>
        </Reveal>

        <Reveal delay={0.14}>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
            {SOCIALS.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 py-1 text-ink"
                >
                  <Icon size={17} className="text-moss transition-colors group-hover:text-ink" />
                  <span className="link">{label}</span>
                  <ArrowUpRight size={14} className="arrow-nudge text-ink-muted" aria-hidden />
                </a>
              </li>
            ))}
            <li>
              <a href="/Nicole_Wang_Resume.pdf" download className="group inline-flex items-center gap-2 py-1 text-ink">
                <span className="link">Resume</span>
                <span className="font-mono text-step--2 text-ink-muted">PDF</span>
              </a>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
