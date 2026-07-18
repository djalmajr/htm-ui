// Dice UI extras — small, buildless primitives that do not have a direct
// counterpart in the official shadcn/ui catalog.
import { html } from "htm/preact";
import { useEffect, useRef, useState } from "preact/hooks";
import { positionFloatingContent } from "./lib/floating.js";
import { cn } from "./lib/utils.js";
import { Avatar, AvatarFallback } from "./avatar.js";
import { Badge } from "./badge.js";
import { Button } from "./button.js";
import { Checkbox } from "./checkbox.js";
import { Input } from "./input.js";

export function ActionBar({ children, className = "", ...props }) {
  return html`<div role="toolbar" class=${cn("flex flex-wrap items-center gap-2 rounded-lg border bg-card p-2", className)} ...${props}>${children}</div>`;
}

export function AngleSlider({ value = 45, min = 0, max = 360, onChange, className = "", ...props }) {
  const [local, setLocal] = useState(value);
  const current = onChange ? value : local;
  const update = (event) => {
    const next = Number(event.currentTarget.value);
    setLocal(next);
    onChange?.(next, event);
  };
  return html`
    <label class=${cn("flex w-full max-w-sm flex-col gap-2 text-sm", className)} ...${props}>
      <span class="flex items-center justify-between"><span>Angle</span><output class="font-mono text-xs text-muted-foreground">${current}°</output></span>
      <input type="range" min=${min} max=${max} value=${current} onInput=${update} aria-label="Angle" />
    </label>
  `;
}

