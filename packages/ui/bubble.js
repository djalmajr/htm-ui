// HTM UI/bubble — compact message bubbles and reactions.
import { html } from "htm/preact";
import { cn } from "./lib/utils.js";

const BUBBLE_VARIANTS = {
  default: "bg-primary text-primary-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  muted: "bg-muted text-foreground",
  tinted: "bg-primary/10 text-foreground",
  outline: "border bg-background text-foreground",
  ghost: "text-foreground",
  destructive: "bg-destructive text-white",
};

export function BubbleGroup({ className = "", children, ...props }) {
  return html`<div data-slot="bubble-group" class=${cn("flex min-w-0 flex-col gap-2", className)} ...${props}>${children}</div>`;
}

export function Bubble({ variant = "default", align = "start", className = "", children, ...props }) {
  return html`
    <div
      data-slot="bubble"
      data-variant=${variant}
      data-align=${align}
      class=${cn("group/bubble relative flex w-fit min-w-0 max-w-[80%] flex-col", align === "end" && "self-end items-end", BUBBLE_VARIANTS[variant], "rounded-2xl px-3 py-2 text-sm", className)}
      ...${props}
    >
      ${children}
    </div>
  `;
}

export function BubbleContent({ className = "", children, ...props }) {
  return html`<div data-slot="bubble-content" class=${cn("w-fit max-w-full min-w-0 overflow-hidden wrap-break-word", className)} ...${props}>${children}</div>`;
}

export function BubbleReactions({ side = "bottom", align = "end", className = "", children, ...props }) {
  return html`
    <div
      data-slot="bubble-reactions"
      data-side=${side}
      data-align=${align}
      class=${cn(
        "absolute z-10 flex w-fit items-center justify-center rounded-full border bg-background px-1.5 py-0.5 text-xs text-foreground shadow-xs",
        side === "top" ? "bottom-full -mb-1" : "top-full -mt-1",
        align === "end" ? "right-1" : "left-1",
        className,
      )}
      ...${props}
    >
      ${children}
    </div>
  `;
}
