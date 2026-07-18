// HTM UI/context-menu — uses native oncontextmenu + repositions a <details> as a menu.
// Lightweight implementation: right-click opens the menu at the cursor position.
import { html } from "htm/preact";
import { useEffect, useRef, useState } from "preact/hooks";
import { positionFloatingAtPoint } from "./lib/floating.js";
import { cn } from "./lib/utils.js";

// Hook: pass the trigger ref; the menu follows the contextmenu cursor.
export function useContextMenu() {
  const [pos, setPos] = useState(null);
  function onContextMenu(e) {
    e.preventDefault();
    setPos({ x: e.clientX, y: e.clientY });
  }
  function close() {
    setPos(null);
  }
  return { pos, onContextMenu, close };
}

export function ContextMenuTrigger({ onContextMenu, className = "", children, ...props }) {
  return html`
    <div
      data-slot="context-menu-trigger"
      onContextMenu=${onContextMenu}
      class=${cn("inline-block", className)}
      ...${props}
    >
      ${children}
    </div>
  `;
}

export function ContextMenuContent({ pos, onClose, className = "", children, ...props }) {
  const contentRef = useRef(null);
  useEffect(() => {
    if (!pos || !contentRef.current) return;
    positionFloatingAtPoint(contentRef.current, pos.x, pos.y);
    contentRef.current.querySelector('[role="menuitem"]:not(:disabled)')?.focus();
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose?.();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [pos, onClose]);
  if (!pos) return null;
  return html`
    <div
      ref=${contentRef}
      data-slot="context-menu-content"
      role="menu"
      style=${{ position: "fixed", top: `${pos.y}px`, left: `${pos.x}px`, zIndex: 50 }}
      class=${cn(
        "max-h-[calc(100vh-1rem)] max-w-[calc(100vw-1rem)] min-w-[12rem] overflow-auto rounded-md border bg-popover p-1 text-popover-foreground shadow-md",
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
      }}
      onClick=${onClose}
      ...${props}
    >
      ${children}
    </div>
    <div
      class="fixed inset-0 z-40"
      onClick=${onClose}
      onContextMenu=${(e) => {
        e.preventDefault();
        onClose();
      }}
    ></div>
  `;
}

export function ContextMenuItem({ className = "", children, ...props }) {
  return html`
    <button
      type="button"
      data-slot="context-menu-item"
      role="menuitem"
      class=${cn(
        "flex h-9 w-full cursor-pointer items-center gap-2 rounded-sm px-2 text-left text-sm outline-none hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground",
        className,
      )}
      ...${props}
    >
      ${children}
    </button>
  `;
}

export function ContextMenuLabel({ className = "", children, ...props }) {
  return html`
    <div
      data-slot="context-menu-label"
      class=${cn("px-2 py-1.5 text-sm font-semibold", className)}
      ...${props}
    >
      ${children}
    </div>
  `;
}

export function ContextMenuSeparator({ className = "" }) {
  return html`
    <div data-slot="context-menu-separator" class=${cn("-mx-1 my-1 h-px bg-border", className)}></div>
  `;
}
