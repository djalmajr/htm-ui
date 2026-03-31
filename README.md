# shadcn-htm

Componentes UI no estilo [shadcn/ui](https://ui.shadcn.com) para **Preact + htm** — sem build step, sem JSX, sem bundler.

Use diretamente via `<script type="importmap">` ou importe de CDNs como [esm.sh](https://esm.sh).

## Stack

- **[htm](https://github.com/developit/htm)** — JSX-like syntax in template literals
- **[Preact](https://preactjs.com)** — Fast 3kB alternative to React
- **[Tailwind CSS v4](https://tailwindcss.com)** — via `@tailwindcss/browser`
- **[CVA](https://cva.style)** — Class Variance Authority for component variants
- **[iconify-icon](https://iconify.design)** — Universal icon component

## Quick start

### Via importmap (recommended)

```html
<script type="importmap">
  {
    "imports": {
      "shadcn-htm": "https://esm.sh/shadcn-htm",
      "shadcn-htm/": "https://esm.sh/shadcn-htm/",
      "clsx": "https://esm.sh/clsx@2",
      "cva": "https://esm.sh/class-variance-authority@0.7",
      "htm/preact": "https://esm.sh/htm@3/preact?external=preact",
      "preact": "https://esm.sh/preact@10",
      "preact/": "https://esm.sh/preact@10/"
    }
  }
</script>
```

```js
import { html } from 'htm/preact'
import { Button } from 'shadcn-htm/button.js'

function App() {
  return html`<${Button} variant="outline">Click me<//>`
}
```

### Via direct ESM import

```js
import { Button } from 'https://esm.sh/shadcn-htm/button.js'
```

## Monorepo structure

```
packages/ui/        Components library
apps/site/          Documentation site
apps/todo/          Todo app example
```

## Development

```bash
# Serve from the monorepo root
bunx serve .

# Open the docs site
open http://localhost:3000/apps/site/

# Open the todo app
open http://localhost:3000/apps/todo/
```

## Components

| Component | Import |
|---|---|
| Badge | `shadcn-htm/badge.js` |
| Button | `shadcn-htm/button.js` |
| Dialog | `shadcn-htm/dialog.js` |
| DropdownMenu | `shadcn-htm/dropdown-menu.js` |
| Field | `shadcn-htm/field.js` |
| Input | `shadcn-htm/input.js` |
| Label | `shadcn-htm/label.js` |
| Select | `shadcn-htm/select.js` |
| Sheet | `shadcn-htm/sheet.js` |
| Tabs | `shadcn-htm/tabs.js` |
| Textarea | `shadcn-htm/textarea.js` |

## License

MIT
