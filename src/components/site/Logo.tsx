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
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      {/* Interlocking architectural tenon & mortise joinery mark */}
      <rect
        x="2.5"
        y="2.5"
        width="10"
        height="23"
        rx="2"
        className="fill-foreground"
      />
      <path
        d="M15.5 2.5H23.5C24.6046 2.5 25.5 3.39543 25.5 4.5V9.5C25.5 10.6046 24.6046 11.5 23.5 11.5H15.5V2.5Z"
        className="fill-brand"
      />
      <path
        d="M12.5 11.5H23.5C24.6046 11.5 25.5 12.3954 25.5 13.5V16.5C25.5 17.6046 24.6046 18.5 23.5 18.5H12.5V11.5Z"
        className="fill-foreground opacity-20 dark:opacity-30"
      />
      <rect
        x="15.5"
        y="18.5"
        width="10"
        height="7"
        rx="2"
        className="fill-foreground"
      />
      <rect
        x="9.5"
        y="11.5"
        width="6"
        height="7"
        rx="1"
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
