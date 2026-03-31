import { html } from "htm/preact"
import { Button } from "shadcn-htm/button.js"
import { Badge } from "shadcn-htm/badge.js"

export function HomePage() {
  return html`
    <div class="space-y-8">
      <div class="space-y-2">
        <${Badge} variant="secondary">v0.1.0<//>
        <h1 class="text-4xl font-extrabold tracking-tight">shadcn-htm</h1>
        <p class="text-lg text-muted-foreground">
          Beautifully designed components built with Preact + htm. No build step required.
        </p>
      </div>

      <div class="space-y-4">
        <h2 class="text-2xl font-bold tracking-tight">What is this?</h2>
        <p class="text-muted-foreground leading-relaxed">
          A port of <a href="https://ui.shadcn.com" class="underline underline-offset-4 font-medium text-foreground" target="_blank">shadcn/ui</a> components
          for the buildless web. Uses <code class="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">htm/preact</code> for JSX-like
          syntax in tagged template literals — no transpilation, no bundler, no node_modules.
        </p>
      </div>

      <div class="space-y-4">
        <h2 class="text-2xl font-bold tracking-tight">Quick start</h2>
        <div class="rounded-lg border bg-card p-4">
          <pre class="text-sm font-mono overflow-x-auto"><code>${`<script type="importmap">
{
  "imports": {
    "shadcn-htm/": "https://esm.sh/shadcn-htm/",
    "clsx": "https://esm.sh/clsx@2",
    "cva": "https://esm.sh/class-variance-authority@0.7",
    "htm/preact": "https://esm.sh/htm@3/preact?external=preact",
    "preact": "https://esm.sh/preact@10",
    "preact/": "https://esm.sh/preact@10/"
  }
}
</script>`}</code></pre>
        </div>

        <div class="rounded-lg border bg-card p-4">
          <pre class="text-sm font-mono overflow-x-auto"><code>${`import { html } from 'htm/preact'
import { Button } from 'shadcn-htm/button.js'

function App() {
  return html\`<\${Button} variant="outline">Click me<//>\`
}`}</code></pre>
        </div>
      </div>

      <div class="space-y-4">
        <h2 class="text-2xl font-bold tracking-tight">Stack</h2>
        <div class="grid grid-cols-2 gap-3">
          ${[
            { icon: "lucide:code-xml", title: "htm + Preact", desc: "JSX-like syntax, 3kB runtime" },
            { icon: "lucide:palette", title: "Tailwind CSS v4", desc: "Utility-first, browser runtime" },
            { icon: "lucide:paintbrush", title: "CVA", desc: "Class Variance Authority" },
            { icon: "lucide:zap", title: "Zero build", desc: "Import and go" },
          ].map(item => html`
            <div class="rounded-lg border p-4 space-y-1.5">
              <div class="flex items-center gap-2">
                <iconify-icon icon=${item.icon} width=${16}></iconify-icon>
                <h3 class="font-semibold text-sm">${item.title}</h3>
              </div>
              <p class="text-xs text-muted-foreground">${item.desc}</p>
            </div>
          `)}
        </div>
      </div>
    </div>
  `
}
