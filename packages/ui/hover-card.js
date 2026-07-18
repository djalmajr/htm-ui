// HTM UI/hover-card — CSS-only via group-hover. No JS positioning.
import { html } from "htm/preact";
import { useEffect, useRef } from "preact/hooks";
import { positionFloatingContent } from "./lib/floating.js";
import { cn } from "./lib/utils.js";

export function HoverCard({ className = "", children, ...props }) {
  return html`
    <span
      data-slot="hover-card"
      class=${cn("relative inline-flex group", className)}
      ...${props}
    >
      ${children}
    </span>
  `;
}

export function HoverCardTrigger({ className = "", children, ...props }) {
  return html`
    <span data-slot="hover-card-trigger" class=${cn("cursor-pointer", className)} ...${props}>
      ${children}
    </span>
  `;
}

export function HoverCardContent({ side = "bottom", align = "center", className = "", children, ...props }) {
  const contentRef = useRef(null);
  useEffect(() => {
    const content = contentRef.current;
    const root = content?.closest('[data-slot="hover-card"]');
    const trigger = root?.querySelector('[data-slot="hover-card-trigger"]');
    if (!content || !root || !trigger) return;
    const position = () => positionFloatingContent(content, trigger, { side, align, sideOffset: 8 });
    const handleViewportChange = () => position();
    root.addEventListener("pointerenter", position);
    root.addEventListener("focusin", position);
    window.addEventListener("resize", handleViewportChange);
    window.addEventListener("scroll", handleViewportChange, true);
    return () => {
      root.removeEventListener("pointerenter", position);
      root.removeEventListener("focusin", position);
      window.removeEventListener("resize", handleViewportChange);
      window.removeEventListener("scroll", handleViewportChange, true);
    };
  }, [side, align]);
  return html`
    <div
      ref=${contentRef}
      data-slot="hover-card-content"
      class=${cn(
        "pointer-events-none fixed z-50 max-h-[calc(100vh-1rem)] max-w-[calc(100vw-1rem)] w-64 overflow-auto rounded-md border bg-popover p-4 text-sm text-popover-foreground shadow-md",
        "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity",
        className,
      )}
      ...${props}
    >
      ${children}
    </div>
  `;
}
