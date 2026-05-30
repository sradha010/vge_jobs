import { cn } from "@/lib/utils";

interface MovingBorderProps {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  duration?: number;
  borderRadius?: string;
  active?: boolean;
}

/**
 * Card with a rotating VGE-blue conic-gradient border.
 * Uses overflow-hidden + oversized inner div — no @property needed.
 */
export function MovingBorder({
  children,
  className,
  containerClassName,
  duration = 5,
  borderRadius = "24px",
  active = true,
}: MovingBorderProps) {
  return (
    <div
      className={cn("relative overflow-hidden", containerClassName)}
      style={{ borderRadius }}
    >
      {/* Rotating gradient layer */}
      {active && (
        <div
          aria-hidden
          className="absolute inset-[-120%] pointer-events-none"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 20%, hsl(196,82%,55%) 40%, hsl(210,80%,60%) 60%, transparent 80%)",
            animation: `spin ${duration}s linear infinite`,
          }}
        />
      )}

      {/* Inner surface — 1 px inset creates the visible border */}
      <div
        className={cn("relative m-[1px] bg-white", className)}
        style={{ borderRadius: `calc(${borderRadius} - 1px)` }}
      >
        {children}
      </div>
    </div>
  );
}
