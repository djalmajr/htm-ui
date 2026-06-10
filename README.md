# shadcn-htm

Componentes UI no estilo [shadcn/ui](https://ui.shadcn.com) para **Preact + htm** — sem build step, sem JSX, sem bundler.

Use diretamente via `<script type="importmap">` ou importe de CDNs como [esm.sh](https://esm.sh).

## Stack

- **[htm](https://github.com/developit/htm)** — JSX-like syntax in template literals
- **[Preact](https://preactjs.com)** — Fast 3kB alternative to React
- **[Tailwind CSS v4](https://tailwindcss.com)** — via `@tailwindcss/browser`
- **[clsx](https://github.com/lukeed/clsx)** + **[tailwind-merge](https://github.com/dcastil/tailwind-merge)** — class merging via `cn()`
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
      "tailwind-merge": "https://esm.sh/tailwind-merge@3",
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

The per-file path (`shadcn-htm/<name>.js`) is the primary, documented API. A barrel
`index.js` (`export *`) also exists for the bare-specifier convenience path:

```js
import { Button, Card, Dialog } from 'shadcn-htm'
```

## Monorepo structure

```
packages/ui/        Components library
apps/docs/          Docs: components reference + examples (flagship)
apps/todo/          Todo app example
apps/site/          Legacy docs site
```

```bash
bun run dev          # → bunx serve . -l 4123  (fixed port avoids collisions)
open http://localhost:4123/apps/docs/    # components reference + examples
open http://localhost:4123/apps/todo/    # todo example
```

### Custom domain via [Portless](https://portless.dev)

Portless maps a stable `shadcn.localhost` URL to the dev server (no port to
remember). Run the proxy and the alias **on the machine that owns the browser**
— e.g. the Windows host for a WSL checkout, since the proxy binds `:80/:443`
there and the WSL server is reachable on `localhost:4123`:

```bash
# once per machine
portless proxy start        # HTTPS proxy daemon
portless trust              # trust the local CA

# map the domain to the running dev server (host side)
portless alias shadcn 4123  # → http://shadcn.localhost  ->  localhost:4123
```

Then `bun run dev` (in WSL) + `open http://shadcn.localhost/apps/docs/`.

If the Portless proxy is local to where you run the server (no WSL/host split),
`bun run dev:portless` (`portless shadcn bunx serve .`) starts the server under
Portless directly and Portless assigns the port.

## Theming

Theming is just CSS custom properties — no config files to recompile. Tokens live in
`packages/ui/theme.css` (`:root` for light, `.dark` for dark) and each app maps them to
Tailwind utilities via a `@theme inline` block. Any [shadcn/ui](https://ui.shadcn.com)
or [tweakcn](https://tweakcn.com) theme drops in by replacing the `:root`/`.dark` blocks
in `theme.css`. See [THEMING.md](./THEMING.md) for the full guide, including the canonical
Tailwind block and dark-mode toggle.

## Components

| Component | Import |
|---|---|
| Accordion | `shadcn-htm/accordion.js` |
| Alert | `shadcn-htm/alert.js` |
| AlertDialog | `shadcn-htm/alert-dialog.js` |
| AspectRatio | `shadcn-htm/aspect-ratio.js` |
| Avatar | `shadcn-htm/avatar.js` |
| Badge | `shadcn-htm/badge.js` |
| Breadcrumb | `shadcn-htm/breadcrumb.js` |
| Button | `shadcn-htm/button.js` |
| ButtonGroup | `shadcn-htm/button-group.js` |
| Calendar | `shadcn-htm/calendar.js` |
| Card | `shadcn-htm/card.js` |
| Carousel | `shadcn-htm/carousel.js` |
| Chart | `shadcn-htm/chart.js` |
| Checkbox | `shadcn-htm/checkbox.js` |
| Collapsible | `shadcn-htm/collapsible.js` |
| Combobox | `shadcn-htm/combobox.js` |
| Command | `shadcn-htm/command.js` |
| ContextMenu | `shadcn-htm/context-menu.js` |
| Dialog | `shadcn-htm/dialog.js` |
| Drawer | `shadcn-htm/drawer.js` |
| DropdownMenu | `shadcn-htm/dropdown-menu.js` |
| Empty | `shadcn-htm/empty.js` |
| Field | `shadcn-htm/field.js` |
| HoverCard | `shadcn-htm/hover-card.js` |
| Icon | `shadcn-htm/icon.js` |
| Input | `shadcn-htm/input.js` |
| InputGroup | `shadcn-htm/input-group.js` |
| InputOTP | `shadcn-htm/input-otp.js` |
| Item | `shadcn-htm/item.js` |
| Kbd | `shadcn-htm/kbd.js` |
| Label | `shadcn-htm/label.js` |
| MaskInput | `shadcn-htm/mask-input.js` |
| Menubar | `shadcn-htm/menubar.js` |
| NativeSelect | `shadcn-htm/native-select.js` |
| NavigationMenu | `shadcn-htm/navigation-menu.js` |
| Pagination | `shadcn-htm/pagination.js` |
| Popover | `shadcn-htm/popover.js` |
| Progress | `shadcn-htm/progress.js` |
| RadioGroup | `shadcn-htm/radio-group.js` |
| Resizable | `shadcn-htm/resizable.js` |
| ScrollArea | `shadcn-htm/scroll-area.js` |
| Select | `shadcn-htm/select.js` |
| Separator | `shadcn-htm/separator.js` |
| Sheet | `shadcn-htm/sheet.js` |
| Sidebar | `shadcn-htm/sidebar.js` |
| Skeleton | `shadcn-htm/skeleton.js` |
| Slider | `shadcn-htm/slider.js` |
| Sonner | `shadcn-htm/sonner.js` |
| Spinner | `shadcn-htm/spinner.js` |
| Switch | `shadcn-htm/switch.js` |
| Table | `shadcn-htm/table.js` |
| Tabs | `shadcn-htm/tabs.js` |
| Textarea | `shadcn-htm/textarea.js` |
| Toggle | `shadcn-htm/toggle.js` |
| ToggleGroup | `shadcn-htm/toggle-group.js` |
| Tooltip | `shadcn-htm/tooltip.js` |

## License

MIT
