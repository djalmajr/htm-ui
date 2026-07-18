// Tooltip — CSS-only via :hover/:focus. No JS positioning.
// Usage:
//   <Tooltip content="Add to library">
//     <Button>+<//>
//   </Tooltip>

import { html } from "htm/preact";
import { useEffect, useRef } from "preact/hooks";
import { positionFloatingContent } from "./lib/floating.js";
import { cn } from "./lib/utils.js";

export function Tooltip({ content, side = "top", className = "", children }) {
  const contentRef = useRef(null);
  useEffect(() => {
    const tooltip = contentRef.current;
    const root = tooltip?.closest('[data-slot="tooltip"]');
    const trigger = root?.firstElementChild;
    if (!tooltip || !root || !trigger) return;
    const position = () => positionFloatingContent(tooltip, trigger, { side, align: "center", sideOffset: 6 });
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
  }, [side]);

  return html`
    <span data-slot="tooltip" class=${cn("relative inline-flex group", className)}>
      ${children}
      <span
        ref=${contentRef}
        data-slot="tooltip-content"
        role="tooltip"
        class=${cn(
          "pointer-events-none fixed z-50 max-w-[calc(100vw-1rem)] whitespace-normal text-center",
          "rounded-md bg-foreground px-2 py-1 text-xs text-background shadow-md",
          "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity",
        )}
      >
        ${content}
      </span>
    </span>
  `;
}
