// HTM UI/date-picker — a calendar popover for choosing a single date.
import { useEffect, useRef, useState } from "preact/hooks";
import { html } from "htm/preact";
import { Calendar } from "./calendar.js";
import { positionFloatingContent } from "./lib/floating.js";
import { cn } from "./lib/utils.js";

function toDateValue(value) {
  if (!value) return undefined;
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value;
  if (typeof value === "string") {
    const match = value.slice(0, 10).match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (match) return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  }
  return undefined;
}

function toInputValue(value) {
  const date = toDateValue(value);
  if (!date) return "";
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDate(value) {
  return value?.toLocaleDateString(undefined, { year: "numeric", month: "2-digit", day: "2-digit" }) || "";
}

export function DatePicker({ value, defaultValue, onChange, placeholder = "Pick a date", disabled = false, className = "", ...props }) {
  const controlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(() => toDateValue(defaultValue));
  const selectedDate = toDateValue(controlled ? value : internalValue);
  const [open, setOpen] = useState(false);
  const [visibleMonth, setVisibleMonth] = useState(() => selectedDate || new Date());
  const rootRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const handleOutside = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      rootRef.current?.querySelector('[data-slot="date-picker-trigger"]')?.focus();
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const content = contentRef.current;
    const trigger = root?.querySelector('[data-slot="date-picker-trigger"]');
    if (!open || !content || !trigger) return;
    let animationFrame;
    const position = () => positionFloatingContent(content, trigger, { side: "bottom", align: "start", sideOffset: 8 });
    const handleViewportChange = () => position();
    position();
    animationFrame = requestAnimationFrame(position);
    window.addEventListener("resize", handleViewportChange);
    window.addEventListener("scroll", handleViewportChange, true);
    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", handleViewportChange);
      window.removeEventListener("scroll", handleViewportChange, true);
    };
  }, [open, visibleMonth]);

  const selectDate = (date) => {
    if (disabled) return;
    if (!controlled) setInternalValue(date);
    setVisibleMonth(date);
    setOpen(false);
    onChange?.(date, toInputValue(date));
  };

  return html`
    <div ref=${rootRef} data-slot="date-picker" class=${cn("relative inline-flex min-w-56", className)}>
      <button
        type="button"
        data-slot="date-picker-trigger"
        aria-label=${placeholder}
        aria-haspopup="dialog"
        aria-expanded=${open}
        disabled=${disabled}
        class=${cn(
          "inline-flex h-9 w-full items-center justify-start gap-2 rounded-md border border-input bg-transparent px-3 text-left text-sm font-normal shadow-xs transition-colors",
          "hover:bg-accent hover:text-accent-foreground focus-visible:border-ring focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
          !selectedDate && "text-muted-foreground",
          disabled && "cursor-not-allowed opacity-50",
        )}
        onClick=${() => {
          if (!disabled) {
            if (selectedDate) setVisibleMonth(selectedDate);
            setOpen(!open);
          }
        }}
        ...${props}
      >
        <iconify-icon icon="lucide:calendar" width="16" class="text-muted-foreground"></iconify-icon>
        <span>${selectedDate ? formatDate(selectedDate) : placeholder}</span>
      </button>
      ${open && html`
        <div ref=${contentRef} data-slot="date-picker-content" role="dialog" aria-label=${placeholder} class="fixed z-50 max-h-[calc(100vh-1rem)] max-w-[calc(100vw-1rem)] overflow-auto rounded-md border bg-popover text-popover-foreground shadow-md">
          <${Calendar} month=${visibleMonth} selected=${selectedDate} onSelect=${selectDate} onMonthChange=${setVisibleMonth} />
        </div>
      `}
    </div>
  `;
}
