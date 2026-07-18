// HTM UI/message-scroller — scrollable message viewport with start/end controls.
import { createContext } from "preact";
import { useContext, useEffect, useMemo, useState } from "preact/hooks";
import { html } from "htm/preact";
import { cn } from "./lib/utils.js";

const MessageScrollerContext = createContext(null);

export function MessageScrollerProvider({ initialScroll = "end", children }) {
  const [viewport, setViewport] = useState(null);
  const [visibility, setVisibility] = useState({ start: false, end: false, scrollable: false });
  const update = () => {
    if (!viewport) return;
    const max = viewport.scrollHeight - viewport.clientHeight;
    setVisibility({ start: viewport.scrollTop > 2, end: viewport.scrollTop < max - 2, scrollable: max > 2 });
  };
  const scrollTo = (direction, behavior = "smooth") => viewport?.scrollTo({ top: direction === "start" ? 0 : viewport.scrollHeight, behavior });
  useEffect(() => {
    if (!viewport) return;
    if (initialScroll === "end") scrollTo("end", "auto");
    update();
    const observer = new MutationObserver(() => update());
    observer.observe(viewport, { childList: true, subtree: true });
    globalThis.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      globalThis.removeEventListener("resize", update);
    };
  }, [viewport]);
  const value = useMemo(() => ({ viewport, setViewport, visibility, update, scrollTo }), [viewport, visibility]);
  return html`<${MessageScrollerContext.Provider} value=${value}>${children}<//>`;
}

export function useMessageScroller() {
  return useContext(MessageScrollerContext);
}

export function useMessageScrollerScrollable() {
  return useMessageScroller()?.visibility.scrollable ?? false;
}

export function useMessageScrollerVisibility(direction = "end") {
  return useMessageScroller()?.visibility[direction] ?? false;
}

export function MessageScroller({ className = "", children, ...props }) {
  return html`<div data-slot="message-scroller" class=${cn("group/message-scroller relative flex size-full min-h-0 flex-col overflow-hidden", className)} ...${props}>${children}</div>`;
}

export function MessageScrollerViewport({ className = "", children, ...props }) {
  const context = useMessageScroller();
  return html`
    <div
      ref=${context?.setViewport}
      data-slot="message-scroller-viewport"
      onScroll=${context?.update}
      class=${cn("size-full min-h-0 min-w-0 overflow-y-auto overscroll-contain scroll-smooth", className)}
      ...${props}
    >
      ${children}
    </div>
  `;
}

export function MessageScrollerContent({ className = "", children, ...props }) {
  return html`<div data-slot="message-scroller-content" class=${cn("flex min-h-full flex-col gap-4 p-4", className)} ...${props}>${children}</div>`;
}

export function MessageScrollerItem({ scrollAnchor = false, className = "", children, ...props }) {
  return html`<div data-slot="message-scroller-item" data-scroll-anchor=${scrollAnchor || undefined} class=${cn("min-w-0 shrink-0", scrollAnchor && "scroll-mb-4", className)} ...${props}>${children}</div>`;
}

export function MessageScrollerButton({ direction = "end", className = "", children, ...props }) {
  const context = useMessageScroller();
  const active = context?.visibility[direction] ?? false;
  return html`
    <button
      type="button"
      data-slot="message-scroller-button"
      data-direction=${direction}
      data-active=${active}
      aria-label=${direction === "end" ? "Scroll to latest message" : "Scroll to first message"}
      class=${cn("absolute left-1/2 z-10 inline-flex size-8 -translate-x-1/2 items-center justify-center rounded-full border bg-background text-foreground shadow-sm transition-all data-[active=false]:pointer-events-none data-[active=false]:scale-95 data-[active=false]:opacity-0", direction === "end" ? "bottom-3" : "top-3", className)}
      onClick=${() => context?.scrollTo(direction)}
      ...${props}
    >
      ${children ?? html`<iconify-icon icon=${direction === "end" ? "lucide:arrow-down" : "lucide:arrow-up"} width="16"></iconify-icon>`}
    </button>
  `;
}
