"use client";

import { useOpenToLabel } from "@/lib/useOpenToLabel";

/**
 * "Open to spring/summer 2027 roles" with a softly pulsing dot. The label
 * is recomputed in the browser so a statically built page never goes stale.
 */
export default function StatusBadge({ initial }: { initial: string }) {
  const label = useOpenToLabel(initial);

  return (
    <p className="inline-flex items-center gap-2.5 rounded-full py-1.5 pl-3 pr-3.5 font-mono text-step--2 text-ink-muted shadow-[inset_0_0_0_1px_var(--line)]">
      <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-rose-ink" aria-hidden />
      Open to {label} roles
    </p>
  );
}