export function AvatarGroup({ items = [], max = 4, className = "", ...props }) {
  const visible = items.slice(0, max);
  const remaining = Math.max(0, items.length - visible.length);
  return html`
    <div class=${cn("flex -space-x-2", className)} ...${props}>
      ${visible.map((item, index) => html`<${Avatar} key=${item.id || index} className="ring-2 ring-background"><${AvatarFallback}>${item.initials || item.name?.slice(0, 2) || "?"}<//><//>`)}
      ${remaining ? html`<${Avatar} className="ring-2 ring-background"><${AvatarFallback}>+${remaining}<//><//>` : null}
    </div>
  `;
}

export function BadgeOverflow({ items = [], max = 3, className = "", ...props }) {
  const visible = items.slice(0, max);
  const remaining = Math.max(0, items.length - visible.length);
  return html`<div class=${cn("flex flex-wrap items-center gap-1.5", className)} ...${props}>${visible.map((item) => html`<${Badge} key=${item}>${item}<//>`)}${remaining ? html`<${Badge} variant="secondary">+${remaining} more<//>` : null}</div>`;
}

export function Banner({ title, children, variant = "default", action, className = "", ...props }) {
  const tone = variant === "destructive" ? "border-destructive/40 bg-destructive/10 text-destructive" : variant === "success" ? "border-emerald-500/40 bg-emerald-500/10" : "bg-muted/50";
  return html`<div role="status" class=${cn("flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4 text-sm", tone, className)} ...${props}><div class="min-w-0">${title ? html`<p class="font-medium">${title}</p>` : null}<div class="text-muted-foreground">${children}</div></div>${action || null}</div>`;
}

export function CheckboxGroup({ items = [], value = [], onChange, className = "", ...props }) {
  const [local, setLocal] = useState(value);
  const selected = onChange ? value : local;
  const toggle = (item) => {
    const next = selected.includes(item) ? selected.filter((entry) => entry !== item) : [...selected, item];
    setLocal(next);
    onChange?.(next);
  };
  return html`<div role="group" class=${cn("grid gap-2", className)} ...${props}>${items.map((item) => html`<label key=${item} class="flex items-center gap-2 text-sm"><${Checkbox} checked=${selected.includes(item)} onChange=${() => toggle(item)} /><span>${item}</span></label>`)}</div>`;
}

export function CircularProgress({ value = 0, size = 96, strokeWidth = 8, label, className = "", ...props }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - Math.max(0, Math.min(100, value)) / 100);
  return html`<div class=${cn("relative inline-flex items-center justify-center", className)} style=${{ width: `${size}px`, height: `${size}px` }} role="progressbar" aria-valuenow=${value} aria-valuemin="0" aria-valuemax="100" ...${props}><svg viewBox=${`0 0 ${size} ${size}`} class="size-full -rotate-90"><circle cx=${size / 2} cy=${size / 2} r=${radius} fill="none" stroke="currentColor" stroke-opacity=".12" stroke-width=${strokeWidth} /><circle cx=${size / 2} cy=${size / 2} r=${radius} fill="none" stroke="currentColor" stroke-width=${strokeWidth} stroke-linecap="round" stroke-dasharray=${circumference} stroke-dashoffset=${offset} class="text-primary transition-all" /></svg><span class="absolute text-sm font-semibold">${label ?? `${Math.round(value)}%`}</span></div>`;
}

export function ColorSwatch({ color = "#3b82f6", label, selected = false, onClick, className = "", ...props }) {
  return html`<button type="button" aria-label=${label || color} aria-pressed=${selected} onClick=${onClick} class=${cn("size-8 rounded-full border-2 border-background ring-1 ring-border transition-transform hover:scale-105", selected && "ring-2 ring-primary", className)} style=${{ backgroundColor: color }} ...${props}></button>`;
}

export function ColorPicker({ value = "#3b82f6", onChange, swatches = ["#3b82f6", "#14b8a6", "#f97316", "#a855f7", "#ef4444"], className = "", ...props }) {
  const [local, setLocal] = useState(value);
  const current = onChange ? value : local;
  const update = (next) => { setLocal(next); onChange?.(next); };
  return html`<div class=${cn("flex flex-wrap items-center gap-3", className)} ...${props}><input type="color" value=${current} onInput=${(event) => update(event.currentTarget.value)} aria-label="Choose color" class="size-9 cursor-pointer rounded-md border bg-background p-1" /><div class="flex flex-wrap gap-2">${swatches.map((color) => html`<${ColorSwatch} key=${color} color=${color} selected=${color === current} onClick=${() => update(color)} />`)}</div><code class="rounded bg-muted px-2 py-1 text-xs">${current}</code></div>`;
}

export function CompareSlider({ before = "Before", after = "After", position = 50, className = "", ...props }) {
  const [local, setLocal] = useState(position);
  return html`<div class=${cn("relative h-48 w-full max-w-lg overflow-hidden rounded-lg border", className)} ...${props}><div class="absolute inset-0 flex items-center justify-center bg-muted text-2xl font-semibold text-muted-foreground">${after}</div><div class="absolute inset-y-0 left-0 flex items-center justify-center overflow-hidden bg-primary/20 text-2xl font-semibold" style=${{ width: `${local}%` }}><span class="min-w-[32rem] text-center">${before}</span></div><input type="range" min="0" max="100" value=${local} onInput=${(event) => setLocal(Number(event.currentTarget.value))} aria-label="Compare position" class="absolute inset-x-3 bottom-3" /></div>`;
}

export function Cropper({ src, alt = "Crop preview", className = "", ...props }) {
  return html`<div class=${cn("aspect-video w-full max-w-lg overflow-hidden rounded-lg border bg-muted", className)} ...${props}>${src ? html`<img src=${src} alt=${alt} class="size-full object-cover" />` : html`<div class="flex size-full items-center justify-center text-sm text-muted-foreground">Drop an image to preview the crop</div>`}</div>`;
}

export function Editable({ value = "Click to edit", onChange, placeholder = "Enter a value", className = "", ...props }) {
  const [editing, setEditing] = useState(false);
  const [local, setLocal] = useState(value);
  const current = onChange ? value : local;
  const save = () => { setEditing(false); onChange?.(local); };
  return editing ? html`<div class=${cn("flex items-center gap-2", className)} ...${props}><${Input} value=${local} placeholder=${placeholder} onInput=${(event) => setLocal(event.currentTarget.value)} onKeyDown=${(event) => event.key === "Enter" && save()} autoFocus /><${Button} size="sm" onClick=${save}>Save<//></div>` : html`<button type="button" class=${cn("h-9 rounded-md border border-dashed px-3 text-left text-sm hover:bg-accent", className)} onClick=${() => setEditing(true)} ...${props}>${current || placeholder}<//>`;
}

export function FileUpload({ accept, multiple = false, onFiles, className = "", ...props }) {
  return html`<label class=${cn("flex w-full max-w-lg cursor-pointer flex-col items-center gap-2 rounded-lg border border-dashed p-8 text-center text-sm hover:bg-accent/40", className)} ...${props}><input type="file" accept=${accept} multiple=${multiple} class="sr-only" onChange=${(event) => onFiles?.([...event.currentTarget.files])} /><span class="font-medium">Drop files here or browse</span><span class="text-xs text-muted-foreground">${accept || "Any file type"}</span></label>`;
}

