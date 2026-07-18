// HTM UI/menubar — horizontal menu bar; each item is a <details> reusing dropdown-menu.
import { html } from "htm/preact";
import { useEffect, useRef } from "preact/hooks";
import { positionFloatingContent } from "./lib/floating.js";
import { cn } from "./lib/utils.js";

export function Menubar({ className = "", children, ...props }) {
  return html`
    <div
      data-slot="menubar"
      role="menubar"
      class=${cn("flex h-9 items-center gap-1 rounded-md border bg-background p-1 shadow-xs", className)}
      ...${props}
    >
      ${children}
    </div>
  `;
}

export function MenubarMenu({ className = "", children, onToggle, ...props }) {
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
      menu.querySelector('[data-slot="menubar-trigger"]')?.focus();
    };
    document.addEventListener("pointerdown", handlePointerDown, true);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown, true);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);
  return html`
    <details
      ref=${menuRef}
      data-slot="menubar-menu"
      class=${cn("relative", className)}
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
          event.currentTarget.closest('[data-slot="menubar"]')?.querySelectorAll('details[data-slot="menubar-menu"][open]').forEach((menu) => {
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

// MenubarTrigger renders the <summary> itself as the clickable target (no nested <button>,
// which would be invalid per MDN). Styled as a menubar item.
export function MenubarTrigger({ className = "", children, onKeyDown, ...props }) {
  return html`
    <summary
      data-slot="menubar-trigger"
      role="menuitem"
      tabIndex="0"
      class=${cn(
        "list-none cursor-pointer rounded-sm px-3 py-1 text-sm font-medium outline-none select-none",
        "hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground",
        "[&::-webkit-details-marker]:hidden",
        className,
      )}
      onKeyDown=${(event) => {
        const bar = event.currentTarget.closest('[data-slot="menubar"]');
        const triggers = [...(bar?.querySelectorAll('[data-slot="menubar-trigger"]') ?? [])];
        const index = triggers.indexOf(event.currentTarget);
        if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          event.currentTarget.parentElement.setAttribute("open", "");
          requestAnimationFrame(() => event.currentTarget.parentElement.querySelector('[role="menuitem"]:not([data-slot="menubar-trigger"]):not(:disabled)')?.focus());
          return;
        }
        let next;
        if (event.key === "ArrowRight") next = (index + 1) % triggers.length;
        else if (event.key === "ArrowLeft") next = (index - 1 + triggers.length) % triggers.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = triggers.length - 1;
        if (next !== undefined && triggers.length) {
          event.preventDefault();
          triggers[next].focus();
        }
        onKeyDown?.(event);
      }}
      ...${props}
    >
      ${children}
    </summary>
  `;
}

export function MenubarContent({ side = "bottom", align = "start", sideOffset = 4, alignOffset = 0, className = "", children, onKeyDown, ...props }) {
  const contentRef = useRef(null);
  useEffect(() => {
    const content = contentRef.current;
    const menu = content?.closest('details[data-slot="menubar-menu"]');
    const trigger = menu?.querySelector('[data-slot="menubar-trigger"]');
    if (!content || !menu || !trigger) return;
    let animationFrame;
    const position = () => positionFloatingContent(content, trigger, { side, align, sideOffset: Number(sideOffset), alignOffset: Number(alignOffset) });
    const handleToggle = () => {
      if (!menu.open) return;
      position();
      animationFrame = requestAnimationFrame(position);
    };
    const handleViewportChange = () => { if (menu.open) position(); };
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
      data-slot="menubar-content"
      role="menu"
      class=${cn(
        "fixed z-50 max-h-[calc(100vh-1rem)] max-w-[calc(100vw-1rem)] min-w-[12rem] overflow-auto rounded-md border bg-popover p-1 text-popover-foreground shadow-md",
        className,
      )}
      onKeyDown=${(event) => {
        const items = [...event.currentTarget.querySelectorAll('[role="menuitem"]:not(:disabled)')];
        const index = items.indexOf(document.activeElement);
        let next;
        if (event.key === "ArrowDown") next = index < 0 ? 0 : (index + 1) % items.length;
        else if (event.key === "ArrowUp") next = index < 0 ? items.length - 1 : (index - 1 + items.length) % items.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = items.length - 1;
        if (next !== undefined && items.length) {
          event.preventDefault();
          items[next].focus();
        }
        onKeyDown?.(event);
      }}
      ...${props}
    >
      ${children}
    </div>
  `;
}

export function MenubarItem({ className = "", children, onClick, ...props }) {
  return html`
    <button
      type="button"
      data-slot="menubar-item"
      role="menuitem"
      class=${cn(
        "flex h-9 w-full cursor-pointer items-center gap-2 rounded-sm px-2 text-left text-sm outline-none hover:bg-accent hover:text-accent-foreground",
        className,
      )}
      onClick=${(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) event.currentTarget.closest('details[data-slot="menubar-menu"]')?.removeAttribute("open");
      }}
      ...${props}
    >
      ${children}
    </button>
  `;
}

export function MenubarSeparator({ className = "" }) {
  return html`<div data-slot="menubar-separator" class=${cn("-mx-1 my-1 h-px bg-border", className)}></div>`;
}

export function MenubarShortcut({ className = "", children }) {
  return html`<span class=${cn("ml-auto text-xs tracking-widest text-muted-foreground", className)}>${children}</span>`;
}
