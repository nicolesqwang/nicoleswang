/**
 * Dashed SVG outline drawn over its children, with optional crosshair
 * registration marks on the corners. Inside a `.group`, `marching` makes
 * the dashes travel on hover.
 */
export default function DashedFrame({
  children,
  className = "",
  marks = false,
  marching = false,
  radius = 10,
}: {
  children?: React.ReactNode;
  className?: string;
  marks?: boolean;
  marching?: boolean;
  radius?: number;
}) {
  return (
    <div className={`relative ${className}`}>
      {children}
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      >
        <rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          rx={radius}
          className={`dash-frame-rect ${marching ? "marching" : ""}`}
        />
      </svg>
      {marks && <RegistrationMarks />}
    </div>
  );
}

export function RegistrationMarks({ offset = 10 }: { offset?: number }) {
  const corners = [
    { top: -offset, left: -offset },
    { top: -offset, right: -offset },
    { bottom: -offset, left: -offset },
    { bottom: -offset, right: -offset },
  ];
  return (
    <>
      {corners.map((pos, i) => (
        <svg
          key={i}
          aria-hidden
          width="13"
          height="13"
          viewBox="0 0 13 13"
          className="pointer-events-none absolute text-moss"
          style={{ ...pos }}
        >
          <path d="M6.5 0v13M0 6.5h13" stroke="currentColor" strokeWidth="1" />
          <circle cx="6.5" cy="6.5" r="2.5" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
      ))}
    </>
  );
}
