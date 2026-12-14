import { ImageIcon } from "lucide-react";

/** Soft gradient stand-in for a photo that hasn't been added yet. */
export default function PhotoPlaceholder({ label, hint }: { label: string; hint?: string }) {
  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center"
      style={{
        background:
          "radial-gradient(120% 80% at 20% 10%, var(--chartreuse), transparent 60%), radial-gradient(100% 80% at 90% 100%, var(--blush), transparent 60%), var(--butter)",
      }}
    >
      <span className="grid h-12 w-12 place-items-center rounded-full bg-paper/70 text-moss">
        <ImageIcon size={20} aria-hidden />
      </span>
      <span className="font-serif text-step-1 text-ink">{label}</span>
      {hint && <span className="font-mono text-step--2 text-ink-muted">{hint}</span>}
    </div>
  );
}
