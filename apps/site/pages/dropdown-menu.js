import { html } from "htm/preact"
import { Button } from "shadcn-htm/button.js"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "shadcn-htm/dropdown-menu.js"

export function DropdownMenuPage() {
  return html`
    <div class="space-y-8">
      <div class="space-y-2">
        <h1 class="text-3xl font-bold tracking-tight">Dropdown Menu</h1>
        <p class="text-muted-foreground">Displays a menu of actions triggered by a button.</p>
      </div>

      <div class="rounded-lg border bg-card p-4">
        <pre class="text-sm font-mono"><code>import { DropdownMenu, DropdownMenuTrigger, ... } from 'shadcn-htm/dropdown-menu.js'</code></pre>
      </div>

      <div class="space-y-3">
        <h3 class="text-sm font-medium text-muted-foreground">Default</h3>
        <${DropdownMenu}>
          <${DropdownMenuTrigger}>
            <${Button} variant="outline">
              <iconify-icon icon="lucide:more-horizontal"></iconify-icon>
              Options
            <//>
          <//>
          <${DropdownMenuContent} align="start">
            <${DropdownMenuLabel}>My Account<//>
            <${DropdownMenuSeparator} />
            <${DropdownMenuItem} onClick=${() => console.log('Profile')}>
              <iconify-icon icon="lucide:user"></iconify-icon>
              Profile
            <//>
            <${DropdownMenuItem} onClick=${() => console.log('Settings')}>
              <iconify-icon icon="lucide:settings"></iconify-icon>
              Settings
            <//>
            <${DropdownMenuItem} onClick=${() => console.log('Billing')}>
              <iconify-icon icon="lucide:credit-card"></iconify-icon>
              Billing
            <//>
            <${DropdownMenuSeparator} />
            <${DropdownMenuItem} variant="destructive" onClick=${() => console.log('Logout')}>
              <iconify-icon icon="lucide:log-out"></iconify-icon>
              Log out
            <//>
          <//>
        <//>
      </div>
    </div>
  `
}
