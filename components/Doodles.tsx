// Hand-drawn dashed botanicals. Stroke uses currentColor so color comes
// from a token class (text-moss, text-rose, ...).
type DoodleProps = { size?: number; className?: string };

export function SeedlingDoodle({ size = 56, className }: DoodleProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-hidden>
      <path d="M50 94 C 50 70, 50 52, 50 40" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeDasharray="3 3.2" />
      <path d="M50 56 C 36 54, 24 44, 20 28 C 38 28, 49 38, 50 56 Z" stroke="currentColor" strokeWidth={2.6} strokeDasharray="2.6 2.6" />
      <path d="M50 46 C 62 44, 74 35, 79 20 C 62 21, 51 30, 50 46 Z" stroke="currentColor" strokeWidth={2.6} strokeDasharray="2.6 2.6" />
    </svg>
  );
}

export function FlowerDoodle({ size = 48, className }: DoodleProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <ellipse
          key={i}
          cx={50}
          cy={26}
          rx={13}
          ry={20}
          stroke="currentColor"
          strokeWidth={2.6}
          strokeDasharray="2.8 2.6"
          transform={`rotate(${i * 72} 50 50)`}
        />
      ))}
      <circle cx={50} cy={50} r={7} stroke="currentColor" strokeWidth={2.2} strokeDasharray="1.4 2.2" />
    </svg>
  );
}
