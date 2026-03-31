import { html } from 'htm/preact'
import { createContext } from 'preact'
import { useContext, useState, useRef, useEffect, useCallback } from 'preact/hooks'
import { cn } from './lib/utils.js'

const DropdownMenuContext = createContext(null)

function DropdownMenu({ children }) {
  const [open, setOpen] = useState(false)
  return html`
    <${DropdownMenuContext.Provider} value=${{ open, setOpen }}>
      <div class="relative inline-block">${children}</div>
    </${DropdownMenuContext.Provider}>
  `
}

function DropdownMenuTrigger({ asChild, className, children, ...props }) {
  const ctx = useContext(DropdownMenuContext)
  const handleClick = (e) => {
    e.stopPropagation()
    ctx?.setOpen((v) => !v)
  }

  if (asChild) {
    return html`<span onClick=${handleClick}>${children}</span>`
  }

  return html`
    <button
      data-slot="dropdown-menu-trigger"
      onClick=${handleClick}
      class=${cn(className)}
      ...${props}
    >
      ${children}
    </button>
  `
}

function DropdownMenuContent({ align = "end", className, children, ...props }) {
  const ctx = useContext(DropdownMenuContext)
  const ref = useRef(null)

  const handleClickOutside = useCallback((e) => {
    if (ref.current && !ref.current.parentElement.contains(e.target)) {
      ctx?.setOpen(false)
    }
  }, [ctx])

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') ctx?.setOpen(false)
  }, [ctx])

  useEffect(() => {
    if (ctx?.open) {
      document.addEventListener('click', handleClickOutside)
      document.addEventListener('keydown', handleKeyDown)
      return () => {
        document.removeEventListener('click', handleClickOutside)
        document.removeEventListener('keydown', handleKeyDown)
      }
    }
  }, [ctx?.open, handleClickOutside, handleKeyDown])

  if (!ctx?.open) return null

  return html`
    <div
      ref=${ref}
      data-slot="dropdown-menu-content"
      class=${cn(
        "absolute z-50 mt-1 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md",
        align === "end" ? "right-0" : "left-0",
        className
      )}
      ...${props}
    >
      ${children}
    </div>
  `
}

function DropdownMenuItem({ variant, className, onClick, children, ...props }) {
  const ctx = useContext(DropdownMenuContext)
  const handleClick = (e) => {
    e.stopPropagation()
    ctx?.setOpen(false)
    onClick?.(e)
  }

  return html`
    <button
      data-slot="dropdown-menu-item"
      onClick=${handleClick}
      class=${cn(
        "relative flex w-full cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors",
        "hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
        "disabled:pointer-events-none disabled:opacity-50",
        "[&_iconify-icon]:text-[16px] [&_iconify-icon]:text-muted-foreground",
        variant === "destructive" && "text-destructive hover:bg-destructive/10 hover:text-destructive focus:bg-destructive/10 focus:text-destructive [&_iconify-icon]:text-destructive",
        className
      )}
      ...${props}
    >
      ${children}
    </button>
  `
}

function DropdownMenuSeparator({ className, ...props }) {
  return html`
    <div
      data-slot="dropdown-menu-separator"
      class=${cn("-mx-1 my-1 h-px bg-border", className)}
      ...${props}
    />
  `
}

function DropdownMenuLabel({ className, ...props }) {
  return html`
    <div
      data-slot="dropdown-menu-label"
      class=${cn("px-2 py-1.5 text-sm font-semibold", className)}
      ...${props}
    />
  `
}

function DropdownMenuGroup({ children }) {
  return children
}

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
  DropdownMenuGroup,
}
