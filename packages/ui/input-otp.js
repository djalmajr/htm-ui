// HTM UI/input-otp — single-digit input grid. No dependency on input-otp lib.
// Auto-advances on type and auto-returns on Backspace.
import { useState } from "preact/hooks";
import { html } from "htm/preact";
import { cn } from "./lib/utils.js";

export function InputOTP({ length = 6, className = "", value, defaultValue = "", onChange, ...props }) {
  const toSlots = (source) => Array.from({ length }, (_, index) => /\d/.test(String(source)[index] || "") ? String(source)[index] : "");
  const [internalSlots, setInternalSlots] = useState(() => toSlots(defaultValue));
  const currentSlots = value !== undefined ? toSlots(value) : internalSlots;
  const commit = (nextSlots) => {
    if (value === undefined) setInternalSlots(nextSlots);
    onChange?.(nextSlots.map((slot) => slot || " ").join("").trimEnd());
  };
  function handleInput(e, idx) {
    const v = e.target.value.slice(-1).replace(/\D/g, "");
    const next = [...currentSlots];
    next[idx] = v;
    commit(next);
    if (v && idx < length - 1) {
      e.target.parentElement.children[idx + 1]?.focus();
    }
  }
  function handleKey(e, idx) {
    if (e.key === "ArrowLeft" && idx > 0) {
      e.preventDefault();
      e.target.parentElement.children[idx - 1]?.focus();
    }
    if (e.key === "ArrowRight" && idx < length - 1) {
      e.preventDefault();
      e.target.parentElement.children[idx + 1]?.focus();
    }
    if (e.key === "Backspace") {
      e.preventDefault();
      const target = (currentSlots[idx] || idx === 0) ? idx : idx - 1;
      const next = [...currentSlots];
      next[target] = "";
      commit(next);
      e.target.parentElement.children[target]?.focus();
    }
  }
  function handlePaste(e, idx) {
    const digits = e.clipboardData?.getData("text").replace(/\D/g, "").slice(0, length - idx);
    if (!digits) return;
    e.preventDefault();
    const next = [...currentSlots];
    [...digits].forEach((digit, offset) => { next[idx + offset] = digit; });
    commit(next);
    e.target.parentElement.children[Math.min(idx + digits.length, length - 1)]?.focus();
  }
  return html`
    <div
      data-slot="input-otp"
      class=${cn("flex items-center", className)}
      ...${props}
    >
      ${Array.from({ length }).map(
        (_, i) => html`
          <input
            key=${i}
            type="text"
            inputmode="numeric"
            maxlength="1"
            value=${currentSlots[i] ?? ""}
            onInput=${(e) => handleInput(e, i)}
            onKeyDown=${(e) => handleKey(e, i)}
            onPaste=${(e) => handlePaste(e, i)}
            aria-label=${`Digit ${i + 1}`}
            class=${cn(
              "size-9 text-center text-sm border-y border-r border-input shadow-xs outline-none transition-all",
              "first:rounded-l-md first:border-l last:rounded-r-md",
              "focus-visible:z-10 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
            )}
          />
        `,
      )}
    </div>
  `;
}

export function InputOTPSeparator() {
  return html`<div role="separator" class="flex items-center px-1"><iconify-icon icon="lucide:minus" width="16"></iconify-icon></div>`;
}
