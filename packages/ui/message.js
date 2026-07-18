// HTM UI/message — structured chat message layout.
import { html } from "htm/preact";
import { cn } from "./lib/utils.js";

export function MessageGroup({ className = "", children, ...props }) {
  return html`<div data-slot="message-group" class=${cn("flex min-w-0 flex-col gap-4", className)} ...${props}>${children}</div>`;
}

export function Message({ align = "start", className = "", children, ...props }) {
  return html`
    <div data-slot="message" data-align=${align} class=${cn("group/message relative flex w-full min-w-0 items-end gap-2 data-[align=end]:flex-row-reverse", className)} ...${props}>
      ${children}
    </div>
  `;
}

export function MessageAvatar({ className = "", children, ...props }) {
  return html`<div data-slot="message-avatar" class=${cn("flex size-8 w-fit shrink-0 items-center justify-center self-end overflow-hidden rounded-full bg-muted text-xs font-medium", className)} ...${props}>${children}</div>`;
}

export function MessageContent({ className = "", children, ...props }) {
  return html`<div data-slot="message-content" class=${cn("flex max-w-[80%] min-w-0 flex-col gap-1 wrap-break-word group-data-[align=end]/message:items-end", className)} ...${props}>${children}</div>`;
}

export function MessageHeader({ className = "", children, ...props }) {
  return html`<div data-slot="message-header" class=${cn("flex max-w-full min-w-0 items-center gap-2 text-xs text-muted-foreground", className)} ...${props}>${children}</div>`;
}

export function MessageFooter({ className = "", children, ...props }) {
  return html`<div data-slot="message-footer" class=${cn("flex max-w-full min-w-0 items-center gap-2 text-xs text-muted-foreground group-data-[align=end]/message:justify-end", className)} ...${props}>${children}</div>`;
}
