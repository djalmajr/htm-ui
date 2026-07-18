import { html } from "htm/preact";
import { Icon } from "htm-ui/icon.js";

function CodeBlock({ children }) {
  return html`
    <div class="rounded-lg border bg-card p-4">
      <pre class="text-sm font-mono overflow-x-auto"><code>${children}</code></pre>
    </div>
  `;
}

function Step({ n, title, children }) {
  return html`
    <div class="space-y-3">
      <h2 class="flex items-center gap-2 text-lg font-semibold tracking-tight">
        <span class="flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs">${n}</span>
        ${title}
      </h2>
      ${children}
    </div>
  `;
}

const IMPORTMAP = `<script type="importmap">
{
  "imports": {
    "htm-ui": "https://cdn.jsdelivr.net/gh/djalmajr/htm-ui@main/packages/ui/index.js",
    "htm-ui/": "https://cdn.jsdelivr.net/gh/djalmajr/htm-ui@main/packages/ui/",
    "clsx": "https://esm.sh/clsx@2",
    "tailwind-merge": "https://esm.sh/tailwind-merge@3",
    "htm/preact": "https://esm.sh/htm@3/preact?external=preact",
    "preact": "https://esm.sh/preact@10",
    "preact/": "https://esm.sh/preact@10/"
  }
}
</script>`;

const HEAD = `<script type="module" src="https://esm.run/@tailwindcss/browser@4"></script>
<script src="https://cdn.jsdelivr.net/npm/iconify-icon@2/dist/iconify-icon.min.js"></script>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/djalmajr/htm-ui@main/packages/ui/theme.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/djalmajr/htm-ui@main/packages/ui/ui.css">`;

const USAGE = `import { html, render } from 'htm/preact'
import { Button } from 'htm-ui/button.js'

render(html\`<\${Button}>Click me<//>\`, document.getElementById('app'))`;

export function InstallationPage() {
  return html`
    <div class="flex-1 overflow-y-auto">
      <div class="mx-auto max-w-3xl p-8 space-y-8">
        <div class="space-y-2">
          <h1 class="text-3xl font-bold tracking-tight">Installation</h1>
          <p class="text-muted-foreground">
            There is nothing to install or build. Wire the importmap, load Tailwind + the theme, and import components by file.
          </p>
        </div>

        <${Step} n=${1} title="Add the importmap">
          <p class="text-sm text-muted-foreground">In your HTML <code>&lt;head&gt;</code>, map HTM UI to its verified GitHub Pages modules and runtime dependencies to esm.sh, or use explicit local files.</p>
          <${CodeBlock}>${IMPORTMAP}<//>
        <//>

        <${Step} n=${2} title="Load Tailwind, icons and the theme">
          <p class="text-sm text-muted-foreground">Tailwind compiles in the browser; <code>theme.css</code> holds the tokens and <code>ui.css</code> the baseline component CSS.</p>
          <${CodeBlock}>${HEAD}<//>
          <p class="text-sm text-muted-foreground">
            You also need the canonical Tailwind block (<code>@custom-variant dark</code> + <code>@theme inline</code>).
            See <a class="underline" href="theming">Theming</a> for the exact snippet.
          </p>
        <//>

        <${Step} n=${3} title="Import and render">
          <p class="text-sm text-muted-foreground">Per-file imports are the primary API: <code>htm-ui/&lt;name&gt;.js</code>.</p>
          <${CodeBlock}>${USAGE}<//>
        <//>

        <div class="rounded-lg border bg-muted/40 p-4 flex gap-3 text-sm">
          <${Icon} icon="lucide:terminal" size=${18} className="text-muted-foreground shrink-0 mt-0.5" />
          <div>
            <p class="font-medium">Run the monorepo locally</p>
            <p class="text-muted-foreground mt-1">From the repo root: <code>bun run dev</code> — then open <code>http://localhost:4123/apps/docs/</code>. For a <code>htm-ui.localhost</code> URL, see the Portless setup in the README.</p>
          </div>
        </div>
      </div>
    </div>
  `;
}
