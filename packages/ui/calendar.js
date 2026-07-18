// HTM UI/calendar — accessible month grid for selecting dates.
import { useState } from "preact/hooks";
import { html } from "htm/preact";
import { cn } from "./lib/utils.js";

const WEEK = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function monthStart(value) {
  const date = value instanceof Date && !Number.isNaN(value.getTime()) ? value : new Date();
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function Calendar({ month, defaultMonth, selected, onSelect, onMonthChange, disabled = false, className = "", ...props }) {
  const controlled = month !== undefined;
  const initialMonth = monthStart(month ?? defaultMonth);
  const [internalMonth, setInternalMonth] = useState(initialMonth);
  const visibleMonth = controlled ? monthStart(month) : internalMonth;
  const y = visibleMonth.getFullYear();
  const m = visibleMonth.getMonth();
  const first = new Date(y, m, 1);
  const startOffset = first.getDay();
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < startOffset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length < 42) cells.push(null);
  const monthName = visibleMonth.toLocaleString("en-US", { month: "long", year: "numeric" });
  const selectedDay = selected instanceof Date && selected.getFullYear() === y && selected.getMonth() === m ? selected.getDate() : null;
  const isDisabled = (date) => disabled === true || (typeof disabled === "function" && disabled(date));
  const changeMonth = (offset) => {
    const nextMonth = new Date(y, m + offset, 1);
    if (!controlled) setInternalMonth(nextMonth);
    onMonthChange?.(nextMonth);
  };

  return html`
    <div data-slot="calendar" class=${cn("p-3 rounded-md border bg-background w-fit", className)} ...${props}>
      <div class="flex items-center justify-between mb-3 px-1">
        <button type="button" aria-label="Previous month" class="size-7 inline-flex items-center justify-center rounded-md hover:bg-accent" onClick=${() => changeMonth(-1)}>
          <iconify-icon icon="lucide:chevron-left" width="14"></iconify-icon>
        </button>
        <span class="text-sm font-medium">${monthName}</span>
        <button type="button" aria-label="Next month" class="size-7 inline-flex items-center justify-center rounded-md hover:bg-accent" onClick=${() => changeMonth(1)}>
          <iconify-icon icon="lucide:chevron-right" width="14"></iconify-icon>
        </button>
      </div>
      <div class="grid grid-cols-7 gap-1 text-xs text-muted-foreground mb-1">
        ${WEEK.map((d) => html`<div key=${d} class="text-center">${d}</div>`)}
      </div>
      <div class="grid grid-cols-7 gap-1" role="grid" aria-label=${monthName}>
        ${cells.map(
          (d, i) => html`
            <button
              key=${i}
              type="button"
              disabled=${d === null || isDisabled(new Date(y, m, d))}
              aria-pressed=${d !== null && d === selectedDay}
              aria-label=${d === null ? undefined : new Date(y, m, d).toLocaleDateString("en-US", { dateStyle: "full" })}
              tabIndex=${d !== null && (d === selectedDay || (!selectedDay && d === 1)) ? 0 : -1}
              class=${cn(
                "size-8 text-sm rounded-md inline-flex items-center justify-center transition-colors",
                d === null ? "invisible" : "hover:bg-accent",
                d === selectedDay && "bg-primary text-primary-foreground hover:bg-primary/90",
              )}
              onClick=${() => {
                if (d === null) return;
                const date = new Date(y, m, d);
                if (!isDisabled(date)) onSelect?.(date);
              }}
              onKeyDown=${(event) => {
                if (d === null) return;
                let offset;
                if (event.key === "ArrowLeft") offset = -1;
                else if (event.key === "ArrowRight") offset = 1;
                else if (event.key === "ArrowUp") offset = -7;
                else if (event.key === "ArrowDown") offset = 7;
                else if (event.key === "Home") offset = -new Date(y, m, d).getDay();
                else if (event.key === "End") offset = 6 - new Date(y, m, d).getDay();
                if (offset === undefined) return;
                event.preventDefault();
                const targetDate = new Date(y, m, d + offset);
                if (targetDate.getMonth() !== m) {
                  changeMonth(targetDate < first ? -1 : 1);
                  return;
                }
                const target = event.currentTarget.parentElement.querySelector(`[aria-label="${targetDate.toLocaleDateString("en-US", { dateStyle: "full" })}"]`);
                if (target && !target.disabled) target.focus();
              }}
            >
              ${d ?? ""}
            </button>
          `,
        )}
      </div>
    </div>
  `;
}
