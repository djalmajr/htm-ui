// HTM UI/carousel — CSS scroll-snap with lightweight imperative controls.
import { createContext } from "preact";
import { useContext, useEffect, useMemo, useState } from "preact/hooks";
import { html } from "htm/preact";
import { cn } from "./lib/utils.js";

const CarouselContext = createContext(null);

export function Carousel({ orientation = "horizontal", className = "", children, ...props }) {
  const [viewport, setViewport] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideCount, setSlideCount] = useState(0);
  const isVertical = orientation === "vertical";
  const update = () => {
    if (!viewport) return;
    const items = [...viewport.querySelectorAll('[data-slot="carousel-item"]')];
    const maxIndex = Math.max(items.length - 1, 0);
    const position = isVertical ? viewport.scrollTop : viewport.scrollLeft;
    const nextIndex = items.reduce((closest, item, index) => {
      const offset = isVertical ? item.offsetTop : item.offsetLeft;
      const closestOffset = isVertical ? items[closest]?.offsetTop ?? 0 : items[closest]?.offsetLeft ?? 0;
      return Math.abs(offset - position) < Math.abs(closestOffset - position) ? index : closest;
    }, 0);
    setSlideCount(items.length);
    setActiveIndex(Math.min(nextIndex, maxIndex));
  };
  const scrollToIndex = (nextIndex, behavior = "smooth") => {
    if (!viewport) return;
    const items = [...viewport.querySelectorAll('[data-slot="carousel-item"]')];
    const index = Math.max(0, Math.min(nextIndex, items.length - 1));
    const target = items[index];
    if (!target) return;
    viewport.scrollTo({
      ...(isVertical ? { top: target.offsetTop } : { left: target.offsetLeft }),
      behavior,
    });
    setActiveIndex(index);
  };
  const value = useMemo(() => ({
    activeIndex,
    slideCount,
    canPrevious: activeIndex > 0,
    canNext: activeIndex < slideCount - 1,
    setViewport,
    update,
    scrollToIndex,
  }), [activeIndex, slideCount, viewport, orientation]);

  useEffect(() => {
    if (!viewport) return;
    update();
    const observer = new MutationObserver(update);
    observer.observe(viewport, { childList: true, subtree: true });
    globalThis.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      globalThis.removeEventListener("resize", update);
    };
  }, [viewport, orientation]);

  return html`
    <${CarouselContext.Provider} value=${value}>
      <div
        data-slot="carousel"
        data-orientation=${orientation}
        class=${cn("relative", className)}
        ...${props}
      >
        ${children}
      </div>
    <//>
  `;
}

export function CarouselContent({ orientation = "horizontal", className = "", children, ...props }) {
  const context = useContext(CarouselContext);
  return html`
    <div
      ref=${context?.setViewport}
      data-slot="carousel-content"
      onScroll=${context?.update}
      class=${cn(
        "flex snap-x snap-mandatory overflow-x-auto scrollbar-hidden gap-4 -mx-4 px-4",
        orientation === "vertical" && "snap-y flex-col snap-mandatory overflow-y-auto",
        className,
      )}
      ...${props}
    >
      ${children}
    </div>
  `;
}

export function CarouselItem({ className = "", children, ...props }) {
  return html`
    <div
      data-slot="carousel-item"
      class=${cn("min-w-0 shrink-0 grow-0 basis-full snap-start", className)}
      ...${props}
    >
      ${children}
    </div>
  `;
}

export function CarouselPrevious({ className = "", ...props }) {
  const context = useContext(CarouselContext);
  return html`
    <button
      type="button"
      data-slot="carousel-previous"
      aria-label="Previous slide"
      disabled=${!context?.canPrevious}
      onClick=${() => context?.scrollToIndex(context.activeIndex - 1)}
      class=${cn(
        "absolute size-8 left-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center rounded-full border bg-background shadow-xs hover:bg-accent disabled:pointer-events-none disabled:opacity-50",
        className,
      )}
      ...${props}
    >
      <iconify-icon icon="lucide:chevron-left" width="16"></iconify-icon>
    </button>
  `;
}

export function CarouselNext({ className = "", ...props }) {
  const context = useContext(CarouselContext);
  return html`
    <button
      type="button"
      data-slot="carousel-next"
      aria-label="Next slide"
      disabled=${!context?.canNext}
      onClick=${() => context?.scrollToIndex(context.activeIndex + 1)}
      class=${cn(
        "absolute size-8 right-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center rounded-full border bg-background shadow-xs hover:bg-accent disabled:pointer-events-none disabled:opacity-50",
        className,
      )}
      ...${props}
    >
      <iconify-icon icon="lucide:chevron-right" width="16"></iconify-icon>
    </button>
  `;
}