export function FPS({ value = 60, className = "", ...props }) {
  const good = value >= 55;
  return html`<${Badge} variant=${good ? "secondary" : "destructive"} className=${cn("font-mono", className)} ...${props}>${value} FPS<//>`;
}

export function Gauge({ value = 72, max = 100, label = "Score", className = "", ...props }) {
  const percent = Math.max(0, Math.min(100, (value / max) * 100));
  return html`<div class=${cn("flex flex-col items-center gap-2", className)} ...${props}><${CircularProgress} value=${percent} size=${112} label=${value} /><span class="text-xs text-muted-foreground">${label}</span></div>`;
}

export function Kanban({ columns = [], className = "", ...props }) {
  return html`<div class=${cn("grid min-w-[680px] gap-4 md:grid-cols-3", className)} ...${props}>${columns.map((column) => html`<section key=${column.title} class="rounded-lg bg-muted/50 p-3"><h3 class="mb-3 text-sm font-semibold">${column.title}</h3><div class="grid gap-2">${(column.items || []).map((item) => html`<article key=${item} class="rounded-md border bg-card p-3 text-sm shadow-sm">${item}</article>`)}</div></section>`)}</div>`;
}

export function KeyValue({ items = [], className = "", ...props }) {
  return html`<dl class=${cn("grid gap-2 text-sm", className)} ...${props}>${items.map(([key, value]) => html`<div key=${key} class="flex items-baseline justify-between gap-4 border-b pb-2 last:border-0"><dt class="text-muted-foreground">${key}</dt><dd class="font-medium">${value}</dd></div>`)}</dl>`;
}

export function Listbox({ items = [], value, onChange, className = "", ...props }) {
  const [local, setLocal] = useState(value);
  const current = onChange ? value : local;
  const update = (next) => { setLocal(next); onChange?.(next); };
  return html`<select value=${current} onChange=${(event) => update(event.currentTarget.value)} class=${cn("flex h-9 w-full max-w-sm rounded-md border bg-background px-3 text-sm", className)} aria-label="Choose an option" ...${props}>${items.map((item) => html`<option key=${item.value || item} value=${item.value || item}>${item.label || item}</option>`)}</select>`;
}

export function Marquee({ children, className = "", ...props }) {
  return html`<div class=${cn("overflow-hidden whitespace-nowrap rounded-md border", className)} ...${props}><div class="inline-flex min-w-full animate-pulse items-center justify-center gap-8 px-6 py-3 text-sm">${children}</div></div>`;
}

export function Masonry({ items = [], className = "", ...props }) {
  return html`<div class=${cn("columns-1 gap-4 sm:columns-2 lg:columns-3", className)} ...${props}>${items.map((item, index) => html`<div key=${index} class="mb-4 break-inside-avoid rounded-lg border bg-card p-4 text-sm">${item}</div>`)}</div>`;
}

export function MediaPlayer({ src, poster, controls = true, className = "", ...props }) {
  return html`<video src=${src} poster=${poster} controls=${controls} class=${cn("w-full max-w-xl rounded-lg border bg-black", className)} ...${props}></video>`;
}

export function Mention({ value = "", onChange, suggestions = ["@design", "@frontend", "@docs"], "aria-label": ariaLabel = "Message with mention", className = "", ...props }) {
  const [local, setLocal] = useState(value);
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const contentRef = useRef(null);
  const current = onChange ? value : local;
  const update = (next) => { setLocal(next); onChange?.(next); };
  const match = current.match(/(?:^|\s)@(\w*)$/);
  const query = match?.[1]?.toLowerCase() || "";
  const filtered = suggestions.filter((suggestion) => suggestion.slice(1).toLowerCase().includes(query));
  useEffect(() => {
    const root = rootRef.current;
    const handlePointerDown = (event) => { if (!root?.contains(event.target)) setOpen(false); };
    const handleKeyDown = (event) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", handlePointerDown, true);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown, true);
      document.removeEventListener("keydown", handleKeyDown);
    };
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
  }, [open, filtered.length]);
  const selectSuggestion = (suggestion) => {
    const next = match ? `${current.slice(0, match.index)}${match[0].startsWith(" ") ? " " : ""}${suggestion}` : `${current}${suggestion}`;
    update(next);
    setOpen(false);
  };
  return html`
    <div ref=${rootRef} class=${cn("relative w-full max-w-lg", className)} ...${props}>
      <${Input}
        value=${current}
        aria-label=${ariaLabel}
        placeholder="Mention a teammate..."
        onInput=${(event) => {
          const next = event.currentTarget.value;
          update(next);
          setOpen(/(?:^|\s)@\w*$/.test(next));
        }}
      />
      ${open && filtered.length ? html`<div ref=${contentRef} class="fixed z-50 max-h-60 overflow-auto rounded-md border bg-popover p-1 shadow-md">${filtered.map((suggestion) => html`<button type="button" key=${suggestion} class="block h-9 w-full rounded px-2 text-left text-sm hover:bg-accent" onClick=${() => selectSuggestion(suggestion)}>${suggestion}</button>`)}</div>` : null}
    </div>
  `;
}

