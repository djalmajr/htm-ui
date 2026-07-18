// Accordion — delegates to native <details>/<summary>.
// Usage:
//   <Accordion>
//     <AccordionItem title="Section 1">Content<//>
//     <AccordionItem title="Section 2" open>Content<//>
//   </Accordion>

import { html } from "htm/preact";
import { cn } from "./lib/utils.js";

export function Accordion({ className = "", children, ...props }) {
  return html`
    <div
      data-slot="accordion"
      class=${cn("divide-y divide-border border-y", className)}
      ...${props}
    >
      ${children}
    </div>
  `;
}

export function AccordionItem({ title, open = false, disabled = false, className = "", children, ...props }) {
  return html`
    <details
      data-slot="accordion-item"
      data-disabled=${disabled ? "true" : undefined}
      open=${open}
      class=${cn("group", disabled && "opacity-50", className)}
      ...${props}
    >
      <summary
        data-slot="accordion-trigger"
        aria-disabled=${disabled ? "true" : undefined}
        tabindex=${disabled ? -1 : undefined}
        onClick=${disabled ? (event) => event.preventDefault() : undefined}
        onKeyDown=${disabled ? (event) => event.preventDefault() : undefined}
        class=${cn(
          "flex items-center justify-between py-4 text-sm font-medium list-none [&::-webkit-details-marker]:hidden",
          disabled ? "cursor-not-allowed" : "cursor-pointer hover:underline",
        )}
      >
        ${title}
        <iconify-icon
          icon="lucide:chevron-down"
          width="16"
          class="transition-transform group-open:rotate-180 text-muted-foreground"
        ></iconify-icon>
      </summary>
      <div
        data-slot="accordion-content"
        class="pb-4 text-sm text-muted-foreground"
      >
        ${children}
      </div>
    </details>
  `;
}
