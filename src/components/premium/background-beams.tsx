/**
 * BackgroundBeams — simplified for light theme.
 * Renders subtle diagonal lines; no heavy Framer Motion SVG animation.
 */
export function BackgroundBeams({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
    >
      <svg
        className="absolute inset-0 w-full h-full opacity-40"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="bbg-light" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="transparent" />
            <stop offset="40%"  stopColor="hsl(196,82%,60%)" stopOpacity="0.18" />
            <stop offset="60%"  stopColor="hsl(210,80%,55%)" stopOpacity="0.12" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
        {Array.from({ length: 14 }, (_, i) => {
          const x1 = (i / 13) * 1500 - 30;
          return (
            <line
              key={i}
              x1={x1}
              y1={-50}
              x2={x1 - 180}
              y2={950}
              stroke="url(#bbg-light)"
              strokeWidth="0.8"
              opacity={0.4 + (i % 3) * 0.15}
            />
          );
        })}
      </svg>
    </div>
  );
}
