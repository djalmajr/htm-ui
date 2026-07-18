// Demo inspired by https://ui.shadcn.com/examples/tasks
// Showcases: table, status/priority badges, per-row dropdown menu,
// selection checkbox, confirmation dialog. All native HTML5.

import { html } from "htm/preact";
import { Badge } from "htm-ui/badge.js";
import { Button } from "htm-ui/button.js";
import { Checkbox } from "htm-ui/checkbox.js";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  closeDialog,
  openDialog,
} from "htm-ui/dialog.js";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "htm-ui/dropdown-menu.js";
import { Icon } from "htm-ui/icon.js";
import { ScrollArea } from "htm-ui/scroll-area.js";
import { Input } from "htm-ui/input.js";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "htm-ui/table.js";

const TASKS = [
  { id: "TASK-8782", title: "You can't compress the program without quantifying the open-source SSD pixel!", status: "in-progress", priority: "medium", type: "Documentation" },
  { id: "TASK-7878", title: "Try to calculate the EXE feed, maybe it will index the multi-byte pixel!", status: "backlog", priority: "medium", type: "Documentation" },
  { id: "TASK-7839", title: "We need to bypass the neural TCP card!", status: "todo", priority: "high", type: "Bug" },
  { id: "TASK-5562", title: "The SAS interface is down, bypass the open-source pixel so we can back up the PNG bandwidth!", status: "backlog", priority: "medium", type: "Feature" },
  { id: "TASK-8686", title: "I'll parse the wireless SSL protocol, that should driver the API panel!", status: "canceled", priority: "medium", type: "Feature" },
  { id: "TASK-1280", title: "Use the digital TLS panel, then you can transmit the haptic system!", status: "done", priority: "high", type: "Bug" },
  { id: "TASK-7262", title: "The UTF8 application is down, parse the neural bandwidth so we can back up the PNG firewall!", status: "done", priority: "high", type: "Feature" },
  { id: "TASK-1138", title: "Generating the driver won't do anything, we need to quantify the 1080p SMTP bandwidth!", status: "in-progress", priority: "medium", type: "Feature" },
];

const STATUS_META = {
  backlog: { icon: "lucide:help-circle", label: "Backlog" },
  todo: { icon: "lucide:circle", label: "Todo" },
  "in-progress": { icon: "lucide:timer", label: "In Progress" },
  done: { icon: "lucide:check-circle-2", label: "Done" },
  canceled: { icon: "lucide:circle-off", label: "Canceled" },
};

const PRIORITY_META = {
  low: { icon: "lucide:arrow-down", label: "Low" },
  medium: { icon: "lucide:arrow-right", label: "Medium" },
  high: { icon: "lucide:arrow-up", label: "High" },
};

function TaskRow({ task }) {
  const status = STATUS_META[task.status];
  const priority = PRIORITY_META[task.priority];
  return html`
    <${TableRow}>
      <${TableCell}><${Checkbox} aria-label=${`Select ${task.id}`} /><//>
      <${TableCell} className="whitespace-nowrap font-mono text-xs text-muted-foreground">${task.id}<//>
      <${TableCell} className="min-w-0">
        <div class="flex min-w-0 items-center gap-2">
          <${Badge} variant="outline" className="font-normal">${task.type}<//>
          <span class="block min-w-0 truncate text-sm">${task.title}</span>
        </div>
      <//>
      <${TableCell}>
        <div class="flex items-center gap-2 whitespace-nowrap text-sm">
          <${Icon} icon=${status.icon} className="text-muted-foreground" />
          <span>${status.label}</span>
        </div>
      <//>
      <${TableCell}>
        <div class="flex items-center gap-2 whitespace-nowrap text-sm">
          <${Icon} icon=${priority.icon} className="text-muted-foreground" />
          <span>${priority.label}</span>
        </div>
      <//>
      <${TableCell}>
        <${DropdownMenu}>
          <${DropdownMenuTrigger}
            variant="ghost"
            size="icon"
            aria-label=${`Open actions for ${task.id}`}
          >
            <${Icon} icon="lucide:more-horizontal" />
          <//>
          <${DropdownMenuContent} align="end">
            <${DropdownMenuLabel}>Actions<//>
            <${DropdownMenuItem}>Edit<//>
            <${DropdownMenuItem}>Make a copy<//>
            <${DropdownMenuItem}>Favorite<//>
            <${DropdownMenuSeparator} />
            <${DropdownMenuItem} onClick=${openDialog("delete-task")}>
              Delete <span class="ml-auto text-xs text-muted-foreground">⌘⌫</span>
            <//>
          <//>
        <//>
      <//>
    <//>
  `;
}

export function TasksPage() {
  return html`
    <${ScrollArea} className="flex h-full w-full flex-1 flex-col gap-6 p-6">
      <div>
        <h2 class="text-2xl font-bold tracking-tight">Tasks</h2>
        <p class="text-muted-foreground text-sm mt-1">Here's a list of your tasks for this month.</p>
      </div>

      <div class="flex flex-col gap-3 @lg:flex-row @lg:items-center">
        <div class="flex flex-wrap items-center gap-2">
          <${Input} placeholder="Filter tasks..." className="min-w-0 flex-1 @sm:max-w-sm" />
          <${Button} variant="outline" size="sm">
            <${Icon} icon="lucide:plus-circle" size=${14} />
            Status
          <//>
          <${Button} variant="outline" size="sm">
            <${Icon} icon="lucide:plus-circle" size=${14} />
            Priority
          <//>
        </div>
        <${Button} variant="ghost" size="sm" className="self-start @lg:ml-auto @lg:self-auto">
          <${Icon} icon="lucide:settings-2" size=${14} />
          View
        <//>
      </div>

      <div class="min-w-0 max-w-full rounded-md border">
        <${Table} className="min-w-[40rem] table-fixed @5xl:min-w-[52rem]">
          <${TableHeader} className="bg-muted/50">
            <${TableRow}>
              <${TableHead} className="w-10"><span class="sr-only">Select</span><//>
              <${TableHead} className="w-24">Task<//>
              <${TableHead}>Title<//>
              <${TableHead} className="w-32">Status<//>
              <${TableHead} className="w-28">Priority<//>
              <${TableHead} className="w-10"><span class="sr-only">Actions</span><//>
            <//>
          <//>
          <${TableBody}>
            ${TASKS.map((task) => html`<${TaskRow} key=${task.id} task=${task} />`)}
          <//>
        <//>
      </div>

      <div class="flex flex-col gap-3 text-sm text-muted-foreground @sm:flex-row @sm:items-center @sm:justify-between">
        <div>0 of ${TASKS.length} row(s) selected.</div>
        <div class="flex items-center gap-2">
          <${Button} variant="outline" size="sm" disabled>Previous<//>
          <${Button} variant="outline" size="sm">Next<//>
        </div>
      </div>

      <${Dialog} id="delete-task">
        <${DialogContent}>
          <${DialogHeader}>
            <${DialogTitle}>Are you absolutely sure?<//>
            <${DialogDescription}>This action cannot be undone. The task will be permanently deleted.<//>
          <//>
          <${DialogFooter}>
            <${Button} variant="outline" onClick=${closeDialog("delete-task")}>Cancel<//>
            <${Button} variant="destructive" onClick=${closeDialog("delete-task")}>Delete<//>
          <//>
        <//>
      <//>
    <//>
  `;
}
