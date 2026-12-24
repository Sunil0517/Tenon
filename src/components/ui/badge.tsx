import * as React from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "brand" | "secondary" | "outline" | "mono";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-primary text-primary-foreground",
  brand: "bg-brand/10 text-brand border border-brand/25",
  secondary: "bg-secondary text-secondary-foreground border border-border/60",
  outline: "border border-border bg-card text-muted-foreground",
  mono: "border border-border bg-muted/60 font-mono text-[11px] text-muted-foreground",
};

export function Badge({ className, variant = "secondary", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap transition-colors",
        variantClasses[variant],
        className
      )}
      {...props}
    />
  );
}
