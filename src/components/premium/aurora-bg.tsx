import { cn } from "@/lib/utils";

/**
 * AuroraBg — Light theme version.
 * Very subtle blue/sky tinted orbs — no heavy dark blobs.
 */
export function AuroraBg({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      {/* Soft blue orb top-left */}
      <div
        aria-hidden
        className="absolute -top-32 -left-24 w-[480px] h-[480px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, hsl(196 82% 43% / 0.1) 0%, transparent 70%)",
        }}
      />
      {/* Soft sky orb top-right */}
      <div
        aria-hidden
        className="absolute -top-16 right-[-80px] w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, hsl(210 80% 55% / 0.07) 0%, transparent 70%)",
        }}
      />
      {children}
    </div>
  );
}
