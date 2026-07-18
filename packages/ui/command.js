import { createContext } from "preact";
import { useContext, useEffect, useMemo, useRef, useState } from "preact/hooks";
import { html } from "htm/preact";
import { cn } from "./lib/utils.js";

const CommandContext = createContext(null);
let commandItemId = 0;

function textContent(node) {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textContent).join(" ");
  return textContent(node.props?.children);
}

function useCommand() {
  return useContext(CommandContext);
}

export function Command({ className = "", children, ...props }) {
  const [query, setQuery] = useState("");
  const [matches, setMatches] = useState(new Map());

  const registerMatch = (id, matchesQuery) => {
    setMatches((current) => {
      if (current.get(id) === matchesQuery) return current;
      const next = new Map(current);
      next.set(id, matchesQuery);
      return next;
    });
  };

  const unregisterMatch = (id) => {
    setMatches((current) => {
      if (!current.has(id)) return current;
      const next = new Map(current);
      next.delete(id);
      return next;
    });
  };

  const context = useMemo(
    () => ({ query, setQuery, matches, registerMatch, unregisterMatch }),
    [query, matches],
  );

  return html`
    <${CommandContext.Provider} value=${context}>
      <div
        data-slot="command"
        class=${cn(
          "flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground",
          className,
        )}
        ...${props}
      >
        ${children}
      </div>
    <//>
  `;
}

export function CommandInput({
  className = "",
  placeholder = "Type a command or search...",
  value,
  onInput,
  onKeyDown,
  ...props
}) {
  const context = useCommand();
  const currentValue = value ?? context?.query ?? "";

  const moveSelection = (event, direction) => {
    const root = event.currentTarget.closest('[data-slot="command"]');
    const items = [...(root?.querySelectorAll('[data-slot="command-item"]:not([hidden]):not(:disabled)') ?? [])];
    if (!items.length) return;
    event.preventDefault();
    const selected = root.querySelector('[data-slot="command-item"][data-selected="true"]');
    const currentIndex = items.indexOf(selected);
    let nextIndex;
    if (direction === "first") nextIndex = 0;
    else if (direction === "last") nextIndex = items.length - 1;
    else if (currentIndex < 0) nextIndex = direction > 0 ? 0 : items.length - 1;
    else nextIndex = (currentIndex + direction + items.length) % items.length;
    items.forEach((item, index) => item.dataset.selected = String(index === nextIndex));
    items[nextIndex].scrollIntoView({ block: "nearest" });
    event.currentTarget.setAttribute("aria-activedescendant", items[nextIndex].id);
  };

  return html`
    <div class="flex items-center gap-2 border-b px-3" data-slot="command-input-wrapper">
      <iconify-icon icon="lucide:search" width="16" class="text-muted-foreground"></iconify-icon>
      <input
        data-slot="command-input"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded="true"
        value=${currentValue}
        placeholder=${placeholder}
        class=${cn(
          "flex h-9 w-full rounded-md bg-transparent py-2 text-sm outline-none placeholder:text-muted-foreground",
          className,
        )}
        onInput=${(event) => {
          context?.setQuery(event.currentTarget.value);
          const root = event.currentTarget.closest('[data-slot="command"]');
          root?.querySelectorAll('[data-slot="command-item"]').forEach((item) => item.dataset.selected = "false");
          event.currentTarget.removeAttribute("aria-activedescendant");
          onInput?.(event);
        }}
        onKeyDown=${(event) => {
          if (event.key === "ArrowDown") moveSelection(event, 1);
          else if (event.key === "ArrowUp") moveSelection(event, -1);
          else if (event.key === "Home") moveSelection(event, "first");
          else if (event.key === "End") moveSelection(event, "last");
          else if (event.key === "Enter") {
            const selected = event.currentTarget.closest('[data-slot="command"]')?.querySelector('[data-slot="command-item"][data-selected="true"]');
            if (selected) {
              event.preventDefault();
              selected.click();
            }
          } else if (event.key === "Escape" && context?.query) {
            event.preventDefault();
            context.setQuery("");
          }
          onKeyDown?.(event);
        }}
        ...${props}
      />
    </div>
  `;
}

export function CommandList({ className = "", children, ...props }) {
  return html`
    <div
      data-slot="command-list"
      role="listbox"
      class=${cn("max-h-[300px] overflow-y-auto overflow-x-hidden p-1", className)}
      ...${props}
    >
      ${children}
    </div>
  `;
}

export function CommandEmpty({ className = "", children, ...props }) {
  const context = useCommand();
  const hasMatch = [...(context?.matches.values() ?? [])].some(Boolean);
  if (hasMatch) return null;
  return html`
    <div
      data-slot="command-empty"
      class=${cn("py-6 text-center text-sm text-muted-foreground", className)}
      ...${props}
    >
      ${children ?? "No results found."}
    </div>
  `;
}

export function CommandGroup({ heading, className = "", children, ...props }) {
  return html`
    <div data-slot="command-group" role="group" aria-label=${heading} class=${cn("overflow-hidden p-1 text-foreground", className)} ...${props}>
      ${heading && html`<div class="px-2 py-1.5 text-xs font-medium text-muted-foreground">${heading}</div>`}
      ${children}
    </div>
  `;
}

export function CommandItem({ className = "", children, value, onSelect, onClick, disabled = false, ...props }) {
  const context = useCommand();
  const idRef = useRef(`command-item-${++commandItemId}`);
  const label = String(value ?? textContent(children)).trim();
  const matchesQuery = !context?.query || label.toLocaleLowerCase().includes(context.query.trim().toLocaleLowerCase());

  useEffect(() => {
    context?.registerMatch(idRef.current, matchesQuery);
    return () => context?.unregisterMatch(idRef.current);
  }, [matchesQuery]);

  return html`
    <button
      id=${idRef.current}
      type="button"
      data-slot="command-item"
      data-selected="false"
      role="option"
      hidden=${!matchesQuery}
      disabled=${disabled}
      class=${cn(
        "relative flex h-9 w-full cursor-pointer select-none items-center gap-2 rounded-sm px-2 text-left text-sm outline-none hover:bg-accent hover:text-accent-foreground data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground disabled:pointer-events-none disabled:opacity-50",
        className,
      )}
      onClick=${(event) => {
        onSelect?.(value ?? label);
        onClick?.(event);
      }}
      ...${props}
    >
      ${children}
    </button>
  `;
}

export function CommandSeparator({ className = "" }) {
  return html`<div data-slot="command-separator" role="separator" class=${cn("-mx-1 h-px bg-border", className)}></div>`;
}

export function CommandShortcut({ className = "", children, ...props }) {
  return html`
    <span
      data-slot="command-shortcut"
      class=${cn("ml-auto text-xs tracking-widest text-muted-foreground", className)}
      ...${props}
    >
      ${children}
    </span>
  `;
}
