// DropdownMenu — delegates open/close state to <details>/<summary> and uses
// collision-aware fixed positioning so content stays inside the viewport.
// Usage:
//   <DropdownMenu>
//     <DropdownMenuTrigger variant="outline">Options ▾</DropdownMenuTrigger>
//     <DropdownMenuContent>
//       <DropdownMenuLabel>Account</DropdownMenuLabel>
//       <DropdownMenuItem>Profile</DropdownMenuItem>
//       <DropdownMenuSeparator />
//       <DropdownMenuItem>Logout</DropdownMenuItem>
//     </DropdownMenuContent>
//   </DropdownMenu>

import { html } from "htm/preact";
import { useEffect, useRef } from "preact/hooks";
import { positionFloatingContent } from "./lib/floating.js";
import { cn } from "./lib/utils.js";

export function DropdownMenu({ className = "", children, onToggle, ...props }) {
  const menuRef = useRef(null);
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    const handlePointerDown = (event) => {
      if (menu.open && !menu.contains(event.target)) menu.removeAttribute("open");
    };
    const handleKeyDown = (event) => {
      if (event.key !== "Escape" || !menu.open) return;
      event.preventDefault();
      menu.removeAttribute("open");
      menu.querySelector('[data-slot="dropdown-menu-trigger"]')?.focus();
    };
    document.addEventListener("pointerdown", handlePointerDown, true);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown, true);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);
  // tabIndex + onBlur closes when focus is lost. setTimeout gives inner items
  // a chance to receive the click before close.
  return html`
    <details
      ref=${menuRef}
      data-slot="dropdown-menu"
      class=${cn("relative inline-block", className)}
      onBlur=${(e) => {
        const el = e.currentTarget;
        setTimeout(() => {
          if (!el.contains(document.activeElement)) el.removeAttribute("open");
        }, 100);
      }}
      tabIndex=${-1}
      ...${props}
      onToggle=${(event) => {
        if (event.currentTarget.open) {
          document.querySelectorAll('details[data-slot="dropdown-menu"][open]').forEach((menu) => {
            if (menu !== event.currentTarget) menu.removeAttribute("open");
          });
        }
        onToggle?.(event);
      }}
    >
      ${children}
    </details>
  `;
}

// DropdownMenuTrigger is the <summary> styled as a button.
// Nesting a <button> inside <summary> is invalid per MDN; we style the summary
// itself instead. Accepts variant/size like Button.
const TRIGGER_BASE =
  "list-none cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all outline-none [&::-webkit-details-marker]:hidden [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]";

const TRIGGER_VARIANTS = {
  default: "bg-primary text-primary-foreground hover:bg-primary/90",
  destructive: "bg-destructive text-white hover:bg-destructive/90",
  outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground",
  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
  ghost: "hover:bg-accent hover:text-accent-foreground",
  link: "text-primary underline-offset-4 hover:underline",
};

const TRIGGER_SIZES = {
  default: "h-9 px-4 py-2 has-[>svg]:px-3",
  sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
  lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
  icon: "size-9",
};

export function DropdownMenuTrigger({
  variant = "default",
  size = "default",
  className = "",
  children,
  ...props
}) {
  return html`
    <summary
      data-slot="dropdown-menu-trigger"
      class=${cn(TRIGGER_BASE, TRIGGER_VARIANTS[variant], TRIGGER_SIZES[size], className)}
      ...${props}
    >
      ${children}
    </summary>
  `;
}

export function DropdownMenuContent({ side = "bottom", align = "start", sideOffset = 4, alignOffset = 0, className = "", children, ...props }) {
  const contentRef = useRef(null);
  useEffect(() => {
    const content = contentRef.current;
    const menu = content?.closest('details[data-slot="dropdown-menu"]');
    const trigger = menu?.querySelector('[data-slot="dropdown-menu-trigger"]');
    if (!content || !menu || !trigger) return;
    let animationFrame;
    const position = () => positionFloatingContent(content, trigger, { side, align, sideOffset: Number(sideOffset), alignOffset: Number(alignOffset) });
    const handleToggle = () => {
      if (!menu.open) return;
      position();
      animationFrame = requestAnimationFrame(position);
    };
    const handleViewportChange = () => {
      if (menu.open) position();
    };
    menu.addEventListener("toggle", handleToggle);
    window.addEventListener("resize", handleViewportChange);
    window.addEventListener("scroll", handleViewportChange, true);
    return () => {
      cancelAnimationFrame(animationFrame);
      menu.removeEventListener("toggle", handleToggle);
      window.removeEventListener("resize", handleViewportChange);
      window.removeEventListener("scroll", handleViewportChange, true);
    };
  }, [side, align, sideOffset, alignOffset]);
  return html`
    <div
      ref=${contentRef}
      data-slot="dropdown-menu-content"
      class=${cn(
        "fixed z-50 max-h-[calc(100vh-1rem)] max-w-[calc(100vw-1rem)] min-w-[12rem] overflow-auto rounded-md border bg-popover p-1 text-popover-foreground shadow-md",
        className,
      )}
      ...${props}
    >
      ${children}
    </div>
  `;
}

export function DropdownMenuItem({ className = "", children, onClick, ...props }) {
  return html`
    <button
      type="button"
      data-slot="dropdown-menu-item"
      class=${cn(
        "flex h-9 w-full cursor-pointer items-center gap-2 rounded-sm px-2 text-left text-sm outline-none",
        "hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
        className,
      )}
      onClick=${(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) event.currentTarget.closest('details[data-slot="dropdown-menu"]')?.removeAttribute("open");
      }}
      ...${props}
    >
      ${children}
    </button>
  `;
}

export function DropdownMenuLabel({ className = "", children, ...props }) {
  return html`
    <div
      data-slot="dropdown-menu-label"
      class=${cn("px-2 py-1.5 text-sm font-semibold", className)}
      ...${props}
    >
      ${children}
    </div>
  `;
}

export function DropdownMenuSeparator({ className = "" }) {
  return html`
    <div
      data-slot="dropdown-menu-separator"
      class=${cn("-mx-1 my-1 h-px bg-border", className)}
    ></div>
  `;
}
