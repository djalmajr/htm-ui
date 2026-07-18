import { html } from "htm/preact";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  closeAlertDialog,
  openAlertDialog,
} from "htm-ui/alert-dialog.js";
import { Badge } from "htm-ui/badge.js";
import { Button } from "htm-ui/button.js";
import { ButtonGroup } from "htm-ui/button-group.js";
import { BarChartPlaceholder, ChartContainer } from "htm-ui/chart.js";
import { Checkbox } from "htm-ui/checkbox.js";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "htm-ui/card.js";
import { Icon } from "htm-ui/icon.js";
import { Input } from "htm-ui/input.js";
import { PopoverContent, PopoverTrigger } from "htm-ui/popover.js";
import { Switch } from "htm-ui/switch.js";
import { Textarea } from "htm-ui/textarea.js";
import { ScrollArea } from "htm-ui/scroll-area.js";

const CONTRIBUTIONS = [18, 32, 24, 42, 29, 48];

export function HomePage() {
  return html`
    <${ScrollArea} className="flex-1 bg-background">
      <section class="bg-background">
        <div class="mx-auto flex max-w-6xl flex-col items-center gap-5 px-6 pb-14 pt-16 text-center">
          <${Badge} variant="secondary"><${Icon} icon="lucide:sparkles" size=${14} /> Preact + htm is now available<//>
          <h1 class="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">The foundation for your design system.</h1>
          <p class="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">Beautifully designed components that you can customize, extend, and ship directly in the browser. Open source. Open code.</p>
          <div class="flex flex-wrap justify-center gap-3">
            <a href="components/accordion"><${Button}>Browse components <${Icon} icon="lucide:arrow-right" size=${15} /><//></a>
            <a href="installation"><${Button} variant="outline">Get started<//></a>
          </div>
        </div>
      </section>
      <section class="mx-auto grid max-w-6xl gap-4 px-6 py-8 lg:grid-cols-[1.05fr_1fr_1fr]">
        <${Card} className="bg-card/80">
          <${CardContent} className="flex h-full flex-col gap-5 p-5">
            <div class="flex flex-wrap gap-2">
              <${Button} size="sm">Button <${Icon} icon="lucide:arrow-right" size=${14} /><//>
              <${Button} size="sm" variant="secondary">Secondary<//>
              <${Button} size="sm" variant="outline">Outline<//>
            </div>
            <${Input} placeholder="Search components" />
            <${Textarea} placeholder="Write a message..." rows="3" />
            <div class="flex items-center gap-3">
              <${Badge}>Badge<//>
              <${Badge} variant="secondary">Secondary<//>
              <${Checkbox} checked aria-label="Mark complete" />
              <${Switch} defaultChecked aria-label="Enable updates" />
            </div>
            <div class="flex items-center justify-between gap-3">
              <${Button} size="sm" variant="outline" onClick=${openAlertDialog("home-alert-dialog")}>Alert Dialog<//>
              <div>
                <${ButtonGroup}>
                  <${Button} size="sm" variant="outline">Button Group<//>
                  <${PopoverTrigger} targetId="home-button-group-popover" variant="outline" size="sm" className="px-2" aria-label="Toggle button group actions">
                    <${Icon} icon="lucide:chevron-down" size=${14} />
                  <//>
                <//>
                <${PopoverContent} id="home-button-group-popover" align="end" className="w-auto p-1">
                  <div role="group" class="flex flex-col items-stretch gap-1 text-xs">
                    <button type="button" popovertarget="home-button-group-popover" popovertargetaction="hide" class="rounded px-2 py-1 text-left hover:bg-accent">Save</button>
                    <button type="button" popovertarget="home-button-group-popover" popovertargetaction="hide" class="rounded px-2 py-1 text-left hover:bg-accent">Share</button>
                  </div>
                <//>
              </div>
            </div>
            <div class="mt-auto rounded-lg border bg-muted/30 p-3">
              <p class="text-xs font-medium uppercase tracking-wider text-muted-foreground">Component playground</p>
              <p class="mt-1 text-sm text-muted-foreground">Test buttons, inputs, feedback, and states in one place.</p>
            </div>
          <//>
        <//>
        <${Card} className="bg-card/80">
          <${CardHeader}>
            <${CardTitle}>Contribution history<//>
            <${CardDescription}>Last 6 months of activity<//>
          <//>
          <${CardContent} className="flex flex-col gap-4">
            <${ChartContainer} className="min-h-[220px]"><${BarChartPlaceholder} data=${CONTRIBUTIONS} labels=${["Dec", "Jan", "Feb", "Mar", "Apr", "May"]} /><//>
            <div class="rounded-lg bg-muted/50 p-4"><p class="text-xs uppercase tracking-wider text-muted-foreground">Upcoming</p><p class="font-semibold">June 2026</p><p class="text-sm text-muted-foreground">Scheduled release</p></div>
            <${Button} className="w-full">View full report<//>
          <//>
        <//>
        <${Card} className="bg-card/80">
          <${CardContent} className="flex min-h-[390px] h-full flex-col items-center justify-start gap-5 p-6 text-center">
            <div class="flex size-44 items-center justify-center rounded-2xl border bg-muted/50"><div class="grid grid-cols-5 gap-1">${Array.from({ length: 25 }, (_, index) => html`<span key=${index} class=${`size-5 rounded-sm ${index % 3 === 0 || index % 7 === 0 ? "bg-primary" : "bg-primary/20"}`}></span>`)}</div></div>
            <div class="flex flex-col gap-1"><${CardTitle}>Explore the registry<//><${CardDescription}>Browse live previews and copy the code for every component.<//></div>
            <a href="components/accordion"><${Button} variant="outline">Open components <${Icon} icon="lucide:arrow-up-right" size=${14} /><//></a>
            <div class="mt-auto w-full rounded-lg bg-muted/50 p-3 text-left">
              <p class="text-xs font-medium uppercase tracking-wider text-muted-foreground">Registry ready</p>
              <p class="mt-1 text-sm text-muted-foreground">50+ buildless components, examples, and copy-ready source.</p>
            </div>
          <//>
        <//>
      </section>
      <section class="mx-auto grid max-w-6xl gap-4 px-6 pb-10 md:grid-cols-2 lg:grid-cols-4">
        ${[
          ["Analytics", "Track patterns with responsive charts.", "lucide:chart-no-axes-combined"],
          ["Forms", "Build accessible inputs and workflows.", "lucide:clipboard-pen-line"],
          ["Navigation", "Keep complex apps easy to explore.", "lucide:panel-left"],
          ["Feedback", "Communicate state with clarity.", "lucide:message-circle"],
        ].map(([title, text, icon]) => html`
          <${Card} key=${title} className="bg-card/70">
            <${CardHeader}><${Icon} icon=${icon} size=${24} className="text-primary" /><${CardTitle} className="text-base">${title}<//><${CardDescription}>${text}<//><//>
          <//>
        `)}
      </section>
      <${AlertDialog} id="home-alert-dialog">
        <${AlertDialogContent}>
          <${AlertDialogHeader}>
            <${AlertDialogTitle}>Ready to continue?</${AlertDialogTitle}>
            <${AlertDialogDescription}>This is a live Alert Dialog example from the home page.</${AlertDialogDescription}>
          <//>
          <${AlertDialogFooter}>
            <${Button} variant="outline" onClick=${closeAlertDialog("home-alert-dialog")}>Cancel<//>
            <${Button} onClick=${closeAlertDialog("home-alert-dialog")}>Continue<//>
          <//>
        <//>
      <//>
    <//>
  `;
}
