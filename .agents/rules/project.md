# Project Rules — shadcn-htm

## Zero build

This project has NO build step. All code runs directly in the browser as ES modules. Never introduce bundlers, transpilers, or build tools for the library or apps.

## Dependencies

- External deps MUST use bare specifiers (`htm/preact`, `preact`, `cva`, `clsx`)
- These are resolved via importmaps in HTML files or by ESM CDNs
- Internal imports within a package MUST use relative paths with `.js` extension
- Never use `node_modules` resolution in component code

## Code style

- **No blank lines between import statements.** All imports form a single contiguous block.
- **No blank lines between HTML/JSX tags** inside a component's return (htm templates).

## Component authoring

- Every component file MUST be self-contained and independently importable
- Use `htm/preact` tagged template literals — never JSX
- Use `cva` for variant definitions
- Use `cn()` from `./lib/utils.js` for class merging
- Follow shadcn/ui conventions: `data-slot` attributes, compound component patterns
- Export named functions, no default exports

## Theme

- CSS custom properties define the theme (light/dark via `:root` and `.dark`)
- Tailwind CSS v4 `@theme inline` maps custom properties to Tailwind utilities
- Theme tokens live in `packages/ui/theme.css`
- Apps import the theme via `<link>` and configure Tailwind in their HTML

## Apps

- Apps use the same stack: `htm/preact`, `preact-iso`, `@tailwindcss/browser@4`
- Apps import components via `shadcn-htm/` importmap prefix
- Each app has its own `index.html` with importmap and Tailwind config
- Serve from monorepo root: `bunx serve .`

## Testing

Components are tested manually via the example apps. No test framework needed at this stage.
