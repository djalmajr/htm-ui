// HTM UI/combobox — an accessible, dependency-free searchable listbox.
import { useEffect, useRef, useState } from "preact/hooks";
import { html } from "htm/preact";
import { positionFloatingContent } from "./lib/floating.js";
import { cn } from "./lib/utils.js";

function optionFrom(item) {
  if (typeof item === "string") return { value: item, label: item, disabled: false };
  return { value: item.value, label: item.label ?? item.value, disabled: Boolean(item.disabled) };
}

function itemGroups(items) {
  const groups = [];
  for (const item of items) {
    if (item && typeof item === "object" && Array.isArray(item.items)) {
      groups.push({ label: item.label, items: item.items.map(optionFrom) });
    } else {
      const current = groups.find((group) => group.label === undefined);
      if (current) current.items.push(optionFrom(item));
      else groups.unshift({ items: [optionFrom(item)] });
    }
  }
  return groups;
}

export function Combobox({
  id,
  items,
  options,
  value,
  defaultValue,
  onValueChange,
  onOpenChange,
  multiple = false,
  showClear = false,
  invalid = false,
  disabled = false,
  className = "",
  placeholder = "Select...",
  emptyText = "No results found.",
  ...props
}) {
  const inputId = id || `combobox-${Math.random().toString(36).slice(2, 8)}`;
  const listId = `${inputId}-listbox`;
  const sourceItems = items ?? options ?? [];
  const groups = itemGroups(sourceItems);
  const allOptions = groups.flatMap((group) => group.items);
  const initial = defaultValue ?? (multiple ? [] : "");
  const [internalValue, setInternalValue] = useState(initial);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef(null);
  const contentRef = useRef(null);
  const selected = value !== undefined ? value : internalValue;
  const selectedValues = multiple ? (Array.isArray(selected) ? selected : []) : [selected];
  const selectedOptions = allOptions.filter((item) => selectedValues.includes(item.value));
  const selectedLabel = selectedOptions[0]?.label ?? "";
  const displayValue = multiple || open ? query : query || selectedLabel;
  const normalizedQuery = query.trim().toLowerCase();
  const filteredGroups = groups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => item.label.toLowerCase().includes(normalizedQuery)),
    }))
    .filter((group) => group.items.length > 0);
  const filteredOptions = filteredGroups.flatMap((group) => group.items);

  useEffect(() => {
    const handleOutside = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const content = contentRef.current;
    if (!open || !root || !content) return;
    let animationFrame;
    const position = () => {
      content.style.width = `${root.getBoundingClientRect().width}px`;
      positionFloatingContent(content, root, { side: "bottom", align: "start", sideOffset: 4 });
    };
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
  }, [open, filteredOptions.length]);

  const updateOpen = (next) => {
    setOpen(next);
    onOpenChange?.(next);
  };

  const updateValue = (next) => {
    if (value === undefined) setInternalValue(next);
    onValueChange?.(next);
  };

  const selectOption = (item) => {
    if (item.disabled) return;
    if (multiple) {
      const next = selectedValues.includes(item.value)
        ? selectedValues.filter((entry) => entry !== item.value)
        : [...selectedValues, item.value];
      updateValue(next);
      setQuery("");
      updateOpen(true);
      return;
    }
    updateValue(item.value);
    setQuery("");
    updateOpen(false);
  };

  const clearValue = () => {
    updateValue(multiple ? [] : "");
    setQuery("");
    updateOpen(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      updateOpen(true);
      setActiveIndex((index) => Math.min(index + 1, Math.max(filteredOptions.length - 1, 0)));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      updateOpen(true);
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (event.key === "Enter" && open && filteredOptions[activeIndex]) {
      event.preventDefault();
      selectOption(filteredOptions[activeIndex]);
    } else if (event.key === "Escape") {
      updateOpen(false);
    } else if (event.key === "Backspace" && multiple && !query && selectedValues.length > 0) {
      updateValue(selectedValues.slice(0, -1));
    }
  };

  let optionIndex = -1;
  return html`
    <div ref=${rootRef} data-slot="combobox" class=${cn("relative w-full", className)}>
      <div
        class=${cn(
          "flex min-h-9 w-full items-center gap-1 rounded-md border bg-transparent px-3 py-1 shadow-xs transition-colors",
          "focus-within:border-ring focus-within:ring-ring/50 focus-within:ring-[3px]",
          invalid && "border-destructive focus-within:border-destructive focus-within:ring-destructive/20",
          disabled && "cursor-not-allowed opacity-50",
        )}
      >
        ${multiple && selectedOptions.map((item) => html`
          <span key=${item.value} class="inline-flex items-center rounded-sm bg-muted px-1.5 py-0.5 text-xs font-medium">
            ${item.label}
            <button type="button" aria-label=${`Remove ${item.label}`} class="ml-1 text-muted-foreground hover:text-foreground" disabled=${disabled} onClick=${() => selectOption(item)}>×</button>
          </span>
        `)}
        <input
          id=${inputId}
          role="combobox"
          aria-autocomplete="list"
          aria-controls=${listId}
          aria-expanded=${open}
          aria-invalid=${invalid ? "true" : undefined}
          aria-activedescendant=${open && filteredOptions[activeIndex] ? `${listId}-${filteredOptions[activeIndex].value}` : undefined}
          placeholder=${multiple && selectedOptions.length ? "" : placeholder}
          value=${displayValue}
          disabled=${disabled}
          class="min-w-0 flex-1 bg-transparent py-1 text-sm outline-none placeholder:text-muted-foreground"
          onFocus=${() => { if (!disabled) updateOpen(true); }}
          onInput=${(event) => { setQuery(event.currentTarget.value); setActiveIndex(0); if (!disabled) updateOpen(true); }}
          onKeyDown=${handleKeyDown}
          ...${props}
        />
        ${showClear && (selectedOptions.length > 0 || query) && html`
          <button type="button" aria-label="Clear selection" class="shrink-0 rounded-sm p-1 text-muted-foreground hover:text-foreground" disabled=${disabled} onClick=${clearValue}>×</button>
        `}
        <button type="button" aria-label=${open ? "Close combobox" : "Open combobox"} aria-haspopup="listbox" class="shrink-0 rounded-sm p-1 text-muted-foreground hover:text-foreground" disabled=${disabled} onMouseDown=${(event) => event.preventDefault()} onClick=${() => updateOpen(!open)}>
          <iconify-icon icon="lucide:chevrons-up-down" width="16"></iconify-icon>
        </button>
      </div>
      ${open && html`
        <div ref=${contentRef} id=${listId} role="listbox" aria-label=${placeholder} class="fixed z-50 max-h-60 overflow-auto rounded-md border bg-popover p-1 text-popover-foreground shadow-md">
          ${filteredGroups.length === 0
            ? html`<div data-slot="combobox-empty" class="px-2 py-6 text-center text-sm text-muted-foreground">${emptyText}</div>`
            : filteredGroups.map((group) => html`
                <div key=${group.label ?? "default"} data-slot="combobox-group">
                  ${group.label && html`<div class="px-2 py-1.5 text-xs font-medium text-muted-foreground">${group.label}</div>`}
                  ${group.items.map((item) => {
                    optionIndex += 1;
                    const currentIndex = optionIndex;
                    const isSelected = selectedValues.includes(item.value);
                    return html`
                      <div
                        id=${`${listId}-${item.value}`}
                        key=${item.value}
                        role="option"
                        aria-selected=${isSelected}
                        aria-disabled=${item.disabled ? "true" : undefined}
                        data-slot="combobox-item"
                        class=${cn(
                          "relative flex h-9 cursor-pointer select-none items-center gap-2 rounded-sm px-2 text-sm outline-none",
                          currentIndex === activeIndex && "bg-accent text-accent-foreground",
                          item.disabled && "pointer-events-none opacity-50",
                        )}
                        onMouseEnter=${() => setActiveIndex(currentIndex)}
                        onMouseDown=${(event) => event.preventDefault()}
                        onClick=${() => selectOption(item)}
                      >
                        <iconify-icon icon="lucide:check" width="16" class=${cn("opacity-0", isSelected && "opacity-100")}></iconify-icon>
                        <span>${item.label}</span>
                      </div>
                    `;
                  })}
                </div>
              `)}
        </div>
      `}
    </div>
  `;
}
