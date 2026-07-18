// HTM UI/tabs — lightweight controlled/uncontrolled tabs.
import { createContext } from "preact";
import { useContext, useState } from "preact/hooks";
import { html } from "htm/preact";
import { cn } from "./lib/utils.js";

const TabsContext = createContext(null);

export function Tabs({ defaultValue, value, onValueChange, className = "", children, ...props }) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = value !== undefined ? value : internalValue;
  const setValue = (next) => {
    if (value === undefined) setInternalValue(next);
    onValueChange?.(next);
  };
  return html`
    <${TabsContext.Provider} value=${{ value: currentValue, setValue }}>
      <div data-slot="tabs" class=${cn("flex flex-col gap-2", className)} ...${props}>${children}</div>
    <//>
  `;
}

export function TabsList({ className = "", children, ...props }) {
  return html`
    <div
      data-slot="tabs-list"
      role="tablist"
      class=${cn(
        "bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-lg p-[3px]",
        className,
      )}
      ...${props}
    >
      ${children}
    </div>
  `;
}

export function TabsTrigger({ active = false, className = "", children, ...props }) {
  const context = useContext(TabsContext);
  const { value, onClick, onKeyDown, ...buttonProps } = props;
  const isActive = context && value !== undefined ? context.value === value : active;
  return html`
    <button
      type="button"
      role="tab"
      data-slot="tabs-trigger"
      data-state=${isActive ? "active" : "inactive"}
      aria-selected=${isActive}
      tabindex=${isActive ? 0 : -1}
      class=${cn(
        "data-[state=active]:bg-background text-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] disabled:pointer-events-none disabled:opacity-50 data-[state=active]:shadow-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      onClick=${(event) => {
        if (context && value !== undefined) context.setValue(value);
        onClick?.(event);
      }}
      onKeyDown=${(event) => {
        const tabs = [...event.currentTarget.closest('[role="tablist"]')?.querySelectorAll('[role="tab"]:not(:disabled)') || []];
        const index = tabs.indexOf(event.currentTarget);
        let target;
        if (event.key === "ArrowRight") target = tabs[(index + 1) % tabs.length];
        if (event.key === "ArrowLeft") target = tabs[(index - 1 + tabs.length) % tabs.length];
        if (event.key === "Home") target = tabs[0];
        if (event.key === "End") target = tabs[tabs.length - 1];
        if (target) {
          event.preventDefault();
          target.focus();
          target.click();
        }
        onKeyDown?.(event);
      }}
      ...${buttonProps}
    >
      ${children}
    </button>
  `;
}

export function TabsContent({ value, forceMount = false, className = "", children, ...props }) {
  const context = useContext(TabsContext);
  const active = context ? context.value === value : forceMount;
  if (!active && !forceMount) return null;
  return html`
    <div data-slot="tabs-content" role="tabpanel" hidden=${!active} class=${cn("outline-none", className)} ...${props}>
      ${children}
    </div>
  `;
}