export function PhoneInput({ value = "", onChange, className = "", ...props }) {
  const [local, setLocal] = useState(value);
  const current = onChange ? value : local;
  const update = (next) => { setLocal(next); onChange?.(next); };
  return html`<${Input} type="tel" inputMode="tel" value=${current} onInput=${(event) => update(event.currentTarget.value)} placeholder="+55 (11) 99999-9999" className=${cn("max-w-sm", className)} ...${props} />`;
}

function qrMatrix(value, size = 11) {
  let seed = [...String(value)].reduce((sum, char) => sum + char.charCodeAt(0), 0) || 17;
  return Array.from({ length: size * size }, (_, index) => { seed = (seed * 1664525 + 1013904223) % 4294967296; return ((seed + index) % 5) < 2; });
}

export function QRCode({ value = "htm-ui", size = 11, className = "", ...props }) {
  return html`<div role="img" aria-label=${`QR code for ${value}`} class=${cn("grid aspect-square w-40 gap-0.5 rounded-md border bg-white p-2", className)} style=${{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }} ...${props}>${qrMatrix(value, size).map((filled, index) => html`<span key=${index} class=${filled ? "bg-black" : "bg-white"}></span>`)}</div>`;
}

export function Rating({ value = 0, max = 5, onChange, readOnly = false, className = "", ...props }) {
  const [local, setLocal] = useState(value);
  const current = onChange ? value : local;
  const update = (next) => { setLocal(next); onChange?.(next); };
  const handleKeyDown = (event, index) => {
    let next;
    if (event.key === "ArrowRight" || event.key === "ArrowUp") next = Math.min(max, index + 2);
    if (event.key === "ArrowLeft" || event.key === "ArrowDown") next = Math.max(1, index);
    if (event.key === "Home") next = 1;
    if (event.key === "End") next = max;
    if (next === undefined) return;
    event.preventDefault();
    update(next);
    event.currentTarget.parentElement.children[next - 1]?.focus();
  };
  return html`<div role="radiogroup" aria-label="Rating" class=${cn("inline-flex items-center gap-1", className)} ...${props}>${Array.from({ length: max }, (_, index) => html`<button type="button" role="radio" aria-checked=${index + 1 === current} tabindex=${index + 1 === current || (!current && index === 0) ? 0 : -1} key=${index} disabled=${readOnly} aria-label=${`${index + 1} stars`} onClick=${() => update(index + 1)} onKeyDown=${(event) => handleKeyDown(event, index)} class=${cn("text-2xl leading-none transition-colors", index < current ? "text-amber-500" : "text-muted-foreground/30")}>★</button>`)}</div>`;
}

export function RelativeTimeCard({ date = new Date(), label = "Updated", className = "", ...props }) {
  const time = date instanceof Date ? date : new Date(date);
  const delta = Math.max(0, Date.now() - time.getTime());
  const minutes = Math.floor(delta / 60000);
  const text = minutes < 1 ? "just now" : minutes < 60 ? `${minutes}m ago` : `${Math.floor(minutes / 60)}h ago`;
  return html`<div class=${cn("rounded-lg border bg-card p-4", className)} ...${props}><p class="text-xs text-muted-foreground">${label}</p><p class="font-medium">${text}</p></div>`;
}

