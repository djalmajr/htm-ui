import { html } from "htm/preact"
import { Input } from "shadcn-htm/input.js"
import { Field } from "shadcn-htm/field.js"
import { Button } from "shadcn-htm/button.js"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "shadcn-htm/tabs.js"

export function TabsPage() {
  return html`
    <div class="space-y-8">
      <div class="space-y-2">
        <h1 class="text-3xl font-bold tracking-tight">Tabs</h1>
        <p class="text-muted-foreground">A set of layered sections of content, known as tab panels.</p>
      </div>

      <div class="rounded-lg border bg-card p-4">
        <pre class="text-sm font-mono"><code>import { Tabs, TabsList, TabsTrigger, TabsContent } from 'shadcn-htm/tabs.js'</code></pre>
      </div>

      <div class="space-y-3 max-w-md">
        <h3 class="text-sm font-medium text-muted-foreground">Default</h3>
        <${Tabs} defaultValue="account">
          <${TabsList}>
            <${TabsTrigger} value="account">Account<//>
            <${TabsTrigger} value="password">Password<//>
          <//>
          <${TabsContent} value="account">
            <div class="rounded-lg border p-4 space-y-4">
              <div class="space-y-1">
                <h4 class="font-semibold">Account</h4>
                <p class="text-sm text-muted-foreground">Make changes to your account here.</p>
              </div>
              <${Field} label="Name">
                <${Input} value="John Doe" />
              <//>
              <${Field} label="Username">
                <${Input} value="@johndoe" />
              <//>
              <${Button}>Save changes<//>
            </div>
          <//>
          <${TabsContent} value="password">
            <div class="rounded-lg border p-4 space-y-4">
              <div class="space-y-1">
                <h4 class="font-semibold">Password</h4>
                <p class="text-sm text-muted-foreground">Change your password here.</p>
              </div>
              <${Field} label="Current password">
                <${Input} type="password" />
              <//>
              <${Field} label="New password">
                <${Input} type="password" />
              <//>
              <${Button}>Update password<//>
            </div>
          <//>
        <//>
      </div>
    </div>
  `
}
