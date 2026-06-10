import { html } from "htm/preact";
import { useState } from "preact/hooks";
import { Button } from "shadcn-htm/button.js";
import { Icon } from "shadcn-htm/icon.js";

function CodeBlock({ children }) {
  return html`
    <div class="rounded-lg border bg-card p-4">
      <pre class="text-sm font-mono overflow-x-auto"><code>${children}</code></pre>
    </div>
  `;
}

const SNIPPET = `// Toggle the "dark" class on <html>. The @custom-variant dark rule
// (&:is(.dark *)) flips every dark: utility and token.
const toggle = () =>
  document.documentElement.classList.toggle('dark')`;

export function DarkModePage() {
  const [dark, setDark] = useState(document.documentElement.classList.contains("dark"));
  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    setDark(next);
  };

  return html`
    <div class="flex-1 overflow-y-auto">
      <div class="mx-auto max-w-3xl p-8 space-y-8">
        <div class="space-y-2">
          <h1 class="text-3xl font-bold tracking-tight">Dark mode</h1>
          <p class="text-muted-foreground">
            Dark mode is a single class on the root element. The <code>@custom-variant dark (&amp;:is(.dark *))</code>
            rule in the Tailwind block makes every <code>dark:</code> utility and token respond to it.
          </p>
        </div>

        <div class="space-y-3">
          <h2 class="text-lg font-semibold tracking-tight">Try it</h2>
          <div class="rounded-lg border bg-card p-8 flex flex-col items-center gap-4">
            <p class="text-sm text-muted-foreground">Current theme: <strong>${dark ? "Dark" : "Light"}</strong></p>
            <${Button} variant="outline" onClick=${toggle}>
              <${Icon} icon=${dark ? "lucide:sun" : "lucide:moon"} size=${16} />
              Toggle theme
            <//>
          </div>
          <p class="text-sm text-muted-foreground">
            The header button (top-right of every scene) does exactly this.
          </p>
        </div>

        <div class="space-y-3">
          <h2 class="text-lg font-semibold tracking-tight">Wire your own toggle</h2>
          <${CodeBlock}>${SNIPPET}<//>
          <p class="text-sm text-muted-foreground">
            Persist the choice (e.g. <code>localStorage</code>) and set the class before first paint to avoid a flash.
          </p>
        </div>
      </div>
    </div>
  `;
}
