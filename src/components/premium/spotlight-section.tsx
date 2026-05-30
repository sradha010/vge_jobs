import { useRef, useState } from "react";
import type { MouseEvent } from "react";
import { cn } from "@/lib/utils";

interface SpotlightSectionProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  spotlightSize?: number;
}

/**
 * Full-section wrapper that adds a large radial spotlight following the cursor.
 */
export function SpotlightSection({
  children,
  className,
  spotlightColor = "oklch(0.82 0.18 210)",
  spotlightSize = 700,
}: SpotlightSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      className={cn("relative overflow-hidden", className)}
    >
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none transition-all duration-75"
        style={{
          background: `radial-gradient(${spotlightSize}px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}35, transparent 65%)`,
        }}
      />
      {children}
    </div>
  );
}
