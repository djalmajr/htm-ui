import { html } from "htm/preact"
import { useState } from "preact/hooks"
import { Button } from "shadcn-htm/button.js"
import { Input } from "shadcn-htm/input.js"
import { Field } from "shadcn-htm/field.js"
import { Dialog, DialogContent, DialogHeader, DialogFooter, DialogTitle, DialogDescription } from "shadcn-htm/dialog.js"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "shadcn-htm/sheet.js"

export function DialogPage() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [sheetOpen, setSheetOpen] = useState(false)

  return html`
    <div class="space-y-8">
      <div class="space-y-2">
        <h1 class="text-3xl font-bold tracking-tight">Dialog & Sheet</h1>
        <p class="text-muted-foreground">Modal dialogs and side panels for user interaction.</p>
      </div>

      <div class="rounded-lg border bg-card p-4">
        <pre class="text-sm font-mono"><code>import { Dialog, DialogContent, ... } from 'shadcn-htm/dialog.js'
import { Sheet, SheetContent, ... } from 'shadcn-htm/sheet.js'</code></pre>
      </div>

      <div class="space-y-6">
        <div class="space-y-3">
          <h3 class="text-sm font-medium text-muted-foreground">Dialog</h3>
          <${Button} variant="outline" onClick=${() => setDialogOpen(true)}>
            Open Dialog
          <//>
          <${Dialog} open=${dialogOpen} onOpenChange=${setDialogOpen}>
            <${DialogContent} onClose=${() => setDialogOpen(false)}>
              <${DialogHeader}>
                <${DialogTitle}>Edit profile<//>
                <${DialogDescription}>
                  Make changes to your profile here. Click save when you're done.
                <//>
              <//>
              <div class="space-y-4 py-2">
                <${Field} label="Name">
                  <${Input} value="John Doe" />
                <//>
                <${Field} label="Username">
                  <${Input} value="@johndoe" />
                <//>
              </div>
              <${DialogFooter}>
                <${Button} variant="outline" onClick=${() => setDialogOpen(false)}>Cancel<//>
                <${Button} onClick=${() => setDialogOpen(false)}>Save changes<//>
              <//>
            <//>
          <//>
        </div>

        <div class="space-y-3">
          <h3 class="text-sm font-medium text-muted-foreground">Sheet</h3>
          <${Button} variant="outline" onClick=${() => setSheetOpen(true)}>
            Open Sheet
          <//>
          <${Sheet} open=${sheetOpen} onOpenChange=${setSheetOpen}>
            <${SheetContent} onClose=${() => setSheetOpen(false)}>
              <${SheetHeader}>
                <${SheetTitle}>Settings<//>
                <${SheetDescription}>
                  Configure your preferences here.
                <//>
              <//>
              <div class="space-y-4 py-4">
                <${Field} label="Display name">
                  <${Input} value="John Doe" />
                <//>
                <${Field} label="Bio">
                  <${Input} value="I love coding" />
                <//>
              </div>
            <//>
          <//>
        </div>
      </div>
    </div>
  `
}
