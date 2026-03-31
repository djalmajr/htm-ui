# shadcn-htm

**CRITICAL**: Read all *.md files in `.agents/rules/` and `~/.agents/rules/` before starting any task.

## Project overview

Buildless UI component library for Preact + htm, styled with Tailwind CSS v4 and CVA. Components follow shadcn/ui patterns but work without any build step.

## Architecture

- **Monorepo** with `packages/` and `apps/`
- **No build step** — all code is native ES modules served directly
- **Dependencies** resolved via importmaps or ESM CDNs (esm.sh)

## Conventions

- All components are plain `.js` files using `htm/preact` tagged templates
- External dependencies use bare specifiers: `htm/preact`, `preact`, `preact/hooks`, `cva`, `clsx`
- Internal imports within `packages/ui/` use relative paths with `.js` extension
- Components follow shadcn/ui naming: `data-slot` attributes, CVA variants, `cn()` for class merging
- Apps use `preact-iso` for routing and `@tailwindcss/browser@4` for Tailwind

## Import patterns

```js
// From apps (via importmap)
import { Button } from 'shadcn-htm/button.js'

// Within packages/ui/
import { cn } from './lib/utils.js'
import { Slot } from './lib/slot.js'
```

## Running

```bash
bunx serve .  # from monorepo root
```
