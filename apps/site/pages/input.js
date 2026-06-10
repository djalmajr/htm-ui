import { html } from "htm/preact"
import { Input } from "shadcn-htm/input.js"
import { Label } from "shadcn-htm/label.js"
import { Textarea } from "shadcn-htm/textarea.js"
import { Field, FieldLabel, FieldDescription } from "shadcn-htm/field.js"
import { Select, SelectItem } from "shadcn-htm/select.js"

export function InputPage() {
  return html`
    <div class="space-y-8">
      <div class="space-y-2">
        <h1 class="text-3xl font-bold tracking-tight">Input</h1>
        <p class="text-muted-foreground">Form input components: Input, Textarea, Select, Field, and Label.</p>
      </div>

      <div class="rounded-lg border bg-card p-4">
        <pre class="text-sm font-mono"><code>import { Input } from 'shadcn-htm/input.js'
import { Field, FieldLabel, FieldDescription } from 'shadcn-htm/field.js'
import { Textarea } from 'shadcn-htm/textarea.js'
import { Select, SelectItem } from 'shadcn-htm/select.js'</code></pre>
      </div>

      <div class="space-y-6 max-w-sm">
        <div class="space-y-3">
          <h3 class="text-sm font-medium text-muted-foreground">Input</h3>
          <${Input} type="email" placeholder="Email" />
        </div>

        <div class="space-y-3">
          <h3 class="text-sm font-medium text-muted-foreground">With label</h3>
          <div class="space-y-1.5">
            <${Label} for="name">Name<//>
            <${Input} id="name" placeholder="Enter your name" />
          </div>
        </div>

        <div class="space-y-3">
          <h3 class="text-sm font-medium text-muted-foreground">Field (label + hint)</h3>
          <${Field}>
            <${FieldLabel} for="field-email">Email <span class="text-destructive">*</span><//>
            <${Input} id="field-email" type="email" placeholder="you@example.com" />
            <${FieldDescription}>We'll never share your email.<//>
          <//>
        </div>

        <div class="space-y-3">
          <h3 class="text-sm font-medium text-muted-foreground">Textarea</h3>
          <${Field}>
            <${FieldLabel} for="field-message">Message<//>
            <${Textarea} id="field-message" placeholder="Type your message here..." />
          <//>
        </div>

        <div class="space-y-3">
          <h3 class="text-sm font-medium text-muted-foreground">Select</h3>
          <${Field}>
            <${FieldLabel} for="field-country">Country<//>
            <${Select} id="field-country">
              <${SelectItem} value="" disabled selected>Choose a country<//>
              <${SelectItem} value="br">Brazil<//>
              <${SelectItem} value="us">United States<//>
              <${SelectItem} value="uk">United Kingdom<//>
            <//>
          <//>
        </div>

        <div class="space-y-3">
          <h3 class="text-sm font-medium text-muted-foreground">Disabled</h3>
          <${Input} disabled placeholder="Disabled input" />
        </div>
      </div>
    </div>
  `
}
