import { html } from "htm/preact";
import { Badge } from "shadcn-htm/badge.js";
import { Button } from "shadcn-htm/button.js";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "shadcn-htm/card.js";
import { Icon } from "shadcn-htm/icon.js";

const FEATURES = [
  { icon: "lucide:zap", title: "Zero build", text: "Native ES modules in the browser. No bundler, no transpiler, no JSX." },
  { icon: "lucide:palette", title: "shadcn themes drop in", text: "Paste any ui.shadcn.com / tweakcn theme into theme.css — everything recolors." },
  { icon: "lucide:package", title: "Batteries included", text: "50+ components: forms, overlays, navigation, data display, and layout." },
  { icon: "lucide:feather", title: "Tiny stack", text: "Preact + htm + Tailwind (browser) + clsx + tailwind-merge, all via CDN." },
];

export function IntroductionPage() {
  return html`
    <div class="flex-1 overflow-y-auto">
      <div class="mx-auto max-w-3xl p-8 space-y-8">
        <div class="space-y-3">
          <${Badge} variant="secondary">Buildless UI<//>
          <h1 class="text-3xl font-bold tracking-tight">shadcn-htm</h1>
          <p class="text-muted-foreground">
            shadcn/ui components for <strong>Preact + htm</strong> — no build step, no JSX, no bundler.
            Styled with Tailwind CSS v4 and driven entirely by CSS custom properties, so any shadcn theme works as-is.
          </p>
          <div class="flex flex-wrap gap-2 pt-1">
            <a href="installation"><${Button}><${Icon} icon="lucide:rocket" size=${16} /> Get started<//></a>
            <a href="components/button"><${Button} variant="outline">Browse components<//></a>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${FEATURES.map(
            (f) => html`
              <${Card} key=${f.title}>
                <${CardHeader}>
                  <${Icon} icon=${f.icon} size=${20} className="text-primary" />
                  <${CardTitle} className="text-base">${f.title}<//>
                  <${CardDescription}>${f.text}<//>
                <//>
              <//>
            `,
          )}
        </div>

        <div class="space-y-2">
          <h2 class="text-xl font-semibold tracking-tight">How it works</h2>
          <p class="text-sm text-muted-foreground">
            Each component is a plain <code>.js</code> file using <code>htm/preact</code> tagged templates and
            canonical shadcn Tailwind classes. Apps resolve bare specifiers via an
            <code>&lt;script type="importmap"&gt;</code> and compile Tailwind in the browser with
            <code>@tailwindcss/browser</code>. See <a class="underline" href="installation">Installation</a> and
            <a class="underline" href="theming">Theming</a>.
          </p>
        </div>
      </div>
    </div>
  `;
}
