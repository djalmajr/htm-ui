import { html } from "htm/preact"
import { useState } from "preact/hooks"
import { Input } from "shadcn-htm/input.js"
import { Field, FieldLabel } from "shadcn-htm/field.js"
import { Button } from "shadcn-htm/button.js"
import { TabsList, TabsTrigger } from "shadcn-htm/tabs.js"

export function TabsPage() {
  const [tab, setTab] = useState("account")
  return html`
    <div class="space-y-8">
      <div class="space-y-2">
        <h1 class="text-3xl font-bold tracking-tight">Tabs</h1>
        <p class="text-muted-foreground">A set of layered sections of content, known as tab panels.</p>
      </div>
      <div class="rounded-lg border bg-card p-4">
        <pre class="text-sm font-mono"><code>import { TabsList, TabsTrigger } from 'shadcn-htm/tabs.js'</code></pre>
      </div>
      <div class="space-y-3 max-w-md">
        <h3 class="text-sm font-medium text-muted-foreground">Default</h3>
        <${TabsList}>
          <${TabsTrigger} active=${tab === "account"} onClick=${() => setTab("account")}>Account<//>
          <${TabsTrigger} active=${tab === "password"} onClick=${() => setTab("password")}>Password<//>
        <//>
        ${tab === "account" &&
        html`
          <div class="rounded-lg border p-4 space-y-4">
            <div class="space-y-1">
              <h4 class="font-semibold">Account</h4>
              <p class="text-sm text-muted-foreground">Make changes to your account here.</p>
            </div>
            <${Field}>
              <${FieldLabel}>Name<//>
              <${Input} value="John Doe" />
            <//>
            <${Field}>
              <${FieldLabel}>Username<//>
              <${Input} value="@johndoe" />
            <//>
            <${Button}>Save changes<//>
          </div>
        `}
        ${tab === "password" &&
        html`
          <div class="rounded-lg border p-4 space-y-4">
            <div class="space-y-1">
              <h4 class="font-semibold">Password</h4>
              <p class="text-sm text-muted-foreground">Change your password here.</p>
            </div>
            <${Field}>
              <${FieldLabel}>Current password<//>
              <${Input} type="password" />
            <//>
            <${Field}>
              <${FieldLabel}>New password<//>
              <${Input} type="password" />
            <//>
            <${Button}>Update password<//>
          </div>
        `}
      </div>
    </div>
  `
}
