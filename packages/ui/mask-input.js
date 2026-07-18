// HTM UI/mask-input — dependency-free controlled/uncontrolled masked input.
// Mask tokens: # digit, A letter, * alphanumeric. Other characters are literals.
import { html } from "htm/preact";
import { useState } from "preact/hooks";
import { cn } from "./lib/utils.js";

function accepts(token, character) {
  if (token === "#") return /\d/.test(character);
  if (token === "A") return /[A-Za-z]/.test(character);
  if (token === "*") return /[A-Za-z0-9]/.test(character);
  return false;
}

function formatMaskedValue(source, mask) {
  if (!mask) return String(source ?? "");
  const characters = [...String(source ?? "")].filter((character) => /[A-Za-z0-9]/.test(character));
  let result = "";
  let sourceIndex = 0;
  for (const token of mask) {
    if (token === "#" || token === "A" || token === "*") {
      while (sourceIndex < characters.length && !accepts(token, characters[sourceIndex])) sourceIndex += 1;
      if (sourceIndex >= characters.length) break;
      result += characters[sourceIndex];
      sourceIndex += 1;
      continue;
    }
    if (result && sourceIndex < characters.length) result += token;
  }
  return result;
}

export function MaskInput({ mask = "", value, defaultValue = "", onInput, onChange, onValueChange, className = "", ...props }) {
  const controlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(() => formatMaskedValue(defaultValue, mask));
  const current = controlled ? formatMaskedValue(value, mask) : internalValue;
  const update = (event) => {
    const formatted = formatMaskedValue(event.currentTarget.value, mask);
    event.currentTarget.value = formatted;
    if (!controlled) setInternalValue(formatted);
    onValueChange?.(formatted, event);
    onInput?.(event);
    onChange?.(event);
  };
  return html`
    <input
      type="text"
      data-slot="mask-input"
      value=${current}
      maxlength=${mask ? mask.length : undefined}
      onInput=${update}
      class=${cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        className,
      )}
      ...${props}
    />
  `;
}
