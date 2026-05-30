import { useRef, useState } from "react";
import type { MouseEvent } from "react";
import { cn } from "@/lib/utils";

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  glowSize?: number;
}

/**
 * A card with a soft radial blue glow that follows the cursor.
 * Light-theme friendly.
 */
export function GlowCard({
  children,
  className,
  glowColor = "hsl(196 82% 43%)",
  glowSize = 260,
}: GlowCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: -999, y: -999, visible: false });

  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top, visible: true });
  };

  const onMouseLeave = () => setPos((p) => ({ ...p, visible: false }));

  const outerSize = glowSize * 2;
  const innerSize = glowSize * 0.55;
  const color = glowColor.replace(")", "");

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={cn(
        "relative bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm",
        "hover:shadow-md hover:border-[hsl(196_82%_43%/0.4)] transition-all duration-300",
        className
      )}
    >
      {/* Outer diffuse glow */}
      <div
        aria-hidden
        className="absolute pointer-events-none rounded-full transition-opacity duration-200"
        style={{
          width: outerSize,
          height: outerSize,
          left: pos.x - outerSize / 2,
          top: pos.y - outerSize / 2,
          background: `radial-gradient(circle, ${color} / 0.18) 0%, ${color} / 0.07) 40%, transparent 72%)`,
          opacity: pos.visible ? 1 : 0,
        }}
      />
      {/* Tight bright core */}
      <div
        aria-hidden
        className="absolute pointer-events-none rounded-full transition-opacity duration-200"
        style={{
          width: innerSize,
          height: innerSize,
          left: pos.x - innerSize / 2,
          top: pos.y - innerSize / 2,
          background: `radial-gradient(circle, ${color} / 0.45) 0%, ${color} / 0.2) 50%, transparent 80%)`,
          opacity: pos.visible ? 1 : 0,
        }}
      />
      {children}
    </div>
  );
}
