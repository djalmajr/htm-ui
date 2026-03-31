import { html } from "htm/preact"
import { Badge } from "shadcn-htm/badge.js"

export function BadgePage() {
  return html`
    <div class="space-y-8">
      <div class="space-y-2">
        <h1 class="text-3xl font-bold tracking-tight">Badge</h1>
        <p class="text-muted-foreground">Displays a badge or a component that looks like a badge.</p>
      </div>

      <div class="rounded-lg border bg-card p-4">
        <pre class="text-sm font-mono"><code>import { Badge } from 'shadcn-htm/badge.js'</code></pre>
      </div>

      <div class="space-y-3">
        <h3 class="text-sm font-medium text-muted-foreground">Variants</h3>
        <div class="flex flex-wrap items-center gap-3">
          <${Badge}>Default<//>
          <${Badge} variant="secondary">Secondary<//>
          <${Badge} variant="destructive">Destructive<//>
          <${Badge} variant="outline">Outline<//>
        </div>
      </div>
    </div>
  `
}
