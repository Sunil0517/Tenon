import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "default" | "brand" | "secondary" | "outline" | "ghost" | "destructive";
type ButtonSize = "sm" | "md" | "lg" | "icon";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  default:
    "bg-primary text-primary-foreground shadow-xs hover:opacity-90 focus-visible:ring-ring",
  brand:
    "bg-brand text-brand-foreground shadow-xs hover:opacity-92 focus-visible:ring-ring",
  secondary:
    "bg-secondary text-secondary-foreground hover:bg-accent border border-transparent focus-visible:ring-ring",
  outline:
    "border border-border bg-card text-foreground hover:bg-accent hover:text-accent-foreground focus-visible:ring-ring",
  ghost:
    "text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:ring-ring",
  destructive:
    "bg-destructive text-destructive-foreground hover:opacity-90 focus-visible:ring-destructive",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-8 rounded-md px-3 text-xs gap-1.5",
  md: "h-9 rounded-md px-4 text-sm gap-2",
  lg: "h-11 rounded-lg px-5 text-sm gap-2",
  icon: "h-9 w-9 rounded-md",
};

export function buttonClassName({
  variant = "default",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(
    "inline-flex shrink-0 items-center justify-center whitespace-nowrap font-medium transition-colors select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
    variantClasses[variant],
    sizeClasses[size],
    className
  );
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "md", type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={buttonClassName({ variant, size, className })}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