export function ScrollSpy({ items = [], className = "", ...props }) {
  return html`<nav aria-label="On this page" class=${cn("grid gap-1 border-l pl-3 text-sm", className)} ...${props}>${items.map((item) => html`<a key=${item.id || item.href} href=${item.href || `#${item.id}`} class="py-1 text-muted-foreground hover:text-foreground">${item.label || item}</a>`)}</nav>`;
}

export function Scroller({ children, className = "", ...props }) {
  return html`<div class=${cn("max-h-64 overflow-auto rounded-lg border p-4", className)} ...${props}>${children}</div>`;
}

export function SegmentedInput({ value = "", length = 6, onChange, className = "", ...props }) {
  const valueChars = Array.from({ length }, (_, index) => /\d/.test(String(value)[index] || "") ? String(value)[index] : "");
  const [localChars, setLocalChars] = useState(valueChars);
  const chars = onChange ? valueChars : localChars;
  const commit = (nextChars) => {
    const next = nextChars.map((slot) => slot || " ").join("").trimEnd();
    setLocalChars(nextChars);
    onChange?.(next);
  };
  const update = (index, rawValue, input) => {
    const digit = rawValue.replace(/\D/g, "").slice(-1);
    const nextChars = [...chars];
    nextChars[index] = digit;
    commit(nextChars);
    if (digit && index < length - 1) input.parentElement.children[index + 1]?.focus();
  };
  const handleKeyDown = (event, index) => {
    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      event.currentTarget.parentElement.children[index - 1]?.focus();
    }
    if (event.key === "ArrowRight" && index < length - 1) {
      event.preventDefault();
      event.currentTarget.parentElement.children[index + 1]?.focus();
    }
    if (event.key === "Backspace" && !chars[index] && index > 0) {
      event.preventDefault();
      const nextChars = [...chars];
      nextChars[index - 1] = "";
      commit(nextChars);
      event.currentTarget.parentElement.children[index - 1]?.focus();
    }
  };
  const handlePaste = (event, index) => {
    const digits = event.clipboardData?.getData("text").replace(/\D/g, "").slice(0, length - index);
    if (!digits) return;
    event.preventDefault();
    const nextChars = [...chars];
    [...digits].forEach((digit, offset) => { nextChars[index + offset] = digit; });
    commit(nextChars);
    const focusIndex = Math.min(index + digits.length, length - 1);
    event.currentTarget.parentElement.children[focusIndex]?.focus();
  };
  return html`
    <div class=${cn("flex items-center gap-2", className)} ...${props}>
      ${chars.map((char, index) => html`
        <input
          key=${index}
          type="text"
          value=${char}
          maxLength="1"
          inputMode="numeric"
          pattern="[0-9]*"
          autocomplete="one-time-code"
          onInput=${(event) => update(index, event.currentTarget.value, event.currentTarget)}
          onKeyDown=${(event) => handleKeyDown(event, index)}
          onPaste=${(event) => handlePaste(event, index)}
          class="size-9 rounded-md border bg-background text-center text-lg font-semibold"
          aria-label=${`Digit ${index + 1}`}
        />
      `)}
    </div>
  `;
}

export function SelectionToolbar({ selectedCount = 0, children, className = "", ...props }) {
  if (!selectedCount) return null;
  return html`<div role="toolbar" class=${cn("flex items-center justify-between gap-3 rounded-lg border bg-card px-3 py-2 text-sm shadow-sm", className)} ...${props}><span>${selectedCount} selected</span><div class="flex items-center gap-1">${children}</div></div>`;
}

export function Sortable({ items = [], onChange, className = "", ...props }) {
  const [local, setLocal] = useState(items);
  const list = onChange ? items : local;
  const move = (index, delta) => { const next = [...list]; const target = index + delta; if (target < 0 || target >= next.length) return; [next[index], next[target]] = [next[target], next[index]]; setLocal(next); onChange?.(next); };
  return html`<div class=${cn("grid gap-2", className)} ...${props}>${list.map((item, index) => html`<div key=${item.id || item} class="flex items-center justify-between rounded-md border bg-card px-3 py-2 text-sm"><span>${item.label || item}</span><span class="flex gap-1"><button type="button" aria-label="Move up" class="inline-flex size-8 items-center justify-center rounded-md hover:bg-accent" onClick=${() => move(index, -1)}>↑</button><button type="button" aria-label="Move down" class="inline-flex size-8 items-center justify-center rounded-md hover:bg-accent" onClick=${() => move(index, 1)}>↓</button></span></div>`)}</div>`;
}

