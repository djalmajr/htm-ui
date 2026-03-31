import { html } from 'htm/preact'
import { useCallback, useEffect } from 'preact/hooks'
import { cva } from 'cva'
import { cn } from './lib/utils.js'

const sheetVariants = cva(
  "fixed z-50 flex flex-col gap-4 bg-background shadow-lg transition-transform",
  {
    variants: {
      side: {
        top: "inset-x-0 top-0 border-b",
        bottom: "inset-x-0 bottom-0 border-t",
        left: "inset-y-0 left-0 w-3/4 border-r sm:max-w-sm",
        right: "inset-y-0 right-0 w-3/4 border-l sm:max-w-sm",
      },
    },
    defaultVariants: {
      side: "right",
    },
  }
)

function Sheet({ open, onOpenChange, children }) {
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

function SheetContent({ side = "right", className, onClose, children, ...props }) {
  return html`
    <div class="fixed inset-0 z-50">
      <div
        data-slot="sheet-overlay"
        class="fixed inset-0 bg-black/50"
        onClick=${() => onClose?.()}
      />
      <div
        data-slot="sheet-content"
        class=${cn(sheetVariants({ side }), "p-6", className)}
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

function SheetHeader({ className, ...props }) {
  return html`
    <div
      data-slot="sheet-header"
      class=${cn("flex flex-col gap-2", className)}
      ...${props}
    />
  `
}

function SheetFooter({ className, ...props }) {
  return html`
    <div
      data-slot="sheet-footer"
      class=${cn("mt-auto flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      ...${props}
    />
  `
}

function SheetTitle({ className, ...props }) {
  return html`
    <h3
      data-slot="sheet-title"
      class=${cn("text-lg font-semibold text-foreground", className)}
      ...${props}
    />
  `
}

function SheetDescription({ className, ...props }) {
  return html`
    <p
      data-slot="sheet-description"
      class=${cn("text-sm text-muted-foreground", className)}
      ...${props}
    />
  `
}

export { Sheet, SheetContent, SheetHeader, SheetFooter, SheetTitle, SheetDescription, sheetVariants }
