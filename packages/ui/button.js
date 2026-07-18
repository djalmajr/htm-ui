// HTM UI/button.js — self-contained, canonical Tailwind classes (theme-portable).
// data-slot / data-variant / data-size are kept as styling/test hooks only;
// all visual styling lives in the class strings so any shadcn theme drops in.
import { html } from "htm/preact";
import { cn } from "./lib/utils.js";

const BUTTON_BASE =
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none cursor-pointer focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_iconify-icon]:pointer-events-none [&_iconify-icon]:shrink-0 [&_iconify-icon:not([class*='size-'])]:text-[16px]";

const BUTTON_VARIANTS = {
  default: "bg-primary text-primary-foreground hover:bg-primary/90",
  destructive:
    "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40",
  outline:
    "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
  ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
  link: "text-primary underline-offset-4 hover:underline",
};

const BUTTON_SIZES = {
  default: "h-9 px-4 py-2",
  xs: "h-6 gap-1 rounded-md px-2 text-xs",
  sm: "h-8 gap-1.5 rounded-md px-3 text-xs",
  lg: "h-11 rounded-md px-8 text-base",
  icon: "size-9",
  "icon-xs": "size-6 rounded-md",
  "icon-sm": "size-8",
  "icon-lg": "size-11",
};

export function Button({
  variant = "default",
  size = "default",
  className = "",
  disabled,
  children,
  ...props
}) {
  return html`
    <button
      data-slot="button"
      data-variant=${variant}
      data-size=${size}
      class=${cn(BUTTON_BASE, BUTTON_VARIANTS[variant], BUTTON_SIZES[size], className)}
      disabled=${disabled}
      ...${props}
    >
      ${children}
    </button>
  `;
}
