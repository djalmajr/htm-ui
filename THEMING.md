# Theming

HTM UI is fully buildless, so theming is just CSS custom properties plus one Tailwind block per app. There are no config files to recompile.

## How it fits together

1. **`packages/ui/theme.css`** — the design tokens. `:root` holds the light palette, `.dark` the dark palette, as plain CSS custom properties (`--background`, `--primary`, `--chart-1`, `--sidebar`, etc.).
2. **`packages/ui/ui.css`** — component styles consumed by the library.
3. **The app's `<style type="text/tailwindcss">` block** — maps the tokens to Tailwind utilities via `@theme inline`, so classes like `bg-background` and `text-primary` resolve to the tokens above.

The browser build of Tailwind (`@tailwindcss/browser@4`) reads that inline block at runtime, so nothing is precompiled.

## Validate the theme contract

Run the repository check whenever `theme.css` or an app mapping changes:

```bash
npm run validate:theme
```

The validator checks that the 33 required tokens exist, that `:root` and `.dark`
expose the same color contract, and that docs, site, and todo map every semantic
color plus the four radius utilities. The interactive laboratory at
`/theming` then exercises the contract in rendered buttons, inputs, cards,
sidebar surfaces, focus styles, radii, and chart colors.

## 1. Apply a theme — paste tokens into `theme.css`

Any shadcn/ui or [tweakcn](https://tweakcn.com) theme ships as a `:root { ... }` and `.dark { ... }` pair. To adopt it, **replace the contents of `packages/ui/theme.css` with that theme's `:root` and `.dark` blocks**. That is the only file you touch — components, the Tailwind mapping, and dark mode all keep working because they reference the same token names.

Keep the full token set the components expect: `--radius`, the core colors, `--chart-1..5`, and the `--sidebar-*` group. Most exported themes already include all of them.
Run `npm run validate:theme` after pasting a theme; do not assume an exported
palette is compatible until the contract check passes.

## 2. Each app `<head>` needs the canonical Tailwind block

Every app must link the two stylesheets and include the exact `<style type="text/tailwindcss">` block below. It declares the `dark` variant and the complete `@theme inline` mapping — **every token, including `chart-1..5` and all `sidebar-*` entries**. Copy it verbatim (source of truth: `apps/docs/index.html`):

```html
<link rel="stylesheet" href="/packages/ui/theme.css">
<link rel="stylesheet" href="/packages/ui/ui.css">
<style type="text/tailwindcss">
  @custom-variant dark (&:is(.dark *));

  @theme inline {
    --font-sans: 'Inter', sans-serif;
    --color-background: var(--background);
    --color-foreground: var(--foreground);
    --color-card: var(--card);
    --color-card-foreground: var(--card-foreground);
    --color-popover: var(--popover);
    --color-popover-foreground: var(--popover-foreground);
    --color-primary: var(--primary);
    --color-primary-foreground: var(--primary-foreground);
    --color-secondary: var(--secondary);
    --color-secondary-foreground: var(--secondary-foreground);
    --color-muted: var(--muted);
    --color-muted-foreground: var(--muted-foreground);
    --color-accent: var(--accent);
    --color-accent-foreground: var(--accent-foreground);
    --color-destructive: var(--destructive);
    --color-destructive-foreground: var(--destructive-foreground);
    --color-border: var(--border);
    --color-input: var(--input);
    --color-ring: var(--ring);
    --color-chart-1: var(--chart-1);
    --color-chart-2: var(--chart-2);
    --color-chart-3: var(--chart-3);
    --color-chart-4: var(--chart-4);
    --color-chart-5: var(--chart-5);
    --color-sidebar: var(--sidebar);
    --color-sidebar-foreground: var(--sidebar-foreground);
    --color-sidebar-primary: var(--sidebar-primary);
    --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
    --color-sidebar-accent: var(--sidebar-accent);
    --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
    --color-sidebar-border: var(--sidebar-border);
    --color-sidebar-ring: var(--sidebar-ring);
    --radius-sm: calc(var(--radius) - 4px);
    --radius-md: calc(var(--radius) - 2px);
    --radius-lg: var(--radius);
    --radius-xl: calc(var(--radius) + 4px);
  }

  @layer base {
    * {
      @apply border-border outline-ring/50;
    }
    body {
      @apply bg-background text-foreground;
    }
  }
</style>
```

Place these after the `@tailwindcss/browser@4` script tag, before the importmap. The `--font-sans` line assumes Inter is loaded; adjust it if your app uses a different font.

## 3. Dark mode

Dark mode is driven entirely by the `.dark` class on `<html>`. The `@custom-variant dark (&:is(.dark *))` line wires Tailwind's `dark:` utilities to it, and `theme.css`'s `.dark` block swaps the token values.

```js
// enable
document.documentElement.classList.add('dark');
// disable
document.documentElement.classList.remove('dark');
// toggle
document.documentElement.classList.toggle('dark');
```

No re-render or prop is required — the CSS variables cascade.

## 4. Overriding styles on a component

`cn()` (in `packages/ui/lib/utils.js`) runs `clsx` through `tailwind-merge`, so a `className` you pass to a component **wins over its built-in classes** for conflicting utilities. Last value of a given utility group is kept.

```js
// the bg-emerald-600 overrides the variant's default background
html`<${Button} className="bg-emerald-600 hover:bg-emerald-700">Save<//>`
```

Use this for one-off tweaks; change `theme.css` tokens when you want the adjustment applied library-wide.
