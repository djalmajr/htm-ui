import { html } from "htm/preact"
import { render } from "preact"
import { LocationProvider, Route, Router, useLocation } from "preact-iso"

import { HomePage } from "./pages/home.js"
import { ButtonPage } from "./pages/button.js"
import { BadgePage } from "./pages/badge.js"
import { InputPage } from "./pages/input.js"
import { DialogPage } from "./pages/dialog.js"
import { TabsPage } from "./pages/tabs.js"
import { DropdownMenuPage } from "./pages/dropdown-menu.js"

const NAV_ITEMS = [
  { path: "/apps/site/", label: "Home" },
  { path: "/apps/site/button", label: "Button" },
  { path: "/apps/site/badge", label: "Badge" },
  { path: "/apps/site/input", label: "Input" },
  { path: "/apps/site/dialog", label: "Dialog" },
  { path: "/apps/site/tabs", label: "Tabs" },
  { path: "/apps/site/dropdown-menu", label: "Dropdown Menu" },
]

function Sidebar() {
  const { path } = useLocation()

  return html`
    <aside class="w-56 shrink-0 border-r p-4 overflow-y-auto">
      <a href="/apps/site/" class="flex items-center gap-2 mb-6 font-bold text-lg">
        <iconify-icon icon="lucide:blocks" width=${20}></iconify-icon>
        shadcn-htm
      </a>
      <nav class="flex flex-col gap-0.5">
        <p class="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 mt-2">Getting Started</p>
        <a href="/apps/site/"
          class="px-2 py-1.5 rounded-md text-sm ${path === '/apps/site/' || path === '/apps/site' ? 'bg-accent font-medium' : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'}">
          Introduction
        </a>
        <p class="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 mt-4">Components</p>
        ${NAV_ITEMS.slice(1).map(item => html`
          <a href=${item.path}
            class="px-2 py-1.5 rounded-md text-sm ${path === item.path ? 'bg-accent font-medium' : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'}">
            ${item.label}
          </a>
        `)}
      </nav>
    </aside>
  `
}

function Layout({ children }) {
  return html`
    <div class="flex h-screen">
      <${Sidebar} />
      <main class="flex-1 overflow-y-auto p-8 max-w-4xl">
        ${children}
      </main>
    </div>
  `
}

function App() {
  return html`
    <${LocationProvider}>
      <${Layout}>
        <${Router}>
          <${Route} path="/apps/site/" component=${HomePage} />
          <${Route} path="/apps/site/button" component=${ButtonPage} />
          <${Route} path="/apps/site/badge" component=${BadgePage} />
          <${Route} path="/apps/site/input" component=${InputPage} />
          <${Route} path="/apps/site/dialog" component=${DialogPage} />
          <${Route} path="/apps/site/tabs" component=${TabsPage} />
          <${Route} path="/apps/site/dropdown-menu" component=${DropdownMenuPage} />
        <//>
      <//>
    <//>
  `
}

render(html`<${App} />`, document.getElementById("app"))
