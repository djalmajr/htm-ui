import { html } from "htm/preact"
import { Button } from "shadcn-htm/button.js"

function Section({ title, children }) {
  return html`
    <div class="space-y-3">
      <h3 class="text-sm font-medium text-muted-foreground">${title}</h3>
      <div class="flex flex-wrap items-center gap-3">
        ${children}
      </div>
    </div>
  `
}

export function ButtonPage() {
  return html`
    <div class="space-y-8">
      <div class="space-y-2">
        <h1 class="text-3xl font-bold tracking-tight">Button</h1>
        <p class="text-muted-foreground">Displays a button or a component that looks like a button.</p>
      </div>

      <div class="rounded-lg border bg-card p-4">
        <pre class="text-sm font-mono"><code>import { Button } from 'shadcn-htm/button.js'</code></pre>
      </div>

      <${Section} title="Variants">
        <${Button}>Default<//>
        <${Button} variant="secondary">Secondary<//>
        <${Button} variant="destructive">Destructive<//>
        <${Button} variant="outline">Outline<//>
        <${Button} variant="ghost">Ghost<//>
        <${Button} variant="link">Link<//>
      <//>

      <${Section} title="Sizes">
        <${Button} size="xs">Extra Small<//>
        <${Button} size="sm">Small<//>
        <${Button}>Default<//>
        <${Button} size="lg">Large<//>
      <//>

      <${Section} title="Icon buttons">
        <${Button} size="icon-xs"><iconify-icon icon="lucide:plus" width=${14}></iconify-icon><//>
        <${Button} size="icon-sm"><iconify-icon icon="lucide:plus" width=${16}></iconify-icon><//>
        <${Button} size="icon"><iconify-icon icon="lucide:plus" width=${16}></iconify-icon><//>
        <${Button} size="icon-lg"><iconify-icon icon="lucide:plus" width=${18}></iconify-icon><//>
      <//>

      <${Section} title="With icon">
        <${Button}>
          <iconify-icon icon="lucide:mail"></iconify-icon>
          Login with Email
        <//>
        <${Button} variant="outline">
          <iconify-icon icon="lucide:download"></iconify-icon>
          Download
        <//>
      <//>

      <${Section} title="Disabled">
        <${Button} disabled>Disabled<//>
        <${Button} variant="outline" disabled>Disabled<//>
      <//>
    </div>
  `
}
