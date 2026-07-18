// HTM UI/resizable — pointer and keyboard-resizable panel layout.
import { createContext } from "preact";
import { useContext } from "preact/hooks";
import { html } from "htm/preact";
import { cn } from "./lib/utils.js";

const ResizableContext = createContext(null);

export function ResizablePanelGroup({ direction, orientation, className = "", children, ...props }) {
  const axis = orientation || direction || "horizontal";
  return html`
    <${ResizableContext.Provider} value=${{ axis }}>
      <div
        data-slot="resizable-panel-group"
        data-panel-group-direction=${axis}
        class=${cn("flex h-full w-full", axis === "vertical" ? "flex-col" : "flex-row", className)}
        ...${props}
      >${children}</div>
    <//>
  `;
}

export function ResizablePanel({ defaultSize, minSize, maxSize, className = "", style = {}, children, ...props }) {
  const { axis } = useContext(ResizableContext) || {};
  const basis = defaultSize === undefined ? undefined : typeof defaultSize === "number" ? `${defaultSize}%` : defaultSize;
  return html`
    <div
      data-slot="resizable-panel"
      class=${cn("min-h-0 min-w-0", basis === undefined && "flex-1", className)}
      style=${{ flexBasis: basis, minWidth: axis === "vertical" ? undefined : minSize ? `${minSize}%` : undefined, minHeight: axis === "vertical" && minSize ? `${minSize}%` : undefined, maxWidth: axis === "vertical" ? undefined : maxSize ? `${maxSize}%` : undefined, maxHeight: axis === "vertical" && maxSize ? `${maxSize}%` : undefined, ...style }}
      ...${props}
    >
      ${children}
    </div>
  `;
}

export function ResizableHandle({ direction = "horizontal", withHandle = false, className = "", ...props }) {
  const { axis } = useContext(ResizableContext) || {};
  const isVertical = (axis || direction) === "vertical";
  const resizePanels = (handle, previousPercent) => {
    const previous = handle.previousElementSibling;
    const next = handle.nextElementSibling;
    if (!previous || !next) return;
    const clamped = Math.max(5, Math.min(95, previousPercent));
    previous.style.flex = `0 0 ${clamped}%`;
    next.style.flex = `0 0 ${100 - clamped}%`;
    handle.setAttribute("aria-valuenow", String(Math.round(clamped)));
  };
  const handlePointerDown = (event) => {
    const handle = event.currentTarget;
    const previous = handle.previousElementSibling;
    const next = handle.nextElementSibling;
    if (!previous || !next) return;
    event.preventDefault();
    const start = isVertical ? event.clientY : event.clientX;
    const previousSize = isVertical ? previous.getBoundingClientRect().height : previous.getBoundingClientRect().width;
    const nextSize = isVertical ? next.getBoundingClientRect().height : next.getBoundingClientRect().width;
    const total = previousSize + nextSize;
    const move = (moveEvent) => {
      const delta = (isVertical ? moveEvent.clientY : moveEvent.clientX) - start;
      const previousPercent = Math.max(5, Math.min(95, ((previousSize + delta) / total) * 100));
      resizePanels(handle, previousPercent);
    };
    const stop = () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", stop);
    };
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerup", stop, { once: true });
  };
  const handleKeyDown = (event) => {
    const previous = event.currentTarget.previousElementSibling;
    const next = event.currentTarget.nextElementSibling;
    if (!previous || !next) return;
    const previousSize = isVertical ? previous.getBoundingClientRect().height : previous.getBoundingClientRect().width;
    const nextSize = isVertical ? next.getBoundingClientRect().height : next.getBoundingClientRect().width;
    const current = (previousSize / Math.max(previousSize + nextSize, 1)) * 100;
    const step = event.shiftKey ? 10 : 2;
    const decreaseKey = isVertical ? "ArrowUp" : "ArrowLeft";
    const increaseKey = isVertical ? "ArrowDown" : "ArrowRight";
    let nextValue;
    if (event.key === decreaseKey) nextValue = current - step;
    if (event.key === increaseKey) nextValue = current + step;
    if (event.key === "Home") nextValue = 5;
    if (event.key === "End") nextValue = 95;
    if (nextValue === undefined) return;
    event.preventDefault();
    resizePanels(event.currentTarget, nextValue);
  };
  return html`
    <div
      data-slot="resizable-handle"
      role="separator"
      aria-orientation=${isVertical ? "horizontal" : "vertical"}
      aria-valuemin="5"
      aria-valuemax="95"
      aria-valuenow="50"
      tabindex="0"
      onPointerDown=${handlePointerDown}
      onKeyDown=${handleKeyDown}
      ...${props}
      class=${cn(
        "relative flex items-center justify-center bg-border",
        isVertical ? "h-px w-full cursor-row-resize" : "w-px h-full cursor-col-resize",
        className,
      )}
    >
      ${withHandle &&
      html`
        <div class=${cn(
          "z-10 flex items-center justify-center rounded-sm border bg-border",
          isVertical ? "h-3 w-4" : "h-4 w-3",
        )}>
          <iconify-icon icon=${isVertical ? "lucide:grip-horizontal" : "lucide:grip-vertical"} width="10"></iconify-icon>
        </div>
      `}
    </div>
  `;
}
