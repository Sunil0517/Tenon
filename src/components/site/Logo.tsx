import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: number;
}

export function LogoMark({ className, size = 24 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      {/* Geometric "T" Joinery Block mark */}
      <rect
        x="6"
        y="7"
        width="20"
        height="6"
        rx="1.8"
        className="fill-foreground"
      />
      <rect
        x="12"
        y="15"
        width="6"
        height="10"
        rx="1.8"
        className="fill-foreground"
      />
      <rect
        x="20"
        y="15"
        width="6"
        height="10"
        rx="1.8"
        className="fill-brand"
      />
    </svg>
  );
}

export function Logo({ className, showWordmark = true, size = 24 }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark size={size} />
      {showWordmark ? (
        <span className="flex items-baseline gap-1 tracking-tight">
          <span className="text-[15px] font-semibold text-foreground">Tenon</span>
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            UI
          </span>
        </span>
      ) : null}
    </span>
  );
}
