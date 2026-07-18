import { html } from "htm/preact";
import { useState } from "preact/hooks";
import { Badge } from "htm-ui/badge.js";
import { Button } from "htm-ui/button.js";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "htm-ui/card.js";
import { Icon } from "htm-ui/icon.js";
import { Input } from "htm-ui/input.js";
import { Switch } from "htm-ui/switch.js";

function CodeBlock({ children }) {
  return html`
    <div class="rounded-lg border bg-sidebar p-4">
      <pre class="overflow-x-auto text-sm font-mono"><code>${children}</code></pre>
    </div>
  `;
}

const TOKENS = `:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);
  --primary-foreground: oklch(0.985 0 0);
  /* card, popover, muted, accent, border, ring, charts, sidebar... */
}
.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  /* the same semantic token names with dark values */
}`;

const THEME_BLOCK = `@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-chart-1: var(--chart-1);
  --color-sidebar: var(--sidebar);
  /* every semantic token is mapped once */
}`;

const PALETTES = [
  {
    id: "neutral",
    label: "Neutral",
    light: {
      radius: "0.625rem", background: "oklch(1 0 0)", foreground: "oklch(0.145 0 0)", card: "oklch(1 0 0)", "card-foreground": "oklch(0.145 0 0)",
      primary: "oklch(0.205 0 0)", "primary-foreground": "oklch(0.985 0 0)", secondary: "oklch(0.97 0 0)", "secondary-foreground": "oklch(0.205 0 0)",
      muted: "oklch(0.97 0 0)", "muted-foreground": "oklch(0.556 0 0)", accent: "oklch(0.97 0 0)", "accent-foreground": "oklch(0.205 0 0)",
      border: "oklch(0.922 0 0)", input: "oklch(0.922 0 0)", ring: "oklch(0.708 0 0)", sidebar: "oklch(0.985 0 0)", "sidebar-foreground": "oklch(0.145 0 0)",
      "chart-1": "oklch(0.646 0.222 41.116)", "chart-2": "oklch(0.6 0.118 184.704)", "chart-3": "oklch(0.398 0.07 227.392)", "chart-4": "oklch(0.828 0.189 84.429)", "chart-5": "oklch(0.769 0.188 70.08)",
    },
    dark: {
      background: "oklch(0.145 0 0)", foreground: "oklch(0.985 0 0)", card: "oklch(0.205 0 0)", "card-foreground": "oklch(0.985 0 0)", primary: "oklch(0.922 0 0)", "primary-foreground": "oklch(0.205 0 0)",
      secondary: "oklch(0.269 0 0)", "secondary-foreground": "oklch(0.985 0 0)", muted: "oklch(0.269 0 0)", "muted-foreground": "oklch(0.708 0 0)", accent: "oklch(0.371 0 0)", "accent-foreground": "oklch(0.985 0 0)",
      border: "oklch(1 0 0 / 10%)", input: "oklch(1 0 0 / 15%)", ring: "oklch(0.556 0 0)", sidebar: "oklch(0.205 0 0)", "sidebar-foreground": "oklch(0.985 0 0)",
    },
  },
  {
    id: "ocean",
    label: "Ocean",
    light: {
      radius: "0.875rem", background: "oklch(0.985 0.012 235)", foreground: "oklch(0.22 0.035 245)", card: "oklch(1 0 0)", "card-foreground": "oklch(0.22 0.035 245)",
      primary: "oklch(0.55 0.19 250)", "primary-foreground": "oklch(0.985 0 0)", secondary: "oklch(0.93 0.04 235)", "secondary-foreground": "oklch(0.3 0.08 250)",
      muted: "oklch(0.95 0.025 235)", "muted-foreground": "oklch(0.5 0.05 245)", accent: "oklch(0.9 0.07 205)", "accent-foreground": "oklch(0.25 0.07 235)",
      border: "oklch(0.87 0.04 235)", input: "oklch(0.87 0.04 235)", ring: "oklch(0.62 0.17 235)", sidebar: "oklch(0.96 0.03 235)", "sidebar-foreground": "oklch(0.26 0.05 245)",
      "chart-1": "oklch(0.58 0.2 250)", "chart-2": "oklch(0.67 0.16 205)", "chart-3": "oklch(0.72 0.14 175)", "chart-4": "oklch(0.64 0.16 285)", "chart-5": "oklch(0.76 0.14 90)",
    },
    dark: {
      background: "oklch(0.18 0.035 245)", foreground: "oklch(0.96 0.02 235)", card: "oklch(0.23 0.045 245)", "card-foreground": "oklch(0.96 0.02 235)", primary: "oklch(0.72 0.16 225)", "primary-foreground": "oklch(0.16 0.04 250)",
      secondary: "oklch(0.29 0.06 245)", "secondary-foreground": "oklch(0.96 0.02 235)", muted: "oklch(0.27 0.045 245)", "muted-foreground": "oklch(0.72 0.05 235)", accent: "oklch(0.34 0.08 215)", "accent-foreground": "oklch(0.96 0.02 235)",
      border: "oklch(0.4 0.05 240)", input: "oklch(0.38 0.055 240)", ring: "oklch(0.7 0.15 225)", sidebar: "oklch(0.21 0.045 245)", "sidebar-foreground": "oklch(0.94 0.02 235)",
    },
  },
  {
    id: "rose",
    label: "Rose",
    light: {
      radius: "0.375rem", background: "oklch(0.99 0.008 20)", foreground: "oklch(0.22 0.03 20)", card: "oklch(1 0 0)", "card-foreground": "oklch(0.22 0.03 20)",
      primary: "oklch(0.58 0.22 18)", "primary-foreground": "oklch(0.985 0 0)", secondary: "oklch(0.95 0.035 20)", "secondary-foreground": "oklch(0.35 0.1 18)",
      muted: "oklch(0.96 0.02 20)", "muted-foreground": "oklch(0.5 0.05 20)", accent: "oklch(0.92 0.06 55)", "accent-foreground": "oklch(0.3 0.08 25)",
      border: "oklch(0.88 0.035 20)", input: "oklch(0.88 0.035 20)", ring: "oklch(0.64 0.18 18)", sidebar: "oklch(0.97 0.025 20)", "sidebar-foreground": "oklch(0.26 0.04 20)",
      "chart-1": "oklch(0.62 0.23 20)", "chart-2": "oklch(0.7 0.18 55)", "chart-3": "oklch(0.56 0.17 330)", "chart-4": "oklch(0.75 0.15 85)", "chart-5": "oklch(0.6 0.13 260)",
    },
    dark: {
      background: "oklch(0.17 0.03 15)", foreground: "oklch(0.97 0.015 20)", card: "oklch(0.22 0.04 15)", "card-foreground": "oklch(0.97 0.015 20)", primary: "oklch(0.72 0.18 18)", "primary-foreground": "oklch(0.18 0.04 15)",
      secondary: "oklch(0.28 0.055 15)", "secondary-foreground": "oklch(0.96 0.015 20)", muted: "oklch(0.26 0.04 15)", "muted-foreground": "oklch(0.71 0.05 20)", accent: "oklch(0.34 0.08 35)", "accent-foreground": "oklch(0.97 0.015 20)",
      border: "oklch(0.38 0.055 15)", input: "oklch(0.36 0.06 15)", ring: "oklch(0.7 0.17 18)", sidebar: "oklch(0.2 0.035 15)", "sidebar-foreground": "oklch(0.95 0.015 20)",
    },
  },
];

