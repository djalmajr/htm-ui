import { html } from 'htm/preact'
import { createContext } from 'preact'
import { useContext, useState, useCallback } from 'preact/hooks'
import { cn } from './lib/utils.js'

const TabsContext = createContext(null)

function Tabs({ defaultValue, value, onValueChange, className, children, ...props }) {
  const [internalValue, setInternalValue] = useState(defaultValue || '')
  const currentValue = value !== undefined ? value : internalValue
  const handleChange = useCallback((val) => {
    if (value === undefined) setInternalValue(val)
    onValueChange?.(val)
  }, [value, onValueChange])

  return html`
    <div
      data-slot="tabs"
      class=${cn("flex flex-col gap-2", className)}
      ...${props}
    >
      <${TabsContext.Provider} value=${{ value: currentValue, onValueChange: handleChange }}>
        ${children}
      </${TabsContext.Provider}>
    </div>
  `
}

function TabsList({ className, children, ...props }) {
  return html`
    <div
      data-slot="tabs-list"
      role="tablist"
      class=${cn(
        "inline-flex h-9 w-fit items-center justify-center rounded-lg bg-muted p-[3px] text-muted-foreground",
        className
      )}
      ...${props}
    >
      ${children}
    </div>
  `
}

function TabsTrigger({ value, className, children, ...props }) {
  const ctx = useContext(TabsContext)
  const isActive = ctx?.value === value

  return html`
    <button
      data-slot="tabs-trigger"
      role="tab"
      aria-selected=${isActive}
      data-state=${isActive ? 'active' : 'inactive'}
      onClick=${() => ctx?.onValueChange(value)}
      class=${cn(
        "inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] outline-none",
        "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
        "disabled:pointer-events-none disabled:opacity-50",
        "data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm",
        className
      )}
      ...${props}
    >
      ${children}
    </button>
  `
}

function TabsContent({ value, className, children, ...props }) {
  const ctx = useContext(TabsContext)
  if (ctx?.value !== value) return null

  return html`
    <div
      data-slot="tabs-content"
      role="tabpanel"
      class=${cn("flex-1 outline-none", className)}
      ...${props}
    >
      ${children}
    </div>
  `
}

export { Tabs, TabsList, TabsTrigger, TabsContent }
