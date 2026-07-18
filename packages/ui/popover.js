// HTM UI/popover — uses the native HTML popover API (Chrome 114+, Safari 17+, Firefox 125+).
// The trigger carries `popovertarget="<id>"` and the content element has `popover`
// attribute + matching `id`. Positioning keeps the top-layer content anchored to its trigger.
import { html } from "htm/preact";
import { useEffect, useRef } from "preact/hooks";
import { cn } from "./lib/utils.js";
import { positionFloatingContent, setInitialFloatingPosition } from "./lib/floating.js";

function getTrigger(targetId) {
  const activeElement = document.activeElement;
  if (activeElement?.getAttribute?.("popovertarget") === targetId) return activeElement;
  const escapedTargetId = globalThis.CSS?.escape ? CSS.escape(targetId) : targetId.replace(/["\\]/g, "\\$&");
  return document.querySelector(`[popovertarget="${escapedTargetId}"]`);
}

// PopoverTrigger is a styled button that opens the popover via its id.
// Accepts the same variant/size props as Button.
const TRIGGER_BASE =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]";

const TRIGGER_VARIANTS = {
  default: "bg-primary text-primary-foreground hover:bg-primary/90",
  outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground",
  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
  ghost: "hover:bg-accent hover:text-accent-foreground",
  link: "text-primary underline-offset-4 hover:underline",
};

const TRIGGER_SIZES = {
  default: "h-9 px-4 py-2",
  sm: "h-8 rounded-md gap-1.5 px-3",
  lg: "h-10 rounded-md px-6",
  icon: "size-9",
};

export function PopoverTrigger({
  targetId,
  variant = "default",
  size = "default",
  className = "",
  children,
  ...props
}) {
  return html`
    <button
      type="button"
      data-slot="popover-trigger"
      popovertarget=${targetId}
      class=${cn(TRIGGER_BASE, TRIGGER_VARIANTS[variant], TRIGGER_SIZES[size], className)}
      ...${props}
    >
      ${children}
    </button>
  `;
}

export function PopoverContent({ id, side = "bottom", align = "center", sideOffset = 4, alignOffset = 0, className = "", children, onBeforeToggle, onToggle, ...props }) {
  const contentRef = useRef(null);
  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    let animationFrame;
    const position = (measured = true) => {
      const trigger = getTrigger(id);
      if (!trigger) return;
      const options = { side, align, sideOffset: Number(sideOffset), alignOffset: Number(alignOffset) };
      if (measured) positionFloatingContent(content, trigger, options);
      else setInitialFloatingPosition(content, trigger, options);
    };
    const handleBeforeToggle = (event) => {
      if (event.newState === "open") position(false);
      onBeforeToggle?.(event);
    };
    const handleToggle = (event) => {
      if (event.newState === "open") {
        position();
        animationFrame = requestAnimationFrame(() => position());
      }
      onToggle?.(event);
    };
    const handleViewportChange = () => {
      if (content.matches(":popover-open")) position();
    };
    content.addEventListener("beforetoggle", handleBeforeToggle);
    content.addEventListener("toggle", handleToggle);
    window.addEventListener("resize", handleViewportChange);
    window.addEventListener("scroll", handleViewportChange, true);
    return () => {
      cancelAnimationFrame(animationFrame);
      content.removeEventListener("beforetoggle", handleBeforeToggle);
      content.removeEventListener("toggle", handleToggle);
      window.removeEventListener("resize", handleViewportChange);
      window.removeEventListener("scroll", handleViewportChange, true);
    };
  }, [id, side, align, sideOffset, alignOffset, onBeforeToggle, onToggle]);
  return html`
    <div
      ref=${contentRef}
      id=${id}
      popover="auto"
      data-slot="popover-content"
      class=${cn(
        "max-h-[calc(100vh-1rem)] max-w-[calc(100vw-1rem)] overflow-auto rounded-md border bg-popover p-4 text-popover-foreground shadow-md w-72 m-0",
        className,
      )}
      ...${props}
    >
      ${children}
    </div>
  `;
}
