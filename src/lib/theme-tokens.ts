export const TENON_GLOBALS_CSS_SNIPPET = `@import "tailwindcss";

@custom-variant dark (&:is(.dark *));

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-brand: var(--brand);
  --color-brand-foreground: var(--brand-foreground);
  --font-sans: var(--font-geist), ui-sans-serif, system-ui, -apple-system, sans-serif;
  --font-mono: var(--font-jetbrains-mono), ui-monospace, SFMono-Regular, Menlo, monospace;
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
}

:root {
  --radius: 0.625rem;
  --background: #fafafa;
  --foreground: #0f1115;
  --card: #ffffff;
  --card-foreground: #0f1115;
  --popover: #ffffff;
  --popover-foreground: #0f1115;
  --primary: #18181b;
  --primary-foreground: #fafafa;
  --secondary: #f4f4f5;
  --secondary-foreground: #18181b;
  --muted: #f4f4f5;
  --muted-foreground: #666c7a;
  --accent: #f0f2f8;
  --accent-foreground: #0f1115;
  --destructive: #dc2626;
  --destructive-foreground: #fef2f2;
  --border: #e4e4e7;
  --input: #e4e4e7;
  --ring: #3b5bdb;
  --brand: #3b5bdb;
  --brand-foreground: #ffffff;
}

.dark {
  --background: #090a0c;
  --foreground: #f4f4f5;
  --card: #111318;
  --card-foreground: #f4f4f5;
  --popover: #111318;
  --popover-foreground: #f4f4f5;
  --primary: #f4f4f5;
  --primary-foreground: #090a0c;
  --secondary: #191c24;
  --secondary-foreground: #f4f4f5;
  --muted: #181b22;
  --muted-foreground: #969eae;
  --accent: #1c2230;
  --accent-foreground: #f4f4f5;
  --destructive: #ef4444;
  --destructive-foreground: #090a0c;
  --border: #23262f;
  --input: #23262f;
  --ring: #6c8cff;
  --brand: #6c8cff;
  --brand-foreground: #090a0c;
}

@layer base {
  * {
    border-color: var(--border);
  }
  body {
    background-color: var(--background);
    color: var(--foreground);
    font-family: var(--font-sans);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
}`;

export const TENON_UTILS_SNIPPET = `import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}`;