function themeStyle(palette, dark) {
  return Object.entries({ ...palette.light, ...(dark ? palette.dark : {}) })
    .map(([token, value]) => `--${token}: ${value}`)
    .join("; ");
}

function ThemeLab() {
  const [paletteId, setPaletteId] = useState("neutral");
  const [dark, setDark] = useState(false);
  const palette = PALETTES.find((entry) => entry.id === paletteId) || PALETTES[0];
  const charts = ["bg-chart-1", "bg-chart-2", "bg-chart-3", "bg-chart-4", "bg-chart-5"];
  return html`
    <section class="flex flex-col gap-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="text-xl font-semibold tracking-tight">Live theme lab</h2>
          <p class="mt-1 text-sm text-muted-foreground">The controls below change only CSS variables on this preview—component markup stays untouched.</p>
        </div>
        <label class="flex items-center gap-2 text-sm"><${Switch} checked=${dark} onChange=${(event) => setDark(event.currentTarget.checked)} />Dark preview<//>
      </div>
      <div class="flex flex-wrap gap-2" aria-label="Preview palette">
        ${PALETTES.map((entry) => html`
          <${Button} key=${entry.id} type="button" size="sm" variant=${paletteId === entry.id ? "default" : "outline"} aria-pressed=${paletteId === entry.id ? "true" : "false"} onClick=${() => setPaletteId(entry.id)}>
            <span class="size-3 rounded-full border" style=${`background: ${entry.light.primary}`}></span>${entry.label}
          <//>
        `)}
      </div>
      <div class=${`${dark ? "dark " : ""}rounded-xl border bg-background p-5 text-foreground transition-colors`} style=${themeStyle(palette, dark)}>
        <div class="grid gap-5 md:grid-cols-[minmax(0,1fr)_15rem]">
          <${Card}>
            <${CardHeader}>
              <div class="flex items-center justify-between gap-3"><${CardTitle}>Workspace theme<//><${Badge}>${palette.label}<//><//>
              <${CardDescription}>Semantic tokens drive surfaces, text, controls, focus, radius, and charts.<//>
            <//>
            <${CardContent} className="grid gap-4">
              <${Input} aria-label="Theme preview project" value="HTM UI project" readOnly />
              <div class="flex flex-wrap gap-2"><${Button}>Save changes<//><${Button} variant="secondary">Preview<//><${Button} variant="outline">Cancel<//><//>
              <div class="flex h-24 items-end gap-2 rounded-lg border bg-muted p-3" aria-label="Theme chart colors">
                ${charts.map((color, index) => html`<div key=${color} class=${`${color} flex-1 rounded-sm`} style=${`height: ${35 + index * 12}%`}></div>`)}
              </div>
            <//>
          <//>
          <aside class="rounded-xl border bg-sidebar p-4 text-sidebar-foreground">
            <div class="mb-4 flex items-center gap-2 font-medium"><${Icon} icon="lucide:palette" size=${17} />Token scope<//>
            <div class="grid gap-2 text-sm">
              <div class="rounded-md bg-primary px-3 py-2 text-primary-foreground">Primary action</div>
              <div class="rounded-md bg-accent px-3 py-2 text-accent-foreground">Active item</div>
              <div class="rounded-md border px-3 py-2 text-muted-foreground">Supporting item</div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  `;
}