export function SpeedDial({ actions = [], side = "top", align = "end", sideOffset = 8, triggerLabel = "Open actions", triggerContent = "+", triggerClassName = "", defaultOpen = false, className = "", onToggle, ...props }) {
  const rootRef = useRef(null);
  const contentRef = useRef(null);
  useEffect(() => {
    const root = rootRef.current;
    const content = contentRef.current;
    const trigger = root?.querySelector('[data-slot="speed-dial-trigger"]');
    if (!root || !content || !trigger) return;
    let animationFrame;
    const position = () => positionFloatingContent(content, trigger, { side, align, sideOffset });
    const handleToggle = () => {
      if (!root.open) return;
      position();
      animationFrame = requestAnimationFrame(position);
    };
    const handlePointerDown = (event) => {
      if (root.open && !root.contains(event.target)) root.removeAttribute("open");
    };
    const handleKeyDown = (event) => {
      if (event.key !== "Escape" || !root.open) return;
      event.preventDefault();
      root.removeAttribute("open");
      trigger.focus();
    };
    const handleViewportChange = () => { if (root.open) position(); };
    root.addEventListener("toggle", handleToggle);
    document.addEventListener("pointerdown", handlePointerDown, true);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleViewportChange);
    window.addEventListener("scroll", handleViewportChange, true);
    if (root.open) {
      position();
      animationFrame = requestAnimationFrame(position);
    }
    return () => {
      cancelAnimationFrame(animationFrame);
      root.removeEventListener("toggle", handleToggle);
      document.removeEventListener("pointerdown", handlePointerDown, true);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleViewportChange);
      window.removeEventListener("scroll", handleViewportChange, true);
    };
  }, [side, align, sideOffset]);
  return html`
    <details ref=${rootRef} data-slot="speed-dial" class=${cn("relative inline-block", className)} open=${defaultOpen} ...${props} onToggle=${onToggle}>
      <summary data-slot="speed-dial-trigger" aria-label=${triggerLabel} class=${cn("flex size-10 cursor-pointer list-none items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md", triggerClassName)}>${triggerContent}</summary>
      <div ref=${contentRef} data-slot="speed-dial-content" class="fixed z-50 grid max-h-[calc(100vh-1rem)] min-w-36 gap-1 overflow-auto rounded-lg border bg-popover p-1 shadow-lg">
        ${actions.map((action) => html`<button type="button" key=${action.label} class="h-9 rounded px-3 text-left text-sm hover:bg-accent" onClick=${(event) => { action.onClick?.(event); if (!event.defaultPrevented) rootRef.current?.removeAttribute("open"); }}>${action.label}</button>`)}
      </div>
    </details>
  `;
}

export function Stack({ children, className = "", ...props }) {
  return html`<div class=${cn("flex flex-col gap-3", className)} ...${props}>${children}</div>`;
}

export function Stat({ label, value, trend, className = "", ...props }) {
  return html`<div class=${cn("rounded-lg border bg-card p-4", className)} ...${props}><p class="text-sm text-muted-foreground">${label}</p><p class="mt-1 text-2xl font-semibold tracking-tight">${value}</p>${trend ? html`<p class="mt-1 text-xs text-emerald-600">${trend}</p>` : null}</div>`;
}

export function Status({ status = "online", label, className = "", ...props }) {
  const tone = status === "offline" || status === "error" ? "destructive" : status === "busy" ? "outline" : "secondary";
  return html`<${Badge} variant=${tone} className=${cn("gap-1.5", className)} ...${props}><span class="size-1.5 rounded-full bg-current"></span>${label || status}<//>`;
}

export function Stepper({ steps = [], current = 0, className = "", ...props }) {
  return html`<ol class=${cn("flex flex-wrap items-center gap-2", className)} ...${props}>${steps.map((step, index) => html`<li key=${step} class="flex items-center gap-2 text-sm"><span class=${cn("flex size-7 items-center justify-center rounded-full border text-xs", index <= current && "border-primary bg-primary text-primary-foreground")}>${index + 1}</span><span class=${index <= current ? "font-medium" : "text-muted-foreground"}>${step}</span>${index < steps.length - 1 ? html`<span class="text-muted-foreground">/</span>` : null}</li>`)}</ol>`;
}

