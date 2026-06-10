import { html } from "htm/preact"
import { Button } from "shadcn-htm/button.js"
import { Input } from "shadcn-htm/input.js"
import { Field, FieldLabel } from "shadcn-htm/field.js"
import { Dialog, DialogContent, DialogHeader, DialogFooter, DialogTitle, DialogDescription, openDialog, closeDialog } from "shadcn-htm/dialog.js"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, openSheet, closeSheet } from "shadcn-htm/sheet.js"

export function DialogPage() {
  return html`
    <div class="space-y-8">
      <div class="space-y-2">
        <h1 class="text-3xl font-bold tracking-tight">Dialog & Sheet</h1>
        <p class="text-muted-foreground">Modal dialogs and side panels for user interaction.</p>
      </div>

      <div class="rounded-lg border bg-card p-4">
        <pre class="text-sm font-mono"><code>import { Dialog, DialogContent, openDialog, closeDialog, ... } from 'shadcn-htm/dialog.js'
import { Sheet, SheetContent, openSheet, closeSheet, ... } from 'shadcn-htm/sheet.js'</code></pre>
      </div>

      <div class="space-y-6">
        <div class="space-y-3">
          <h3 class="text-sm font-medium text-muted-foreground">Dialog</h3>
          <${Button} variant="outline" onClick=${openDialog("profile-dialog")}>
            Open Dialog
          <//>
          <${Dialog} id="profile-dialog">
            <${DialogContent}>
              <${DialogHeader}>
                <${DialogTitle}>Edit profile<//>
                <${DialogDescription}>
                  Make changes to your profile here. Click save when you're done.
                <//>
              <//>
              <div class="space-y-4 py-2">
                <${Field}>
                  <${FieldLabel}>Name<//>
                  <${Input} value="John Doe" />
                <//>
                <${Field}>
                  <${FieldLabel}>Username<//>
                  <${Input} value="@johndoe" />
                <//>
              </div>
              <${DialogFooter}>
                <${Button} variant="outline" onClick=${closeDialog("profile-dialog")}>Cancel<//>
                <${Button} onClick=${closeDialog("profile-dialog")}>Save changes<//>
              <//>
            <//>
          <//>
        </div>

        <div class="space-y-3">
          <h3 class="text-sm font-medium text-muted-foreground">Sheet</h3>
          <${Button} variant="outline" onClick=${openSheet("settings-sheet")}>
            Open Sheet
          <//>
          <${Sheet} id="settings-sheet">
            <${SheetContent}>
              <${SheetHeader}>
                <${SheetTitle}>Settings<//>
                <${SheetDescription}>
                  Configure your preferences here.
                <//>
              <//>
              <div class="space-y-4 py-4">
                <${Field}>
                  <${FieldLabel}>Display name<//>
                  <${Input} value="John Doe" />
                <//>
                <${Field}>
                  <${FieldLabel}>Bio<//>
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