export function ThemingPage() {
  return html`
    <div class="flex-1 overflow-y-auto">
      <article class="mx-auto flex max-w-4xl flex-col gap-10 p-8">
        <header class="flex flex-col gap-3">
          <div class="flex w-fit items-center gap-2 rounded-full border bg-muted/40 px-3 py-1 text-xs font-medium"><${Icon} icon="lucide:badge-check" size=${14} />Contract validated<//>
          <h1 class="text-3xl font-bold tracking-tight">Theming</h1>
          <p class="max-w-3xl text-muted-foreground">HTM UI uses semantic CSS custom properties and one Tailwind mapping per app. Components reference the semantic tokens, so a palette can change without changing their markup.</p>
        </header>

        <${ThemeLab} />

        <section class="grid gap-4 md:grid-cols-3">
          ${[
            ["33 required tokens", "Light and dark palettes expose the same component contract."],
            ["3 app mappings", "Docs, site, and todo map every semantic color and radius."],
            ["1 validation command", "Run npm run validate:theme whenever theme.css changes."],
          ].map(([title, description]) => html`<div class="rounded-lg border p-4"><div class="font-medium">${title}</div><p class="mt-1 text-sm leading-6 text-muted-foreground">${description}</p></div>`)}
        </section>

        <section class="flex flex-col gap-3">
          <h2 class="text-xl font-semibold tracking-tight">1. Define the semantic tokens</h2>
          <p class="text-sm leading-6 text-muted-foreground">Keep the complete <code>:root</code> and <code>.dark</code> token sets in <code>packages/ui/theme.css</code>. The validator rejects missing tokens.</p>
          <${CodeBlock}>${TOKENS}<//>
        </section>

        <section class="flex flex-col gap-3">
          <h2 class="text-xl font-semibold tracking-tight">2. Map tokens to utilities</h2>
          <p class="text-sm leading-6 text-muted-foreground">Each app maps the same names once. Components then use utilities such as <code>bg-primary</code>, <code>text-muted-foreground</code>, and <code>ring-ring</code>.</p>
          <${CodeBlock}>${THEME_BLOCK}<//>
        </section>

        <section class="rounded-lg border bg-muted/40 p-4 text-sm">
          <div class="flex gap-3"><${Icon} icon="lucide:terminal" size=${18} className="mt-0.5 shrink-0 text-primary" /><div><p class="font-medium">Re-run the contract check after editing tokens</p><p class="mt-1 text-muted-foreground"><code>npm run validate:theme</code> checks light/dark parity and the complete Tailwind mapping in every app.</p></div><//>
        </section>

        <p class="text-sm text-muted-foreground">Full implementation guide: <code>THEMING.md</code> at the repository root.</p>
      </article>
    </div>
  `;
}