export function Swap({ first = "On", second = "Off", swapped, defaultSwapped = false, onSwappedChange, onClick, className = "", ...props }) {
  const [localSwapped, setLocalSwapped] = useState(defaultSwapped);
  const current = swapped === undefined ? localSwapped : swapped;
  const toggle = (event) => {
    const next = !current;
    if (swapped === undefined) setLocalSwapped(next);
    onSwappedChange?.(next, event);
    onClick?.(event);
  };
  return html`<button type="button" aria-pressed=${current} class=${cn("h-9 rounded-md border px-3 text-sm transition-colors hover:bg-accent", className)} onClick=${toggle} ...${props}>${current ? second : first}<//>`;
}

export function TagsInput({ value = [], onChange, placeholder = "Add tag…", inputAriaLabel = "Add tag", "aria-label": ariaLabel = "Tags", className = "", ...props }) {
  const [local, setLocal] = useState(value);
  const [input, setInput] = useState("");
  const tags = onChange ? value : local;
  const update = (next) => { setLocal(next); onChange?.(next); };
  const add = () => { const tag = input.trim(); if (tag && !tags.includes(tag)) update([...tags, tag]); setInput(""); };
  return html`<div role="group" aria-label=${ariaLabel} class=${cn("flex min-h-9 w-full max-w-lg flex-wrap items-center gap-1.5 rounded-md border bg-background p-1", className)} ...${props}>${tags.map((tag) => html`<${Badge} key=${tag} variant="secondary" className="gap-1">${tag}<button type="button" aria-label=${`Remove ${tag}`} onClick=${() => update(tags.filter((entry) => entry !== tag))}>×</button><//>`)}<input aria-label=${inputAriaLabel} value=${input} placeholder=${tags.length ? "" : placeholder} onInput=${(event) => setInput(event.currentTarget.value)} onKeyDown=${(event) => { if (event.key === "Enter" || event.key === ",") { event.preventDefault(); add(); } if (event.key === "Backspace" && !input && tags.length) update(tags.slice(0, -1)); }} class="min-w-24 flex-1 border-0 bg-transparent px-1 text-sm outline-none" /></div>`;
}

export function TimePicker({ value = "09:00", onChange, className = "", ...props }) {
  const [local, setLocal] = useState(value);
  const current = onChange ? value : local;
  const update = (next) => { setLocal(next); onChange?.(next); };
  return html`<input type="time" value=${current} onInput=${(event) => update(event.currentTarget.value)} class=${cn("h-9 rounded-md border bg-background px-3 text-sm", className)} ...${props} />`;
}

export function Timeline({ items = [], className = "", ...props }) {
  return html`<ol class=${cn("grid gap-5 border-l pl-5", className)} ...${props}>${items.map((item, index) => html`<li key=${index} class="relative"><span class="absolute -left-[1.6rem] top-1 size-3 rounded-full border-2 border-background bg-primary ring-1 ring-primary"></span><p class="text-sm font-medium">${item.title || item}</p>${item.description ? html`<p class="mt-1 text-sm text-muted-foreground">${item.description}</p>` : null}</li>`)}</ol>`;
}

export function Tour({ steps = [], className = "", onComplete, ...props }) {
  const [index, setIndex] = useState(0);
  const [complete, setComplete] = useState(false);
  const step = steps[index] || { title: "Tour complete", description: "You have seen all the highlights." };
  const finish = () => {
    setComplete(true);
    onComplete?.();
  };
  const restart = () => {
    setIndex(0);
    setComplete(false);
  };
  return html`<div class=${cn("max-w-sm rounded-lg border bg-card p-4 shadow-sm", className)} ...${props}>${complete
    ? html`<p class="text-sm font-semibold">Tour complete</p><p class="mt-1 text-sm text-muted-foreground">You have seen all the highlights.</p><div class="mt-4 flex justify-end"><${Button} size="sm" variant="outline" onClick=${restart}>Restart<//></div>`
    : html`<p class="text-sm font-semibold">${step.title}</p><p class="mt-1 text-sm text-muted-foreground">${step.description}</p><div class="mt-4 flex items-center justify-between"><span class="text-xs text-muted-foreground">${Math.min(index + 1, steps.length)} / ${steps.length}</span><${Button} size="sm" onClick=${index >= steps.length - 1 ? finish : () => setIndex(index + 1)}>${index >= steps.length - 1 ? "Done" : "Next"}<//></div>`}</div>`;
}
