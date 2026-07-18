import { html } from "htm/preact";
import { Badge } from "htm-ui/badge.js";
import { Button } from "htm-ui/button.js";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "htm-ui/card.js";
import { Icon } from "htm-ui/icon.js";

function CodeBlock({ children }) {
  return html`
    <div class="overflow-hidden rounded-lg border bg-card">
      <pre class="overflow-x-auto p-4 text-sm leading-6"><code>${children}</code></pre>
    </div>
  `;
}

function DocsPage({ title, description, badge, children }) {
  return html`
    <div class="flex-1 overflow-y-auto">
      <article class="mx-auto flex max-w-4xl flex-col gap-10 p-8">
        <header class="flex flex-col gap-3">
          ${badge && html`<${Badge} variant="secondary" className="w-fit">${badge}<//>`}
          <h1 class="text-3xl font-bold tracking-tight">${title}</h1>
          <p class="max-w-2xl text-base leading-7 text-muted-foreground">${description}</p>
        </header>
        ${children}
      </article>
    </div>
  `;
}

export function CliPage() {
  return html`
    <${DocsPage} title="CLI" description="Use standard package tools to inspect HTM UI and run its documentation locally." badge="Developer tools">
      <section class="flex flex-col gap-4">
        <h2 class="text-xl font-semibold tracking-tight">Useful commands</h2>
        <div class="grid gap-4 md:grid-cols-3">
          <${Card}><${CardHeader}><${CardTitle} className="text-base">Inspect exports<//><${CardDescription}>See the published module map.<//><//><${CardContent}><${CodeBlock}>npm view htm-ui exports --json<//><//><//>
          <${Card}><${CardHeader}><${CardTitle} className="text-base">Check version<//><${CardDescription}>Read the current package version.<//><//><${CardContent}><${CodeBlock}>npm view htm-ui version<//><//><//>
          <${Card}><${CardHeader}><${CardTitle} className="text-base">Run locally<//><${CardDescription}>Start the buildless documentation app.<//><//><${CardContent}><${CodeBlock}>bun run dev<//><//><//>
        </div>
      </section>
      <section class="flex flex-col gap-4">
        <h2 class="text-xl font-semibold tracking-tight">Project conventions</h2>
        <p class="text-sm leading-6 text-muted-foreground">HTM UI keeps each component as a standalone ES module. Import only the file you need and let the browser resolve the dependency through the importmap.</p>
        <${CodeBlock}>import { Button } from "htm-ui/button.js"

render(html\`&lt;\${Button}&gt;Ship it&lt;//&gt;\`, root)<//>
      </section>
    <//>
  `;
}

export function TypesetPage() {
  return html`
    <${DocsPage} title="Typeset" description="A small typographic system for readable product documentation." badge="Typography">
      <section class="flex flex-col gap-6">
        <div class="flex flex-col gap-2"><h2 class="text-4xl font-bold tracking-tight">The Joke Tax Chronicles</h2><p class="text-lg text-muted-foreground">A typographic system for clear product content.</p></div>
        <div class="flex flex-col gap-3"><h3 class="text-2xl font-semibold">Headings establish hierarchy</h3><p class="leading-7">Use semantic headings, paragraphs, inline code, and blockquotes to make long-form documentation easy to scan.</p><blockquote class="border-l-2 pl-4 text-muted-foreground">Good typography makes the interface feel inevitable.</blockquote></div>
        <${CodeBlock}>import { TypographyH1, TypographyP } from "htm-ui/typography.js"<//>
      </section>
    <//>
  `;
}

export function SkillsPage() {
  return html`
    <${DocsPage} title="Skills" description="Patterns for composing components into useful interfaces." badge="Guides">
      <div class="grid gap-4 sm:grid-cols-2">
        ${[
          ["Compose first", "Build screens from existing primitives before creating custom markup.", "lucide:layers-3"],
          ["Keep state local", "Use controlled props only when the surrounding app needs to own a value.", "lucide:radio"],
          ["Design for keyboard", "Every interactive example should remain usable without a pointer.", "lucide:keyboard"],
          ["Use semantic tokens", "Prefer theme variables so dark mode and custom palettes work automatically.", "lucide:palette"],
        ].map(([title, text, icon]) => html`<${Card} key=${title}><${CardHeader}><${Icon} icon=${icon} size=${20} className="text-primary" /><${CardTitle} className="text-base">${title}<//><${CardDescription}>${text}<//><//><//>`)}
      </div>
    <//>
  `;
}

export function RegistryPage() {
  return html`
    <${DocsPage} title="Registry" description="Discover the modules, examples, and source files that make up HTM UI." badge="Reference">
      <section class="flex flex-col gap-4">
        <div class="rounded-lg border bg-muted/30 p-5"><div class="flex items-start gap-3"><${Icon} icon="lucide:package-search" size=${20} className="mt-0.5 text-primary" /><div class="flex flex-col gap-1"><h2 class="font-semibold">Per-file modules</h2><p class="text-sm leading-6 text-muted-foreground">Every component is published as a direct module such as <code>htm-ui/dialog.js</code>. Browse the Components menu to inspect its live preview and API.</p></div></div></div>
        <${CodeBlock}>import { Dialog, DialogContent } from "htm-ui/dialog.js"<//>
        <a href="../components/accordion"><${Button} variant="outline">Browse the registry <${Icon} icon="lucide:arrow-right" size=${14} /><//></a>
      </section>
    <//>
  `;
}

export function ChangelogPage() {
  return html`
    <${DocsPage} title="Changelog" description="Recent improvements to HTM UI components and documentation." badge="Updates">
      <div class="flex flex-col gap-4">
        ${[
          ["July 2026", "Documentation navigation now follows the official component flow, with contextual sidebars and previous/next cards."],
          ["June 2026", "Date Picker, Calendar, Carousel, Combobox, Charts, Tabs, Resizable, Sidebar, and Toggle Group received interaction fixes."],
          ["May 2026", "Added buildless syntax highlighting, copy-page actions, and per-example Preview / Code segmented tabs."],
        ].map(([date, text]) => html`<div class="flex gap-4 rounded-lg border p-4"><div class="w-24 shrink-0 text-sm font-medium">${date}</div><p class="text-sm leading-6 text-muted-foreground">${text}</p></div>`)}
      </div>
    <//>
  `;
}
