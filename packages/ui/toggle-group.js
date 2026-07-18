// HTM UI/toggle-group — grouped toggles with single or multiple selection.
import { createContext } from "preact";
import { useContext, useState } from "preact/hooks";
import { html } from "htm/preact";
import { cn } from "./lib/utils.js";
import { Toggle } from "./toggle.js";

const ToggleGroupContext = createContext(null);

export function ToggleGroup({ type = "single", value, defaultValue, onValueChange, className = "", children, ...props }) {
  const [internalValue, setInternalValue] = useState(defaultValue ?? (type === "multiple" ? [] : ""));
  const currentValue = value !== undefined ? value : internalValue;
  const setValue = (next) => {
    if (value === undefined) setInternalValue(next);
    onValueChange?.(next);
  };
  return html`
    <${ToggleGroupContext.Provider} value=${{ type, value: currentValue, setValue }}>
      <div data-slot="toggle-group" data-type=${type} role=${type === "single" ? "radiogroup" : "group"} class=${cn("inline-flex items-center justify-center gap-1 rounded-md", className)} ...${props}>${children}</div>
    <//>
  `;
}

export function ToggleGroupItem({ value, pressed, onClick, onKeyDown, className = "", children, ...props }) {
  const context = useContext(ToggleGroupContext);
  const selected = context
    ? context.type === "multiple" ? (Array.isArray(context.value) && context.value.includes(value)) : context.value === value
    : Boolean(pressed);
  const handleClick = (event) => {
    if (context && value !== undefined) {
      if (context.type === "multiple") {
        const values = Array.isArray(context.value) ? context.value : [];
        context.setValue(selected ? values.filter((item) => item !== value) : [...values, value]);
      } else if (!selected) context.setValue(value);
    }
    onClick?.(event);
  };
  const handleKeyDown = (event) => {
    if (context?.type === "single" && (event.key === "ArrowRight" || event.key === "ArrowDown" || event.key === "ArrowLeft" || event.key === "ArrowUp" || event.key === "Home" || event.key === "End")) {
      const items = [...event.currentTarget.closest('[role="radiogroup"]')?.querySelectorAll('[role="radio"]:not(:disabled)') || []];
      const index = items.indexOf(event.currentTarget);
      const forward = event.key === "ArrowRight" || event.key === "ArrowDown";
      let target = forward ? items[(index + 1) % items.length] : items[(index - 1 + items.length) % items.length];
      if (event.key === "Home") target = items[0];
      if (event.key === "End") target = items[items.length - 1];
      if (target) {
        event.preventDefault();
        target.focus();
        target.click();
      }
    }
    onKeyDown?.(event);
  };
  return html`<${Toggle} pressed=${selected} role=${context?.type === "single" ? "radio" : undefined} aria-checked=${context?.type === "single" ? selected : undefined} tabindex=${context?.type === "single" && context.value ? (selected ? 0 : -1) : undefined} onClick=${handleClick} onKeyDown=${handleKeyDown} className=${className} ...${props}>${children}<//>`;
}
