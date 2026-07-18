import { html } from "htm/preact";
import { useEffect, useState } from "preact/hooks";
import { cn } from "./lib/utils.js";

const TOAST_VARIANT = {
  default: "bg-background text-foreground border",
  success: "bg-background text-foreground border border-green-500/50",
  error: "bg-background text-destructive border border-destructive/50",
  warning: "bg-background text-foreground border border-yellow-500/50",
};

let nextToastId = 0;
let toastItems = [];
const toastListeners = new Set();
const toastTimers = new Map();

function emitToasts() {
  const snapshot = [...toastItems];
  toastListeners.forEach((listener) => listener(snapshot));
}

function dismissToast(id) {
  if (id == null) {
    toastTimers.forEach((timer) => clearTimeout(timer));
    toastTimers.clear();
    toastItems = [];
  } else {
    clearTimeout(toastTimers.get(id));
    toastTimers.delete(id);
    toastItems = toastItems.filter((item) => item.id !== id);
  }
  emitToasts();
}

function createToast(title, options = {}) {
  const item = typeof title === "object" ? title : { ...options, title };
  const id = item.id ?? `toast-${++nextToastId}`;
  toastItems = [...toastItems, { variant: "default", duration: 4000, ...item, id }];
  emitToasts();
  if (item.duration !== Infinity) {
    const timer = setTimeout(() => dismissToast(id), item.duration ?? 4000);
    toastTimers.set(id, timer);
  }
  return id;
}

export const toast = Object.assign(createToast, {
  success: (title, options = {}) => createToast(title, { ...options, variant: "success" }),
  error: (title, options = {}) => createToast(title, { ...options, variant: "error" }),
  warning: (title, options = {}) => createToast(title, { ...options, variant: "warning" }),
  dismiss: dismissToast,
});

export function Toaster({ position = "bottom-right", className = "", children, ...props }) {
  const [items, setItems] = useState(toastItems);
  useEffect(() => {
    toastListeners.add(setItems);
    setItems([...toastItems]);
    return () => toastListeners.delete(setItems);
  }, []);
  const positionClass = {
    "top-left": "top-4 left-4",
    "top-right": "top-4 right-4",
    "bottom-left": "bottom-4 left-4",
    "bottom-right": "bottom-4 right-4",
    "top-center": "top-4 left-1/2 -translate-x-1/2",
    "bottom-center": "bottom-4 left-1/2 -translate-x-1/2",
  }[position];
  return html`
    <div
      data-slot="toaster"
      class=${cn("fixed z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2", positionClass, className)}
      ...${props}
    >
      ${items.map((item) => html`
        <${Toast}
          key=${item.id}
          variant=${item.variant}
          title=${item.title}
          description=${item.description}
          onDismiss=${() => dismissToast(item.id)}
        />
      `)}
      ${children}
    </div>
  `;
}

export function Toast({ variant = "default", title, description, dismissible = true, onDismiss, className = "", children, ...props }) {
  return html`
    <div
      role="status"
      data-slot="toast"
      class=${cn(
        "group pointer-events-auto relative flex w-full items-center justify-between gap-3 rounded-md p-4 shadow-lg",
        TOAST_VARIANT[variant],
        className,
      )}
      ...${props}
    >
      <div class="grid gap-1">
        ${title && html`<div class="text-sm font-semibold">${title}</div>`}
        ${description && html`<div class="text-sm opacity-90">${description}</div>`}
        ${children}
      </div>
      ${dismissible && onDismiss && html`
        <button type="button" aria-label="Dismiss notification" class="shrink-0 rounded-sm p-1 text-muted-foreground opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" onClick=${onDismiss}>
          <iconify-icon icon="lucide:x" width="14"></iconify-icon>
        </button>
      `}
    </div>
  `;
}

export const Sonner = Toaster;
