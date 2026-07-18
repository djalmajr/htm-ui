// HTM UI/marker — inline markers for status, timeline, and separators.
import { html } from "htm/preact";
import { cn } from "./lib/utils.js";

const MARKER_VARIANTS = {
  default: "gap-2 text-sm",
  separator: "gap-3 text-xs text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border",
  border: "gap-2 rounded-md border bg-card px-3 py-2 text-sm",
};

export function Marker({ variant = "default", className = "", children, ...props }) {
  return html`
    <div data-slot="marker" data-variant=${variant} class=${cn("group/marker relative flex w-full items-center", MARKER_VARIANTS[variant], className)} ...${props}>
      ${children}
    </div>
  `;
}

export function MarkerIcon({ className = "", children, ...props }) {
  return html`<span data-slot="marker-icon" aria-hidden="true" class=${cn("shrink-0 text-muted-foreground", className)} ...${props}>${children}</span>`;
}

export function MarkerContent({ className = "", children, ...props }) {
  return html`<span data-slot="marker-content" class=${cn("min-w-0 wrap-break-word", className)} ...${props}>${children}</span>`;
}
