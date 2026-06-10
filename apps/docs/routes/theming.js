import { html } from "htm/preact";
import { Icon } from "shadcn-htm/icon.js";

function CodeBlock({ children }) {
  return html`
    <div class="rounded-lg border bg-card p-4">
      <pre class="text-sm font-mono overflow-x-auto"><code>${children}</code></pre>
    </div>
  `;
}

const TOKENS = `:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);
  --primary-foreground: oklch(0.985 0 0);
  /* ...the rest of the shadcn token set... */
}
.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  /* ... */
}`;

const THEME_BLOCK = `<style type="text/tailwindcss">
  @custom-variant dark (&:is(.dark *));
  @theme inline {
    --color-background: var(--background);
    --color-primary: var(--primary);
    --color-primary-foreground: var(--primary-foreground);
    /* map every token, incl. --chart-1..5 and --sidebar-* */
  }
  @layer base {
    * { @apply border-border outline-ring/50; }
    body { @apply bg-background text-foreground; }
  }
</style>`;

export function ThemingPage() {
  return html`
    <div class="flex-1 overflow-y-auto">
      <div class="mx-auto max-w-3xl p-8 space-y-8">
        <div class="space-y-2">
          <h1 class="text-3xl font-bold tracking-tight">Theming</h1>
          <p class="text-muted-foreground">
            Theming is pure CSS custom properties plus one Tailwind block per app — nothing to recompile.
            Components only reference tokens, so swapping the palette restyles everything.
          </p>
        </div>

        <div class="space-y-3">
          <h2 class="text-lg font-semibold tracking-tight">1. Tokens live in <code>theme.css</code></h2>
          <p class="text-sm text-muted-foreground">
            Any <a class="underline" href="https://ui.shadcn.com/themes" target="_blank" rel="noreferrer">ui.shadcn.com</a> or
            <a class="underline" href="https://tweakcn.com" target="_blank" rel="noreferrer">tweakcn</a> theme ships as a
            <code>:root</code> / <code>.dark</code> pair. Paste it into <code>packages/ui/theme.css</code> — that is the only file you change.
          </p>
          <${CodeBlock}>${TOKENS}<//>
        </div>

        <div class="space-y-3">
          <h2 class="text-lg font-semibold tracking-tight">2. The canonical Tailwind block</h2>
          <p class="text-sm text-muted-foreground">
            Each app's <code>&lt;head&gt;</code> maps the tokens to Tailwind utilities. This block is identical across apps and rarely changes.
          </p>
          <${CodeBlock}>${THEME_BLOCK}<//>
        </div>

        <div class="rounded-lg border bg-muted/40 p-4 flex gap-3 text-sm">
          <${Icon} icon="lucide:palette" size=${18} className="text-primary shrink-0 mt-0.5" />
          <div>
            <p class="font-medium">Class overrides just work</p>
            <p class="text-muted-foreground mt-1">
              <code>cn()</code> uses <code>tailwind-merge</code>, so a <code>className</code> override (e.g. a one-off color) wins over the base classes instead of duplicating them.
            </p>
          </div>
        </div>

        <p class="text-sm text-muted-foreground">Full guide: <code>THEMING.md</code> at the repo root.</p>
      </div>
    </div>
  `;
}
