import { html } from 'htm/preact'
import { cn } from './lib/utils.js'
import { Label } from './label.js'

function Field({ label, required, hint, className, children }) {
  return html`
    <div class=${cn("flex flex-col gap-1.5", className)}>
      ${label && html`
        <${Label}>
          ${label}${required && html`<span class="text-destructive ml-0.5">*</span>`}
        </${Label}>
      `}
      ${children}
      ${hint && html`<p class="text-xs text-muted-foreground">${hint}</p>`}
    </div>
  `
}

export { Field }
