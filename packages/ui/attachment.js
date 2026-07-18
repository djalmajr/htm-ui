// HTM UI/attachment — compound attachment card for files and upload states.
import { html } from "htm/preact";
import { cn } from "./lib/utils.js";

const ATTACHMENT_SIZES = {
  default: "gap-3 rounded-lg p-3 text-sm",
  sm: "gap-2 rounded-md p-2 text-sm",
  xs: "gap-1.5 rounded-md p-1.5 text-xs",
};

export function Attachment({ state = "done", size = "default", orientation = "horizontal", className = "", children, ...props }) {
  return html`
    <div
      data-slot="attachment"
      data-state=${state}
      data-size=${size}
      data-orientation=${orientation}
      class=${cn(
        "group/attachment relative flex max-w-full min-w-0 shrink-0 flex-wrap border bg-card text-card-foreground transition-colors has-[>a]:hover:bg-muted/50 has-[>button]:hover:bg-muted/50 data-[state=error]:border-destructive/30 data-[state=idle]:border-dashed",
        orientation === "vertical" ? "flex-col" : "items-center",
        ATTACHMENT_SIZES[size],
        className,
      )}
      ...${props}
    >
      ${children}
    </div>
  `;
}

export function AttachmentGroup({ className = "", children, ...props }) {
  return html`
    <div
      data-slot="attachment-group"
      class=${cn("flex min-w-0 snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain *:data-[slot=attachment]:flex-none *:data-[slot=attachment]:snap-start", className)}
      ...${props}
    >
      ${children}
    </div>
  `;
}

export function AttachmentMedia({ variant = "icon", className = "", children, ...props }) {
  return html`
    <div
      data-slot="attachment-media"
      data-variant=${variant}
      class=${cn(
        "relative flex size-10 aspect-square shrink-0 items-center justify-center overflow-hidden rounded-md bg-muted group-data-[state=error]/attachment:bg-destructive/10 group-data-[state=error]/attachment:text-destructive [&_img]:size-full [&_img]:object-cover",
        className,
      )}
      ...${props}
    >
      ${children}
    </div>
  `;
}

export function AttachmentContent({ className = "", children, ...props }) {
  return html`<div data-slot="attachment-content" class=${cn("max-w-full min-w-0 flex-1", className)} ...${props}>${children}</div>`;
}

export function AttachmentTitle({ className = "", children, ...props }) {
  return html`
    <span
      data-slot="attachment-title"
      class=${cn("block max-w-full min-w-0 truncate font-medium group-data-[state=processing]/attachment:animate-pulse group-data-[state=uploading]/attachment:animate-pulse", className)}
      ...${props}
    >
      ${children}
    </span>
  `;
}

export function AttachmentDescription({ className = "", children, ...props }) {
  return html`
    <span
      data-slot="attachment-description"
      class=${cn("block max-w-full min-w-0 truncate text-muted-foreground group-data-[state=error]/attachment:text-destructive/80", className)}
      ...${props}
    >
      ${children}
    </span>
  `;
}

export function AttachmentActions({ className = "", children, ...props }) {
  return html`<div data-slot="attachment-actions" class=${cn("relative z-20 flex shrink-0 items-center gap-1", className)} ...${props}>${children}</div>`;
}

export function AttachmentAction({ className = "", children, type = "button", ...props }) {
  return html`
    <button
      type=${type}
      data-slot="attachment-action"
      class=${cn("inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground", className)}
      ...${props}
    >
      ${children}
    </button>
  `;
}

export function AttachmentTrigger({ className = "", children, type = "button", ...props }) {
  return html`
    <button type=${type} data-slot="attachment-trigger" class=${cn("absolute inset-0 z-10 rounded-[inherit] outline-none focus-visible:ring-2 focus-visible:ring-ring", className)} ...${props}>
      ${children && html`<span class="sr-only">${children}</span>`}
    </button>
  `;
}
