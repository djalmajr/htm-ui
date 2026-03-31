import { html } from 'htm/preact'
import { useCallback, useEffect } from 'preact/hooks'
import { cn } from './lib/utils.js'

function Dialog({ open, onOpenChange, children }) {
  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') onOpenChange?.(false)
  }, [onOpenChange])

  useEffect(() => {
    if (open) {
      document.addEventListener('keydown', handleKeyDown)
      return () => document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, handleKeyDown])

  if (!open) return null
  return children
}

function DialogContent({ className, onClose, children, ...props }) {
  return html`
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        data-slot="dialog-overlay"
        class="fixed inset-0 z-50 bg-black/50"
        onClick=${() => onClose?.()}
      />
      <div
        data-slot="dialog-content"
        class=${cn(
          "relative z-50 grid w-full max-w-lg gap-4 rounded-lg border bg-background p-6 shadow-lg",
          className
        )}
        ...${props}
      >
        ${children}
        <button
          onClick=${() => onClose?.()}
          class="absolute right-4 top-4 rounded-xs opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
        >
          <iconify-icon icon="lucide:x" width=${16}></iconify-icon>
          <span class="sr-only">Close</span>
        </button>
      </div>
    </div>
  `
}

function DialogHeader({ className, ...props }) {
  return html`
    <div
      data-slot="dialog-header"
      class=${cn("flex flex-col gap-2 text-center sm:text-left", className)}
      ...${props}
    />
  `
}

function DialogFooter({ className, ...props }) {
  return html`
    <div
      data-slot="dialog-footer"
      class=${cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      ...${props}
    />
  `
}

function DialogTitle({ className, ...props }) {
  return html`
    <h3
      data-slot="dialog-title"
      class=${cn("text-lg leading-none font-semibold tracking-tight", className)}
      ...${props}
    />
  `
}

function DialogDescription({ className, ...props }) {
  return html`
    <p
      data-slot="dialog-description"
      class=${cn("text-sm text-muted-foreground", className)}
      ...${props}
    />
  `
}

export { Dialog, DialogContent, DialogHeader, DialogFooter, DialogTitle, DialogDescription }
