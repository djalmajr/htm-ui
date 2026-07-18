// Live reference — sidebar on the left lists every available component.
// Each entry renders a functional HTM UI example directly in the browser.

import { html } from "htm/preact";
import { useEffect, useId, useState } from "preact/hooks";

import { Accordion, AccordionItem } from "htm-ui/accordion.js";
import { Alert, AlertDescription, AlertTitle } from "htm-ui/alert.js";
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
import { AspectRatio } from "htm-ui/aspect-ratio.js";
import { Attachment, AttachmentAction, AttachmentActions, AttachmentContent, AttachmentDescription, AttachmentMedia, AttachmentTitle } from "htm-ui/attachment.js";
import { Avatar, AvatarFallback } from "htm-ui/avatar.js";
import { Badge } from "htm-ui/badge.js";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "htm-ui/breadcrumb.js";
import { Button } from "htm-ui/button.js";
import { ButtonGroup, ButtonGroupSeparator } from "htm-ui/button-group.js";
import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "htm-ui/bubble.js";
import { Calendar } from "htm-ui/calendar.js";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "htm-ui/card.js";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "htm-ui/carousel.js";
import { BarChartPlaceholder, ChartContainer, LineChartPlaceholder } from "htm-ui/chart.js";
import { Checkbox } from "htm-ui/checkbox.js";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "htm-ui/collapsible.js";
import { Combobox } from "htm-ui/combobox.js";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "htm-ui/command.js";
import {
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuTrigger,
  useContextMenu,
} from "htm-ui/context-menu.js";
import { DataTable } from "htm-ui/data-table.js";
import { DatePicker } from "htm-ui/date-picker.js";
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
import { DirectionProvider, useDirection } from "htm-ui/direction.js";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  closeDrawer,
  openDrawer,
} from "htm-ui/drawer.js";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "htm-ui/dropdown-menu.js";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "htm-ui/empty.js";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "htm-ui/field.js";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "htm-ui/hover-card.js";
import { Icon } from "htm-ui/icon.js";
import { Input } from "htm-ui/input.js";
import { InputGroup, InputGroupAddon, InputGroupInput } from "htm-ui/input-group.js";
import { InputOTP, InputOTPSeparator } from "htm-ui/input-otp.js";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "htm-ui/item.js";
import { Kbd } from "htm-ui/kbd.js";
import { Label } from "htm-ui/label.js";
import { MaskInput } from "htm-ui/mask-input.js";
import { Marker, MarkerContent, MarkerIcon } from "htm-ui/marker.js";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "htm-ui/menubar.js";
import { Message, MessageAvatar, MessageContent, MessageFooter, MessageGroup, MessageHeader } from "htm-ui/message.js";
import { MessageScroller, MessageScrollerButton, MessageScrollerContent, MessageScrollerItem, MessageScrollerProvider, MessageScrollerViewport } from "htm-ui/message-scroller.js";
import { NativeSelect, NativeSelectItem } from "htm-ui/native-select.js";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "htm-ui/navigation-menu.js";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "htm-ui/pagination.js";
import { PopoverContent, PopoverTrigger } from "htm-ui/popover.js";
import { Progress } from "htm-ui/progress.js";
import { RadioGroup, RadioGroupItem } from "htm-ui/radio-group.js";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "htm-ui/resizable.js";
import { ScrollArea } from "htm-ui/scroll-area.js";
import { Select, SelectGroup, SelectItem } from "htm-ui/select.js";
import { Separator } from "htm-ui/separator.js";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  closeSheet,
  openSheet,
} from "htm-ui/sheet.js";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "htm-ui/sidebar.js";
import { Skeleton } from "htm-ui/skeleton.js";
import { Slider } from "htm-ui/slider.js";
import { Toast, Toaster, toast } from "htm-ui/sonner.js";
import { Spinner } from "htm-ui/spinner.js";
import { Switch } from "htm-ui/switch.js";
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "htm-ui/table.js";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "htm-ui/tabs.js";
import { Textarea } from "htm-ui/textarea.js";
import { Toggle } from "htm-ui/toggle.js";
import { ToggleGroup, ToggleGroupItem } from "htm-ui/toggle-group.js";
import { Tooltip } from "htm-ui/tooltip.js";
import { TypographyBlockquote, TypographyH1, TypographyH2, TypographyInlineCode, TypographyLead, TypographyMuted, TypographyP } from "htm-ui/typography.js";
import { withDeploymentBase, withDocsBase } from "../lib/paths.js";
import {
  ActionBar, AngleSlider, AvatarGroup, BadgeOverflow, Banner, CheckboxGroup, CircularProgress, ColorPicker, ColorSwatch,
  CompareSlider, Cropper, Editable, FileUpload, FPS, Gauge, Kanban, KeyValue, Listbox, Marquee, Masonry, MediaPlayer,
  Mention, PhoneInput, QRCode, Rating, RelativeTimeCard, ScrollSpy, Scroller, SegmentedInput, SelectionToolbar, Sortable,
  SpeedDial, Stack, Stat, Status, Stepper, Swap, TagsInput, TimePicker, Timeline, Tour,
} from "htm-ui/dice-extras.js";
import { getComponentDoc, getExampleCode } from "./component-docs.js";

// ─────────────────────────────────────────────────────────────────────────────
// Demos — one function per component. Keep them short (5-30 lines).
// ─────────────────────────────────────────────────────────────────────────────

function DirectionPreview() {
  const dir = useDirection();
  return html`<p class="rounded-md border p-3 text-sm">Direction from context: <strong>${dir}</strong> — مرحباً بالعالم</p>`;
}

function PopoverDemo() {
  const id = `demo-popover-${useId()}`;
  return html`
    <${PopoverTrigger} targetId=${id} variant="outline">Open popover<//>
    <${PopoverContent} id=${id}>
      <h4 class="text-sm font-medium mb-2">Dimensions</h4>
      <p class="text-sm text-muted-foreground">Set the dimensions for the layer.</p>
    <//>
  `;
}

const DEMOS = {
  Accordion: () => html`
    <${Accordion}>
      <${AccordionItem} title="Is it accessible?" open>Yes. Uses HTML5 <code>&lt;details&gt;</code>.<//>
      <${AccordionItem} title="Is it styled?">Yes. Semantic HTM UI theme tokens.<//>
      <${AccordionItem} title="Is it animated?">CSS-only via group-open:rotate-180.<//>
    <//>
  `,
  Alert: () => html`
    <div class="space-y-3 max-w-lg">
      <${Alert}>
        <iconify-icon icon="lucide:info"></iconify-icon>
        <${AlertTitle}>Heads up<//>
        <${AlertDescription}>You can add components to your app.<//>
      <//>
      <${Alert} variant="destructive">
        <iconify-icon icon="lucide:triangle-alert"></iconify-icon>
        <${AlertTitle}>Error<//>
        <${AlertDescription}>Your session has expired.<//>
      <//>
    </div>
  `,
  AlertDialog: () => html`
    <${Button} variant="outline" onClick=${openAlertDialog("demo-alert-dialog")}>Show alert<//>
    <${AlertDialog} id="demo-alert-dialog">
      <${AlertDialogContent}>
        <${AlertDialogHeader}>
          <${AlertDialogTitle}>Are you absolutely sure?<//>
          <${AlertDialogDescription}>This action cannot be undone.<//>
        <//>
        <${AlertDialogFooter}>
          <${Button} variant="outline" onClick=${closeAlertDialog("demo-alert-dialog")}>Cancel<//>
          <${Button} variant="destructive" onClick=${closeAlertDialog("demo-alert-dialog")}>Continue<//>
        <//>
      <//>
    <//>
  `,
  AspectRatio: () => html`
    <${AspectRatio} ratio=${16 / 9} className="bg-muted rounded-md max-w-md flex items-center justify-center text-muted-foreground">
      16:9
    <//>
  `,
  Attachment: () => {
    const [available, setAvailable] = useState(true);
    const [message, setMessage] = useState("Upload complete");
    if (!available) return html`<div class="flex max-w-md items-center justify-between rounded-md border border-dashed p-4 text-sm"><span>Attachment removed.<//><${Button} variant="outline" size="sm" onClick=${() => { setAvailable(true); setMessage("Upload complete"); }}>Undo<//><//>`;
    return html`<div class="grid max-w-md gap-2"><${Attachment}><${AttachmentMedia}><${Icon} icon="lucide:file-text" /><//><${AttachmentContent}><${AttachmentTitle}>project-brief.pdf<//><${AttachmentDescription}>2.4 MB · ${message}<//><//><${AttachmentActions}><${AttachmentAction} aria-label="Download" onClick=${() => setMessage("Download started")}><${Icon} icon="lucide:download" size=${15} /><//><${AttachmentAction} aria-label="Remove" onClick=${() => setAvailable(false)}><${Icon} icon="lucide:x" size=${15} /><//><//><//><p aria-live="polite" class="text-xs text-muted-foreground">${message}<//><//>`;
  },
  Avatar: () => html`
    <div class="flex items-center gap-3">
      <${Avatar}><${AvatarFallback}>CN<//><//>
      <${Avatar}><${AvatarFallback}>AB<//><//>
      <${Avatar}><${AvatarFallback}>+5<//><//>
    </div>
  `,
  Badge: () => html`
    <div class="flex flex-wrap gap-2">
      <${Badge}>Default<//>
      <${Badge} variant="secondary">Secondary<//>
      <${Badge} variant="outline">Outline<//>
      <${Badge} variant="destructive">Destructive<//>
    </div>
  `,
  Breadcrumb: () => html`
    <${Breadcrumb}>
      <${BreadcrumbList}>
        <${BreadcrumbItem}><${BreadcrumbLink} href="/apps/docs/introduction">Home<//><//>
        <${BreadcrumbSeparator} />
        <${BreadcrumbItem}><${BreadcrumbLink} href="/apps/docs/components">Settings<//><//>
        <${BreadcrumbSeparator} />
        <${BreadcrumbItem}><${BreadcrumbPage}>Profile<//><//>
      <//>
    <//>
  `,
  Bubble: () => html`
    <${BubbleGroup} className="max-w-sm">
      <${Bubble} variant="muted"><${BubbleContent}>Can you review the prototype?<//><//>
      <${Bubble} variant="default" align="end">
        <${BubbleContent}>Yes — the interaction looks great.<//>
        <${BubbleReactions}>👍 2<//>
      <//>
    <//>
  `,
  Button: () => {
    const [lastAction, setLastAction] = useState("Choose an action.");
    const action = (label) => () => setLastAction(`${label} button clicked.`);
    return html`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-2">
        <${Button} onClick=${action("Default")}>Default<//>
        <${Button} variant="secondary" onClick=${action("Secondary")}>Secondary<//>
        <${Button} variant="outline" onClick=${action("Outline")}>Outline<//>
        <${Button} variant="ghost" onClick=${action("Ghost")}>Ghost<//>
        <${Button} variant="link" onClick=${action("Link")}>Link<//>
        <${Button} variant="destructive" onClick=${action("Destructive")}>Destructive<//>
      </div>
      <div class="flex flex-wrap gap-2 items-center">
        <${Button} size="sm" onClick=${action("Small")}>sm<//>
        <${Button} onClick=${action("Default size")}>default<//>
        <${Button} size="lg" onClick=${action("Large")}>lg<//>
        <${Button} size="icon" aria-label="Add" onClick=${action("Add")}><${Icon} icon="lucide:plus" /><//>
      </div>
      <p aria-live="polite" class="text-sm text-muted-foreground">${lastAction}<//>
    </div>
  `;
  },
  ButtonGroup: () => {
    const [period, setPeriod] = useState("Month");
    return html`<div class="grid gap-2"><${ButtonGroup}>${["Year", "Month", "Day"].map((option) => html`<${Button} key=${option} variant=${period === option ? "default" : "outline"} aria-pressed=${period === option} onClick=${() => setPeriod(option)}>${option}<//>`)}<//><p aria-live="polite" class="text-sm text-muted-foreground">Showing results by ${period.toLowerCase()}.<//><//>`;
  },
  Calendar: () => {
    const [selected, setSelected] = useState(new Date());
    return html`<${Calendar} selected=${selected} onSelect=${setSelected} />`;
  },
  Card: () => html`
    <${Card} className="max-w-sm">
      <${CardHeader}>
        <${CardTitle}>Card title<//>
        <${CardDescription}>Card description goes here.<//>
      <//>
      <${CardContent}>
        <p class="text-sm text-muted-foreground">Card content with mock data.</p>
      <//>
    <//>
  `,
  Carousel: () => html`
    <${Carousel} className="max-w-md">
      <${CarouselContent}>
        ${[1, 2, 3, 4, 5].map(
          (i) => html`
            <${CarouselItem} key=${i}>
              <${Card} className="h-32 flex items-center justify-center">
                <span class="text-3xl font-semibold">${i}</span>
              <//>
            <//>
          `,
        )}
      <//>
      <${CarouselPrevious} />
      <${CarouselNext} />
    <//>
  `,
  Chart: () => html`
    <${ChartContainer} className="max-w-md text-primary">
      <${BarChartPlaceholder} data=${[40, 25, 55, 45, 65, 35, 75, 50, 60, 30, 70, 45]} />
    <//>
    <div class="text-primary mt-3 max-w-md">
      <${LineChartPlaceholder} data=${[10, 30, 20, 50, 40, 70, 60, 90]} />
    </div>
  `,
  Checkbox: () => html`
    <div class="space-y-2">
      <label class="flex items-center gap-2 text-sm"><${Checkbox} defaultChecked /> Accept terms<//>
      <label class="flex items-center gap-2 text-sm"><${Checkbox} /> Send me emails<//>
      <label class="flex items-center gap-2 text-sm opacity-50"><${Checkbox} disabled /> Disabled<//>
    </div>
  `,
  Collapsible: () => html`
    <${Collapsible} className="max-w-md space-y-2">
      <${CollapsibleTrigger} className="flex items-center justify-between w-full p-2 rounded-md border">
        Toggle content
        <iconify-icon icon="lucide:chevron-down" width="14" class="group-open:rotate-180 transition-transform"></iconify-icon>
      <//>
      <${CollapsibleContent} className="rounded-md border p-3 text-sm text-muted-foreground">
        Hidden content revealed via &lt;details&gt;.
      <//>
    <//>
  `,
  Combobox: () => html`
    <${Combobox} id="demo-cb" placeholder="Search framework..." options=${[
      "Next.js", "Remix", "Astro", "Nuxt", "SvelteKit", "Solid Start"
    ]} />
  `,
  Command: () => html`
    <${Command} className="max-w-sm border shadow-md">
      <${CommandInput} placeholder="Type a command..." />
      <${CommandList}>
        <${CommandEmpty}>No commands found.<//>
        <${CommandGroup} heading="Suggestions">
          <${CommandItem}><${Icon} icon="lucide:calendar" /> Calendar<//>
          <${CommandItem}><${Icon} icon="lucide:smile" /> Search Emoji<//>
          <${CommandItem}><${Icon} icon="lucide:calculator" /> Calculator<//>
        <//>
        <${CommandSeparator} />
        <${CommandGroup} heading="Settings">
          <${CommandItem}><${Icon} icon="lucide:user" /> Profile<${CommandShortcut}>⌘P<//><//>
          <${CommandItem}><${Icon} icon="lucide:settings" /> Settings<${CommandShortcut}>⌘S<//><//>
        <//>
      <//>
    <//>
  `,
  ContextMenu: () => {
    const ctx = useContextMenu();
    return html`
      <${ContextMenuTrigger} onContextMenu=${ctx.onContextMenu}>
        <div class="flex h-32 w-64 items-center justify-center rounded-md border border-dashed text-sm text-muted-foreground">
          Right-click here
        </div>
      <//>
      <${ContextMenuContent} pos=${ctx.pos} onClose=${ctx.close}>
        <${ContextMenuLabel}>Actions<//>
        <${ContextMenuItem}>Edit<//>
        <${ContextMenuItem}>Duplicate<//>
        <${ContextMenuSeparator} />
        <${ContextMenuItem}>Delete<//>
      <//>
    `;
  },
  DataTable: () => html`
    <${DataTable}
      className="max-w-2xl"
      columns=${[
        { key: "status", header: "Status" },
        { key: "email", header: "Email" },
        { key: "amount", header: "Amount", cellClassName: "text-right" },
      ]}
      data=${[
        { id: 1, status: "Success", email: "ken99@example.com", amount: "$316.00" },
        { id: 2, status: "Processing", email: "abe45@example.com", amount: "$242.00" },
        { id: 3, status: "Failed", email: "maria@example.com", amount: "$837.00" },
        { id: 4, status: "Success", email: "silas@example.com", amount: "$874.00" },
        { id: 5, status: "Success", email: "alex@example.com", amount: "$721.00" },
        { id: 6, status: "Processing", email: "lee@example.com", amount: "$409.00" },
      ]}
      pageSize=${4}
      filterPlaceholder="Filter payments..."
    />
  `,
  DatePicker: () => {
    const [date, setDate] = useState(new Date());
    return html`
      <div class="space-y-2">
        <${DatePicker} value=${date} onChange=${setDate} />
        <p class="text-xs text-muted-foreground">${date ? date.toLocaleDateString() : "No date selected"}</p>
      </div>
    `;
  },
  Dialog: () => html`
    <${Button} onClick=${openDialog("demo-dialog")}>Open Dialog<//>
    <${Dialog} id="demo-dialog">
      <${DialogContent}>
        <${DialogHeader}>
          <${DialogTitle}>Edit profile<//>
          <${DialogDescription}>Make changes to your profile here.<//>
        <//>
        <div class="space-y-2">
          <${Label} for="demo-dialog-name">Name<//>
          <${Input} id="demo-dialog-name" value="Pedro Duarte" />
        </div>
        <${DialogFooter}>
          <${Button} variant="outline" onClick=${closeDialog("demo-dialog")}>Cancel<//>
          <${Button} onClick=${closeDialog("demo-dialog")}>Save<//>
        <//>
      <//>
    <//>
  `,
  Direction: () => html`
    <${DirectionProvider} dir="rtl">
      <${DirectionPreview} />
    <//>
  `,
  Drawer: () => html`
    <${Button} variant="outline" onClick=${openDrawer("demo-drawer")}>Open Drawer<//>
    <${Drawer} id="demo-drawer" side="right">
      <${DrawerContent}>
        <${DrawerHeader}>
          <${DrawerTitle}>Drawer title<//>
          <${DrawerDescription}>A side panel using native &lt;dialog&gt;.<//>
        <//>
        <${DrawerFooter}>
          <${Button} onClick=${closeDrawer("demo-drawer")}>Close<//>
        <//>
      <//>
    <//>
  `,
  DropdownMenu: () => html`
    <${DropdownMenu}>
      <${DropdownMenuTrigger} variant="outline">
        Open menu<${Icon} icon="lucide:chevron-down" size=${14} />
      <//>
      <${DropdownMenuContent}>
        <${DropdownMenuLabel}>My Account<//>
        <${DropdownMenuItem}>Profile<//>
        <${DropdownMenuItem}>Billing<//>
        <${DropdownMenuSeparator} />
        <${DropdownMenuItem}>Logout<//>
      <//>
    <//>
  `,
  Empty: () => {
    const [writing, setWriting] = useState(false);
    if (writing) return html`<form class="grid max-w-md gap-3 rounded-lg border p-4" onSubmit=${(event) => event.preventDefault()}><${Label} for="empty-message">New message<//><${Textarea} id="empty-message" placeholder="Write your message..." /><div class="flex justify-end"><${Button} type="submit">Send message<//><//></form>`;
    return html`<${Empty} className="max-w-md">
      <${EmptyHeader}>
        <${EmptyMedia} variant="icon"><${Icon} icon="lucide:inbox" size=${24} /><//>
        <${EmptyTitle}>No messages<//>
        <${EmptyDescription}>You have no messages in your inbox yet.<//>
      <//>
      <${EmptyContent}>
        <${Button} onClick=${() => setWriting(true)}>Start writing<//>
      <//>
    <//>`;
  },
  Field: () => html`
    <${FieldSet} className="max-w-md">
      <${FieldLegend}>Account<//>
      <${FieldGroup}>
        <${Field}>
          <${FieldLabel} for="demo-field-username">Username<//>
          <${Input} id="demo-field-username" value="htm-ui" aria-describedby="demo-field-username-description" />
          <${FieldDescription} id="demo-field-username-description">Public display name.<//>
        <//>
        <${FieldSeparator}>or<//>
        <${Field}>
          <${FieldLabel} for="demo-field-email">Email<//>
          <${Input} id="demo-field-email" type="email" value="m@example.com" />
        <//>
      <//>
    <//>
  `,
  HoverCard: () => html`
    <${HoverCard}>
      <${HoverCardTrigger}><${Button} variant="link">@htm-ui<//><//>
      <${HoverCardContent}>
        <div class="flex gap-3">
          <${Avatar}><${AvatarFallback}>SC<//><//>
          <div>
            <p class="text-sm font-semibold">HTM UI</p>
            <p class="text-xs text-muted-foreground">Joined December 2021</p>
          </div>
        </div>
      <//>
    <//>
  `,
  Icon: () => html`
    <div class="flex items-center gap-3">
      <${Icon} icon="lucide:home" />
      <${Icon} icon="lucide:settings" size=${24} />
      <${Icon} icon="lucide:heart" size=${32} className="text-destructive" />
    </div>
  `,
  Input: () => html`
    <div class="space-y-2 max-w-sm">
      <${Input} placeholder="Email" aria-label="Email" />
      <${Input} type="password" value="password123" aria-label="Password" />
      <${Input} value="Disabled" aria-label="Disabled input" disabled />
    </div>
  `,
  InputGroup: () => html`
    <${InputGroup} className="max-w-sm">
      <${InputGroupAddon}><${Icon} icon="lucide:search" /><//>
      <${InputGroupInput} placeholder="Search..." aria-label="Search" />
      <${InputGroupAddon} align="inline-end"><${Kbd}>⌘K<//><//>
    <//>
  `,
  InputOTP: () => {
    const [v, setV] = useState("");
    return html`<${InputOTP} length=${6} value=${v} onChange=${setV} />`;
  },
  Item: () => {
    const [downloaded, setDownloaded] = useState("");
    return html`<div class="grid max-w-md gap-2"><${ItemGroup}>
      <${Item} variant="outline">
        <${ItemMedia} variant="icon"><${Icon} icon="lucide:file-text" size=${20} /><//>
        <${ItemContent}>
          <${ItemTitle}>document.pdf<//>
          <${ItemDescription}>2.4 MB · uploaded 2 days ago<//>
        <//>
        <${ItemActions}>
          <${Button} variant="ghost" size="icon-sm" aria-label="Download document.pdf" onClick=${() => setDownloaded("document.pdf")}><${Icon} icon="lucide:download" /><//>
        <//>
      <//>
      <${Item} variant="outline" size="sm">
        <${ItemMedia} variant="icon"><${Icon} icon="lucide:image" size=${18} /><//>
        <${ItemContent}>
          <${ItemTitle}>cover.png<//>
          <${ItemDescription}>1.1 MB<//>
        <//>
      <//>
    <//><p aria-live="polite" class="text-xs text-muted-foreground">${downloaded ? `Downloading ${downloaded}…` : "Choose a file action."}<//><//>`;
  },
  Kbd: () => html`<p class="text-sm">Press <${Kbd}>⌘<//> + <${Kbd}>K<//> to open.</p>`,
  Label: () => html`
    <div class="space-y-2 max-w-sm">
      <${Label} for="demo-label-input">Email<//>
      <${Input} id="demo-label-input" type="email" placeholder="m@example.com" />
    </div>
  `,
  MaskInput: () => html`<${MaskInput} mask="#### #### #### ####" inputMode="numeric" placeholder="Card number" aria-label="Card number" className="max-w-sm" />`,
  Marker: () => html`
    <div class="w-full max-w-md space-y-4">
      <${Marker}>
        <${MarkerIcon}><${Icon} icon="lucide:circle-check" className="text-green-600" /><//>
        <${MarkerContent}>Deployment completed<//>
      <//>
      <${Marker} variant="separator"><${MarkerContent}>Today<//><//>
      <${Marker} variant="border">
        <${MarkerIcon}><${Icon} icon="lucide:info" /><//>
        <${MarkerContent}>Three unread updates<//>
      <//>
    </div>
  `,
  Menubar: () => html`
    <${Menubar}>
      <${MenubarMenu}>
        <${MenubarTrigger}>File<//>
        <${MenubarContent}>
          <${MenubarItem}>New Tab <${MenubarShortcut}>⌘T<//><//>
          <${MenubarItem}>New Window<//>
          <${MenubarSeparator} />
          <${MenubarItem}>Print<//>
        <//>
      <//>
      <${MenubarMenu}>
        <${MenubarTrigger}>Edit<//>
        <${MenubarContent}>
          <${MenubarItem}>Undo<//>
          <${MenubarItem}>Redo<//>
        <//>
      <//>
    <//>
  `,
  Message: () => html`
    <${MessageGroup} className="max-w-md">
      <${Message}>
        <${MessageAvatar}>AI<//>
        <${MessageContent}>
          <${MessageHeader}>Assistant · 10:42<//>
          <${Bubble} variant="muted"><${BubbleContent}>How can I help with the prototype?<//><//>
          <${MessageFooter}>Delivered<//>
        <//>
      <//>
      <${Message} align="end">
        <${MessageAvatar}>You<//>
        <${MessageContent}>
          <${MessageHeader}>You · 10:43<//>
          <${Bubble}><${BubbleContent}>Show me the new components.<//><//>
        <//>
      <//>
    <//>
  `,
  MessageScroller: () => html`
    <${MessageScrollerProvider}>
      <${MessageScroller} className="h-56 max-w-md rounded-md border">
        <${MessageScrollerViewport}>
          <${MessageScrollerContent}>
            ${Array.from({ length: 10 }, (_, index) => html`
              <${MessageScrollerItem} key=${index} scrollAnchor=${index === 9}>
                <${Bubble} variant=${index % 2 ? "default" : "muted"} align=${index % 2 ? "end" : "start"}>Message ${index + 1}<//>
              <//>
            `)}
          <//>
        <//>
        <${MessageScrollerButton} direction="start" />
        <${MessageScrollerButton} direction="end" />
      <//>
    <//>
  `,
  NativeSelect: () => html`
    <${NativeSelect} className="max-w-sm" aria-label="Team">
      <${NativeSelectItem} value="design">Design<//>
      <${NativeSelectItem} value="engineering">Engineering<//>
      <${NativeSelectItem} value="product">Product<//>
    <//>
  `,
  NavigationMenu: () => html`
    <${NavigationMenu}>
      <${NavigationMenuList}>
        <${NavigationMenuItem}>
          <${NavigationMenuTrigger}>Getting started<//>
          <${NavigationMenuContent} className="w-72">
            <${NavigationMenuLink}><strong>Introduction</strong><br/><span class="text-muted-foreground text-xs">Overview</span><//>
            <${NavigationMenuLink}>Installation<//>
          <//>
        <//>
        <${NavigationMenuItem}>
          <${NavigationMenuTrigger}>Components<//>
          <${NavigationMenuContent} className="w-72">
            <${NavigationMenuLink}>Buttons<//>
            <${NavigationMenuLink}>Cards<//>
          <//>
        <//>
      <//>
    <//>
  `,
  Pagination: () => html`
    <${Pagination}>
      <${PaginationContent}>
        <${PaginationItem}><${PaginationPrevious} href="#pagination-page-1" /><//>
        <${PaginationItem}><${PaginationLink} href="#pagination-page-1">1<//><//>
        <${PaginationItem}><${PaginationLink} href="#pagination-page-2" active>2<//><//>
        <${PaginationItem}><${PaginationLink} href="#pagination-page-3">3<//><//>
        <${PaginationItem}><${PaginationEllipsis} /><//>
        <${PaginationItem}><${PaginationNext} href="#pagination-page-3" /><//>
      <//>
    <//>
  `,
  Popover: PopoverDemo,
  Progress: () => html`
    <div class="space-y-3 max-w-sm">
      <${Progress} value=${30} />
      <${Progress} value=${60} />
      <${Progress} value=${90} />
    </div>
  `,
  RadioGroup: () => html`
    <${RadioGroup}>
      <label class="flex items-center gap-2 text-sm"><${RadioGroupItem} name="r" defaultChecked /> Default<//>
      <label class="flex items-center gap-2 text-sm"><${RadioGroupItem} name="r" /> Comfortable<//>
      <label class="flex items-center gap-2 text-sm"><${RadioGroupItem} name="r" /> Compact<//>
    <//>
  `,
  Resizable: () => html`
    <${ResizablePanelGroup} direction="horizontal" className="max-w-md h-32 rounded-md border">
      <${ResizablePanel} className="bg-muted/50 flex items-center justify-center text-sm">One<//>
      <${ResizableHandle} withHandle direction="horizontal" />
      <${ResizablePanel} className="flex items-center justify-center text-sm">Two<//>
    <//>
  `,
  ScrollArea: () => html`
    <${ScrollArea} className="h-32 w-64 rounded-md border p-3">
      <p class="text-sm leading-relaxed">
        ${"Lorem ipsum dolor sit amet, consectetur adipiscing elit. ".repeat(20)}
      </p>
    <//>
  `,
  Select: () => html`
    <${Select} className="max-w-sm" aria-label="Framework">
      <${SelectGroup} label="Frameworks">
        <${SelectItem} value="next">Next.js<//>
        <${SelectItem} value="remix">Remix<//>
        <${SelectItem} value="astro">Astro<//>
      <//>
    <//>
  `,
  Separator: () => html`
    <div class="space-y-2 max-w-sm">
      <p class="text-sm">Above</p>
      <${Separator} />
      <p class="text-sm">Below</p>
    </div>
  `,
  Sheet: () => html`
    <${Button} variant="outline" onClick=${openSheet("demo-sheet")}>Open Sheet<//>
    <${Sheet} id="demo-sheet" side="right">
      <${SheetContent}>
        <${SheetHeader}>
          <${SheetTitle}>Edit profile<//>
          <${SheetDescription}>Side panel via native &lt;dialog&gt;.<//>
        <//>
        <${SheetFooter}>
          <${Button} onClick=${closeSheet("demo-sheet")}>Close<//>
        <//>
      <//>
    <//>
  `,
  Sidebar: () => html`
    <${SidebarProvider} className="h-64 rounded-md border overflow-hidden">
      <${Sidebar}>
        <${SidebarHeader}>
          <p class="text-sm font-medium px-2">My App</p>
        <//>
        <${SidebarContent}>
          <${SidebarGroup}>
            <${SidebarGroupLabel}>Workspace<//>
            <${SidebarGroupContent}>
              <${SidebarMenu}>
                <${SidebarMenuItem}>
                  <${SidebarMenuButton} isActive=${true}>
                    <${Icon} icon="lucide:home" /><span>Dashboard</span>
                  <//>
                <//>
                <${SidebarMenuItem}>
                  <${SidebarMenuButton}>
                    <${Icon} icon="lucide:inbox" /><span>Inbox</span>
                  <//>
                <//>
                <${SidebarMenuItem}>
                  <${SidebarMenuButton}>
                    <${Icon} icon="lucide:settings" /><span>Settings</span>
                  <//>
                <//>
              <//>
            <//>
          <//>
        <//>
      <//>
      <div class="flex-1 p-4 text-sm text-muted-foreground">
        Page content. The live AppShell in this prototype wraps every scene with a full
        Sidebar + topbar — see <code>components/app-shell.js</code>.
      </div>
    <//>
  `,
  Skeleton: () => html`
    <div class="flex items-center gap-3 max-w-sm">
      <${Skeleton} className="size-12 rounded-full" />
      <div class="flex-1 space-y-2">
        <${Skeleton} className="h-4 w-3/4" />
        <${Skeleton} className="h-4 w-1/2" />
      </div>
    </div>
  `,
  Slider: () => html`<${Slider} defaultValue=${50} aria-label="Value" className="max-w-sm" />`,
  Sonner: () => html`
    <div class="relative flex h-40 max-w-md items-center justify-center overflow-hidden rounded-md border bg-muted/30">
      <${Button} onClick=${() => toast.success("Event created", { description: "Your event is scheduled." })}>Show toast<//>
      <${Toaster} position="top-right" className="!absolute" />
    </div>
  `,
  Spinner: () => html`
    <div class="flex items-center gap-3">
      <${Spinner} />
      <${Spinner} size=${24} />
      <${Spinner} size=${32} className="text-primary" />
    </div>
  `,
  Switch: () => html`
    <div class="space-y-3">
      <div class="flex items-center justify-between max-w-sm gap-3">
        <span class="text-sm">Airplane mode</span>
        <${Switch} aria-label="Airplane mode" />
      </div>
      <div class="flex items-center justify-between max-w-sm gap-3">
        <span class="text-sm">Notifications</span>
        <${Switch} defaultChecked aria-label="Notifications" />
      </div>
    </div>
  `,
  Table: () => html`
    <${Table} className="max-w-lg">
      <${TableHeader}>
        <${TableRow}>
          <${TableHead}>Invoice<//>
          <${TableHead}>Status<//>
          <${TableHead} className="text-right">Amount<//>
        <//>
      <//>
      <${TableBody}>
        ${[
          { id: "INV001", status: "Paid", amount: "$250.00" },
          { id: "INV002", status: "Pending", amount: "$150.00" },
          { id: "INV003", status: "Unpaid", amount: "$350.00" },
        ].map(
          (row) => html`
            <${TableRow} key=${row.id}>
              <${TableCell} className="font-medium">${row.id}<//>
              <${TableCell}>${row.status}<//>
              <${TableCell} className="text-right">${row.amount}<//>
            <//>
          `,
        )}
      <//>
      <${TableFooter}>
        <${TableRow}>
          <${TableCell} colspan="2">Total<//>
          <${TableCell} className="text-right">$750.00<//>
        <//>
      <//>
    <//>
  `,
  Tabs: () => html`
    <${Tabs} defaultValue="account">
      <${TabsList}>
        <${TabsTrigger} value="account">Account<//>
        <${TabsTrigger} value="password">Password<//>
        <${TabsTrigger} value="notifications">Notifications<//>
      <//>
      <${TabsContent} value="account" className="text-sm">Manage your account settings.<//>
      <${TabsContent} value="password" className="text-sm">Update your password securely.<//>
      <${TabsContent} value="notifications" className="text-sm">Choose which notifications to receive.<//>
    <//>
  `,
  Textarea: () => html`<${Textarea} placeholder="Type a message..." aria-label="Message" className="max-w-sm" />`,
  Toast: () => html`<${Toast} dismissible=${false} variant="success" title="Saved" description="Your changes have been saved." />`,
  Toggle: () => html`
    <div class="flex gap-2">
      <${Toggle} defaultPressed=${true} aria-label="Bold"><${Icon} icon="lucide:bold" /><//>
      <${Toggle} aria-label="Italic"><${Icon} icon="lucide:italic" /><//>
      <${Toggle} aria-label="Underline"><${Icon} icon="lucide:underline" /><//>
    </div>
  `,
  ToggleGroup: () => html`
    <${ToggleGroup} type="single" defaultValue="left">
      <${ToggleGroupItem} value="left" variant="outline" aria-label="Align left"><${Icon} icon="lucide:align-left" /><//>
      <${ToggleGroupItem} value="center" variant="outline" aria-label="Align center"><${Icon} icon="lucide:align-center" /><//>
      <${ToggleGroupItem} value="right" variant="outline" aria-label="Align right"><${Icon} icon="lucide:align-right" /><//>
    <//>
  `,
  Tooltip: () => html`
    <${Tooltip} content="Add to library">
      <${Button} variant="outline" size="icon" aria-label="Add to library"><${Icon} icon="lucide:plus" /><//>
    <//>
  `,
  ActionBar: () => {
    const [activity, setActivity] = useState("No action selected.");
    return html`<div class="grid gap-2"><${ActionBar}><${Button} size="sm" onClick=${() => setActivity("A new item was added.")}><${Icon} icon="lucide:plus" size=${14} />Add<//><${Button} variant="outline" size="sm" onClick=${() => setActivity("Export prepared.")}>Export<//><${Button} variant="ghost" size="sm" onClick=${() => setActivity("More actions opened.")}>More<//><//><p aria-live="polite" class="text-sm text-muted-foreground">${activity}<//><//>`;
  },
  AngleSlider: () => html`<${AngleSlider} value=${135} />`,
  AvatarGroup: () => html`<${AvatarGroup} items=${[{ initials: "CN" }, { initials: "AB" }, { initials: "JK" }, { initials: "MR" }, { initials: "LS" }]} />`,
  BadgeOverflow: () => html`<${BadgeOverflow} items=${["Design", "Frontend", "Docs", "QA", "Release"]} />`,
  Banner: () => {
    const [details, setDetails] = useState(false);
    const action = html`<${Button} size="sm" variant="outline" onClick=${() => setDetails(!details)}>${details ? "Hide details" : "View details"}<//>`;
    return html`<div class="grid max-w-2xl gap-2"><${Banner} title="Scheduled maintenance" action=${action}>The service will be briefly unavailable tonight.<//>${details ? html`<p class="rounded-md border bg-muted/40 p-3 text-sm">Maintenance window: 23:00–23:20 UTC. Existing sessions will remain connected.<//>` : null}<//>`;
  },
  CheckboxGroup: () => html`<${CheckboxGroup} aria-label="Notification preferences" items=${["Email alerts", "Push notifications", "Weekly digest"]} value=${["Email alerts"]} />`,
  CircularProgress: () => html`<${CircularProgress} value=${72} size=${112} />`,
  ColorPicker: () => html`<${ColorPicker} value="#3b82f6" />`,
  ColorSwatch: () => {
    const colors = [{ color: "#3b82f6", label: "Blue" }, { color: "#14b8a6", label: "Teal" }, { color: "#f97316", label: "Orange" }];
    const [selected, setSelected] = useState(colors[0].color);
    return html`<div class="flex gap-2">${colors.map((item) => html`<${ColorSwatch} key=${item.color} ...${item} selected=${selected === item.color} onClick=${() => setSelected(item.color)} />`)}<//>`;
  },
  CompareSlider: () => html`<${CompareSlider} before="Before" after="After" position=${62} />`,
  Cropper: () => html`<${Cropper} />`,
  Editable: () => html`<${Editable} value="Click to edit project name" />`,
  FileUpload: () => {
    const [files, setFiles] = useState([]);
    return html`<div class="grid gap-2"><${FileUpload} accept="image/*,.pdf,.txt" multiple onFiles=${setFiles} />${files.length ? html`<p class="text-sm text-muted-foreground">Selected: ${files.map((file) => file.name).join(", ")}<//>` : null}<//>`;
  },
  FPS: () => html`<${FPS} value=${60} />`,
  Gauge: () => html`<${Gauge} value=${78} label="Completion" />`,
  Kanban: () => html`<div class="overflow-x-auto"><${Kanban} columns=${[{ title: "Todo", items: ["Write brief", "Review copy"] }, { title: "In progress", items: ["Build preview"] }, { title: "Done", items: ["Publish tokens"] }]} /><//>`,
  KeyValue: () => html`<${KeyValue} items=${[["Status", "Active"], ["Owner", "Design team"], ["Updated", "Just now"]]} />`,
  Listbox: () => html`<${Listbox} items=${["React", "Preact", "Vue", "Svelte"]} value="Preact" />`,
  Marquee: () => html`<${Marquee}>Buildless UI <span>✦</span> Copy and paste <span>✦</span> No bundler<//>`,
  Masonry: () => html`<${Masonry} items=${["Short card", "A card with a little more content to demonstrate the masonry flow.", "Another tile", "A taller card with supporting information and a footer.", "Compact"]} />`,
  MediaPlayer: () => html`<${MediaPlayer} aria-label="Media player preview" />`,
  Mention: () => html`<${Mention} value="Thanks " aria-label="Message with mention" />`,
  PhoneInput: () => html`<${PhoneInput} aria-label="Phone number" />`,
  QRCode: () => html`<${QRCode} value="https://example.com" />`,
  Rating: () => html`<${Rating} value=${4} />`,
  RelativeTimeCard: () => html`<${RelativeTimeCard} date=${new Date(Date.now() - 7 * 60000)} />`,
  ScrollSpy: () => html`<${ScrollSpy} items=${[{ id: "preview", label: "Preview" }, { id: "installation", label: "Installation" }, { id: "usage", label: "Usage" }]} />`,
  Scroller: () => html`<${Scroller}><div class="grid gap-2">${Array.from({ length: 8 }, (_, index) => html`<p key=${index} class="rounded bg-muted px-3 py-2 text-sm">Scrollable row ${index + 1}</p>`)}</div><//>`,
  SegmentedInput: () => html`<${SegmentedInput} value="1234" length=${6} />`,
  SelectionToolbar: () => {
    const [selectedCount, setSelectedCount] = useState(3);
    const [result, setResult] = useState("3 conversations selected.");
    const complete = (action) => { setSelectedCount(0); setResult(`${action} 3 conversations.`); };
    return html`<div class="grid max-w-xl gap-2"><${SelectionToolbar} selectedCount=${selectedCount}><${Button} variant="ghost" size="sm" onClick=${() => complete("Archived")}>Archive<//><${Button} variant="ghost" size="sm" onClick=${() => complete("Deleted")}>Delete<//><//><p aria-live="polite" class="text-sm text-muted-foreground">${result}<//><//>`;
  },
  Sortable: () => html`<${Sortable} items=${["First item", "Second item", "Third item"]} />`,
  SpeedDial: () => html`<${SpeedDial} actions=${[{ label: "New document" }, { label: "Invite member" }, { label: "Create task" }]} />`,
  Stack: () => html`<${Stack}><div class="rounded border p-3 text-sm">First layer</div><div class="rounded border p-3 text-sm">Second layer</div><div class="rounded border p-3 text-sm">Third layer</div><//>`,
  Stat: () => html`<${Stat} label="Monthly active users" value="12,480" trend="+12.5% this month" />`,
  Status: () => html`<div class="flex gap-2"><${Status} status="online" label="Operational" /><${Status} status="busy" label="Degraded" /><//>`,
  Stepper: () => html`<${Stepper} steps=${["Account", "Profile", "Review"]} current=${1} />`,
  Swap: () => {
    const [showDetails, setShowDetails] = useState(false);
    return html`<div class="grid max-w-md gap-3"><${Swap} swapped=${showDetails} onSwappedChange=${setShowDetails} first="Show details" second="Hide details" className="w-fit" />${showDetails ? html`<div class="rounded-md border bg-muted/40 p-3 text-sm"><p class="font-medium">Buildless component delivery<//><p class="mt-1 text-muted-foreground">Import the module directly and render it with htm/preact.<//><//>` : html`<p class="text-sm text-muted-foreground">Details are hidden.<//>`}<//>`;
  },
  TagsInput: () => html`<${TagsInput} value=${["design", "frontend"]} />`,
  TimePicker: () => html`<${TimePicker} value="09:30" aria-label="Meeting time" />`,
  Timeline: () => html`<${Timeline} items=${[{ title: "Project created", description: "A new workspace was started." }, { title: "Design approved", description: "The team approved the latest iteration." }, { title: "Ready to ship" }]} />`,
  Tour: () => html`<${Tour} steps=${[{ title: "Welcome", description: "This is your workspace overview." }, { title: "Your next step", description: "Open a component to explore its API." }]} />`,
  Typography: () => html`
    <div class="max-w-xl space-y-4">
      <${TypographyH1}>The Joke Tax Chronicles<//>
      <${TypographyLead}>A typographic system for clear product content.<//>
      <${TypographyH2}>A heading for every section<//>
      <${TypographyP}>Use semantic elements with consistent HTM UI styles and an <${TypographyInlineCode}>htm/preact<//> API.<//>
      <${TypographyBlockquote}>Good typography makes the interface feel inevitable.<//>
      <${TypographyMuted}>Updated just now.<//>
    </div>
  `,
};

// Registry derived from the DEMOS map: PascalCase demo key -> kebab slug + spaced label.
// Consumed by index.js to build the "Components" sidebar group and the /components/:slug route.
function slugify(name) {
  return name.replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2").replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}
const SPECIAL_LABELS = { FPS: "FPS", QRCode: "QR Code" };
function labelize(name) {
  return SPECIAL_LABELS[name] || name.replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2").replace(/([a-z0-9])([A-Z])/g, "$1 $2");
}

const ALPHABETICAL_COMPONENT_LIST = Object.keys(DEMOS)
  .sort()
  .map((name) => ({ name, slug: slugify(name), label: labelize(name) }));

const CONSOLIDATED_COMPONENT_PARENTS = {
  AvatarGroup: "Avatar",
  BadgeOverflow: "Badge",
  ButtonGroup: "Button",
  CheckboxGroup: "Checkbox",
  InputGroup: "Input",
  ToggleGroup: "Toggle",
};

const CONSOLIDATED_COMPONENT_CHILDREN = {
  Avatar: [{ name: "AvatarGroup", section: "Avatar Group", description: "Stack several people and summarize additional members with an overflow count." }],
  Badge: [{ name: "BadgeOverflow", section: "Badge Overflow", description: "Limit a long badge collection and summarize the remaining items." }],
  Button: [{ name: "ButtonGroup", section: "Button Group", description: "Join related actions while keeping the selected action visible." }],
  Checkbox: [{ name: "CheckboxGroup", section: "Checkbox Group", description: "Collect several independent preferences and expose the current selection." }],
  Input: [{ name: "InputGroup", section: "Input Group", description: "Combine an input, contextual addons, and an action in one control surface." }],
  Toggle: [{ name: "ToggleGroup", section: "Toggle Group", description: "Coordinate related toggles as a single- or multiple-selection control." }],
};

const CONSOLIDATED_COMPONENT_NAME_SET = new Set(Object.keys(CONSOLIDATED_COMPONENT_PARENTS));

// Keep one catalog, but present it in the same logical groups used by mature
// component libraries. Extras from Dice UI live beside their closest peers.
const COMPONENT_GROUP_DEFINITIONS = [
  {
    id: "components-general",
    label: "General",
    names: ["ActionBar", "Avatar", "AvatarGroup", "Badge", "BadgeOverflow", "Button", "ButtonGroup", "ColorSwatch", "Icon", "Item", "Kbd", "Stack", "Stat", "Status", "Swap", "Typography"],
  },
  {
    id: "components-layout",
    label: "Layout",
    names: ["Accordion", "AspectRatio", "Card", "Collapsible", "CompareSlider", "Cropper", "Empty", "Masonry", "Resizable", "ScrollArea", "Separator", "Sidebar", "Skeleton"],
  },
  {
    id: "components-navigation",
    label: "Navigation",
    names: ["Breadcrumb", "Command", "ContextMenu", "Direction", "DropdownMenu", "Menubar", "NavigationMenu", "Pagination", "ScrollSpy", "SpeedDial", "Stepper", "Tabs", "Tour"],
  },
  {
    id: "components-data-entry",
    label: "Data Entry",
    names: ["AngleSlider", "Calendar", "Checkbox", "CheckboxGroup", "ColorPicker", "Combobox", "DatePicker", "Editable", "Field", "FileUpload", "Input", "InputGroup", "InputOTP", "Label", "Listbox", "MaskInput", "Mention", "NativeSelect", "PhoneInput", "RadioGroup", "Rating", "SegmentedInput", "Select", "Slider", "Switch", "TagsInput", "Textarea", "TimePicker", "Toggle", "ToggleGroup"],
  },
  {
    id: "components-data-display",
    label: "Data Display",
    names: ["Attachment", "Bubble", "Carousel", "Chart", "DataTable", "Gauge", "Kanban", "KeyValue", "Marquee", "MediaPlayer", "Message", "MessageScroller", "QRCode", "RelativeTimeCard", "Scroller", "Sortable", "Table", "Timeline"],
  },
  {
    id: "components-feedback",
    label: "Feedback",
    names: ["Alert", "Banner", "CircularProgress", "FPS", "Marker", "Progress", "Sonner", "Spinner", "Toast"],
  },
  {
    id: "components-overlay",
    label: "Overlay",
    names: ["AlertDialog", "Dialog", "Drawer", "HoverCard", "Popover", "SelectionToolbar", "Sheet", "Tooltip"],
  },
];

const COMPONENT_BY_NAME = Object.fromEntries(ALPHABETICAL_COMPONENT_LIST.map((component) => [component.name, component]));
const GROUPED_COMPONENT_NAMES = COMPONENT_GROUP_DEFINITIONS.flatMap((group) => group.names);
const GROUPED_COMPONENT_NAME_SET = new Set(GROUPED_COMPONENT_NAMES);
export const COMPONENT_LIST = [
  ...GROUPED_COMPONENT_NAMES.map((name) => COMPONENT_BY_NAME[name]).filter(Boolean),
  ...ALPHABETICAL_COMPONENT_LIST.filter((component) => !GROUPED_COMPONENT_NAME_SET.has(component.name)),
].filter((component) => !CONSOLIDATED_COMPONENT_NAME_SET.has(component.name));
export const COMPONENT_NAV_GROUPS = COMPONENT_GROUP_DEFINITIONS.map((group) => ({
  ...group,
  items: group.names.map((name) => COMPONENT_BY_NAME[name]).filter((component) => component && !CONSOLIDATED_COMPONENT_NAME_SET.has(component.name)).map((component) => ({ title: component.label, url: `/components/${component.slug}` })),
}));
export const COMPONENT_GROUP_IDS = COMPONENT_NAV_GROUPS.map((group) => group.id);

const BY_SLUG = Object.fromEntries(ALPHABETICAL_COMPONENT_LIST.map((component) => [component.slug, component]));

function getCanonicalComponentEntry(requestedEntry) {
  const parentName = CONSOLIDATED_COMPONENT_PARENTS[requestedEntry.name];
  return parentName ? COMPONENT_BY_NAME[parentName] : requestedEntry;
}

function consolidateComponentDoc(doc) {
  const children = CONSOLIDATED_COMPONENT_CHILDREN[doc.name] || [];
  if (!children.length) return { ...doc, modules: [doc.module], sourceModules: [doc.module], relatedComponents: [] };
  const relatedComponents = children.map((child) => {
    const entry = COMPONENT_BY_NAME[child.name];
    const childDoc = getComponentDoc(child.name, entry.slug);
    return { ...child, module: childDoc.module, exports: childDoc.exports, props: childDoc.props };
  });
  const firstTrailingSection = doc.sections.findIndex((section) => section === "RTL" || section === "API Reference");
  const insertionIndex = firstTrailingSection === -1 ? doc.sections.length : firstTrailingSection;
  const sections = [...doc.sections];
  sections.splice(insertionIndex, 0, ...relatedComponents.map((child) => child.section).filter((section) => !sections.includes(section)));
  const examples = [...doc.examples, ...relatedComponents.map((child) => [child.section, child.description])];
  const relatedProps = relatedComponents.flatMap((child) => child.props.map(([prop, type, description]) => [`${child.name}.${prop}`, type, description]));
  const relatedComposition = relatedComponents.flatMap((child) => child.exports.split(", ").map((exportName) => `├── ${exportName} (${child.module}.js)`));
  return {
    ...doc,
    sections,
    examples,
    props: [...doc.props, ...relatedProps],
    composition: [doc.composition, ...relatedComposition].join("\n"),
    modules: [doc.module, ...relatedComponents.map((child) => child.module)],
    sourceModules: [doc.module, ...relatedComponents.map((child) => child.module)],
    relatedComponents,
  };
}

// Derive the demo's source from the function itself — the displayed "code" is
// literally the htm/preact that produces the preview, so it never drifts.
function extractCode(fn) {
  const src = fn.toString();
  const arrow = src.match(/^\(\s*\)\s*=>\s*html`([\s\S]*)`\s*$/);
  const body = arrow ? arrow[1] : src; // hook-based demos: show the whole function
  const lines = body.replace(/^\n+/, "").replace(/\s+$/, "").split("\n");
  const indents = lines.filter((l) => l.trim()).map((l) => (l.match(/^[ \t]*/) || [""])[0].length);
  const min = indents.length ? Math.min(...indents) : 0;
  return lines.map((l) => l.slice(min)).join("\n");
}

function findClosingBrace(source, start) {
  let depth = 0;
  let quote = "";
  let escaped = false;
  for (let index = start; index < source.length; index += 1) {
    const character = source[index];
    if (quote) {
      if (escaped) escaped = false;
      else if (character === "\\") escaped = true;
      else if (character === quote) quote = "";
      continue;
    }
    if (character === '"' || character === "'" || character === "`") {
      quote = character;
      continue;
    }
    if (character === "{") depth += 1;
    if (character === "}") {
      depth -= 1;
      if (depth === 0) return index;
    }
  }
  return -1;
}

function jsxMarkupToHtm(source) {
  let converted = "";
  for (let index = 0; index < source.length; index += 1) {
    if (source[index] === "{" && source[index - 1] === "$") {
      const end = findClosingBrace(source, index);
      if (end !== -1) {
        converted += source.slice(index, end + 1);
        index = end;
        continue;
      }
    }
    if (source[index] !== "{") {
      converted += source[index];
      continue;
    }
    const end = findClosingBrace(source, index);
    if (end === -1) {
      converted += source[index];
      continue;
    }
    const expression = source.slice(index + 1, end);
    const value = expression.trim().startsWith("<") ? `html\`${jsxMarkupToHtm(expression)}\`` : expression;
    converted += `\${${value}}`;
    index = end;
  }
  return converted
    .replace(/<\/([A-Z][A-Za-z0-9]*)\s*>/g, "<//>")
    .replace(/<([A-Z][A-Za-z0-9]*)(?=[\s/>])/g, (_match, name) => `<\${${name}}`)
    .replace(/\bclassName=/g, "class=");
}

function separateHtmComponentTags(source) {
  let separated = "";
  for (let index = 0; index < source.length; index += 1) {
    const isComponentTag = source.startsWith("<${", index) && /[A-Z]/.test(source[index + 3] || "");
    const isHtmClosingTag = source.startsWith("<//>", index);
    if (!isComponentTag && !isHtmClosingTag) {
      separated += source[index];
      continue;
    }
    const end = isHtmClosingTag ? index + 3 : findHtmTagEnd(source, index);
    const tag = source.slice(index, end + 1);
    const currentLine = separated.slice(separated.lastIndexOf("\n") + 1);
    if (currentLine.trim()) separated = `${separated.trimEnd()}\n`;
    separated += tag;
    if (source[end + 1] !== "\n") separated += "\n";
    index = end;
  }
  return separated;
}

function formatHtmMarkup(source) {
  const converted = separateHtmComponentTags(jsxMarkupToHtm(source.trim()).replace(/>\s*</g, ">\n<"));
  const lines = converted.split("\n").map((line) => line.trim()).filter(Boolean);
  let depth = 0;
  return lines.map((line) => {
    const beginsWithClosingTag = line.startsWith("<//>") || /^<\/[a-z]/.test(line);
    const indented = `${"  ".repeat(Math.max(0, depth - (beginsWithClosingTag ? 1 : 0)))}${line}`;
    const componentOpenings = (line.match(/<\$\{[A-Z][A-Za-z0-9]*\}(?![^>]*\/\s*>)/g) || []).length;
    const nativeOpenings = (line.match(/<[a-z][A-Za-z0-9-]*(?:\s[^<>]*)?>/g) || []).filter((tag) => !tag.endsWith("/>")).length;
    const closings = (line.match(/<\/\/>|<\/[a-z][\w-]*>/g) || []).length;
    depth = Math.max(0, depth + componentOpenings + nativeOpenings - closings);
    return indented;
  }).join("\n");
}

function findHtmTemplateEnd(source, start) {
  let escaped = false;
  for (let index = start + 1; index < source.length; index += 1) {
    const character = source[index];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (character === "\\") {
      escaped = true;
      continue;
    }
    if (character === "$" && source[index + 1] === "{") {
      const end = findClosingBrace(source, index + 1);
      if (end !== -1) index = end;
      continue;
    }
    if (character === "`") return index;
  }
  return -1;
}

function formatHtmTemplatesInJavascript(source) {
  let formattedSource = "";
  let cursor = 0;
  while (cursor < source.length) {
    const templateStart = source.indexOf("html`", cursor);
    if (templateStart === -1) return formattedSource + source.slice(cursor);
    const backtick = templateStart + 4;
    const templateEnd = findHtmTemplateEnd(source, backtick);
    if (templateEnd === -1) return formattedSource + source.slice(cursor);
    const lineStart = source.lastIndexOf("\n", templateStart) + 1;
    const baseIndent = source.slice(lineStart, templateStart).match(/^\s*/)?.[0] || "";
    const markup = formatHtmMarkup(source.slice(backtick + 1, templateEnd));
    const indentedMarkup = markup.split("\n").map((line) => `${baseIndent}  ${line}`).join("\n");
    formattedSource += `${source.slice(cursor, backtick + 1)}\n${indentedMarkup}\n${baseIndent}\``;
    cursor = templateEnd + 1;
  }
  return formattedSource;
}

function demoFunctionName(name) {
  const normalized = name.replace(/[^A-Za-z0-9]+/g, " ").trim().split(/\s+/).map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join("");
  return `${normalized || "Component"}Demo`;
}

function formatHtmDemoCode(source, name) {
  const functionName = demoFunctionName(name);
  const trimmed = source.trim();
  if (/^function\s+[A-Za-z_$][\w$]*\s*\(\s*\)\s*\{/.test(trimmed)) {
    return formatHtmTemplatesInJavascript(trimmed.replace(/^function\s+[A-Za-z_$][\w$]*\s*\(\s*\)/, `function ${functionName}()`));
  }
  if (/^\(\s*\)\s*=>\s*\{/.test(trimmed)) {
    const lines = trimmed.replace(/^\(\s*\)\s*=>\s*\{/, `function ${functionName}() {`).split("\n");
    const body = lines.slice(1, -1);
    const bodyIndents = body.filter((line) => line.trim()).map((line) => (line.match(/^\s*/) || [""])[0].length);
    const bodyIndent = bodyIndents.length ? Math.min(...bodyIndents) : 0;
    return formatHtmTemplatesInJavascript([lines[0], ...body.map((line) => `  ${line.slice(bodyIndent)}`), "}"].join("\n"));
  }
  const markupStart = trimmed.search(/^</m);
  const prelude = markupStart > 0 ? trimmed.slice(0, markupStart).trim() : "";
  const markupSource = markupStart > 0 ? trimmed.slice(markupStart) : trimmed;
  const markup = formatHtmMarkup(markupSource).split("\n").map((line) => `    ${line}`).join("\n");
  const setup = prelude ? `${prelude.split("\n").map((line) => `  ${line}`).join("\n")}\n` : "";
  return `function ${functionName}() {\n${setup}  return html\`\n${markup}\n  \`;\n}`;
}

let componentExportModules;
function getComponentExportModules() {
  if (componentExportModules) return componentExportModules;
  componentExportModules = new Map();
  ALPHABETICAL_COMPONENT_LIST.forEach((component) => {
    const componentDoc = getComponentDoc(component.name, component.slug);
    componentDoc.exports.split(", ").forEach((exportName) => componentExportModules.set(exportName, componentDoc.module));
  });
  return componentExportModules;
}

function buildHtmUsageCode(doc, source) {
  const demoCode = formatHtmDemoCode(source, doc.name);
  const identifiers = [...new Set([...demoCode.matchAll(/<\$\{([A-Z][A-Za-z0-9]*)\}/g)].map((match) => match[1]))];
  const modules = new Map();
  const exportModules = getComponentExportModules();
  const componentNamesByLength = [...COMPONENT_LIST].sort((left, right) => right.name.length - left.name.length);
  doc.exports.split(", ").forEach((exportName) => {
    if (!modules.has(doc.module)) modules.set(doc.module, []);
    modules.get(doc.module).push(exportName);
  });
  (doc.relatedComponents || []).forEach((component) => {
    if (!modules.has(component.module)) modules.set(component.module, []);
    component.exports.split(", ").forEach((exportName) => {
      if (!modules.get(component.module).includes(exportName)) modules.get(component.module).push(exportName);
    });
  });
  identifiers.forEach((identifier) => {
    const owner = componentNamesByLength.find((component) => identifier.startsWith(component.name));
    const module = exportModules.get(identifier) || owner?.slug;
    if (!module) return;
    if (!modules.has(module)) modules.set(module, []);
    if (!modules.get(module).includes(identifier)) modules.get(module).push(identifier);
  });
  const moduleHelpers = {
    closeAlertDialog: "alert-dialog",
    closeDialog: "dialog",
    closeDrawer: "drawer",
    closeSheet: "sheet",
    openAlertDialog: "alert-dialog",
    openDialog: "dialog",
    openDrawer: "drawer",
    openSheet: "sheet",
    toast: "sonner",
    useContextMenu: "context-menu",
    useDirection: "direction",
  };
  Object.entries(moduleHelpers).forEach(([helper, module]) => {
    if (!new RegExp(`\\b${helper}\\b`).test(demoCode)) return;
    if (!modules.has(module)) modules.set(module, []);
    if (!modules.get(module).includes(helper)) modules.get(module).push(helper);
  });
  const imports = ['import { html } from "htm/preact";', ...[...modules].map(([module, exports]) => `import { ${exports.join(", ")} } from "htm-ui/${module}.js";`)];
  const preactHooks = ["useId", "useState"].filter((hook) => new RegExp(`\\b${hook}\\b`).test(demoCode));
  if (preactHooks.length) imports.splice(1, 0, `import { ${preactHooks.join(", ")} } from "preact/hooks";`);
  return `${imports.join("\n")}\n\n${demoCode}`;
}

function CodeBlock({ code, embedded = false }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      /* clipboard unavailable */
    }
  };
  return html`
    <div class=${`code-theme-github relative ${embedded ? "" : "rounded-lg border"}`}>
      <button
        type="button"
        title="Copy code"
        onClick=${copy}
        class="absolute right-2 top-2 inline-flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground"
      >
        <iconify-icon icon=${copied ? "lucide:check" : "lucide:copy"} width="14"></iconify-icon>
      </button>
      <${ScrollArea} className="w-full">
        <pre class="w-max min-w-full p-4 pr-10 text-sm font-mono leading-relaxed"><code dangerouslySetInnerHTML=${{ __html: highlightCode(code) }}></code></pre>
      <//>
    </div>
  `;
}

// Tagged-template-aware, dependency-free highlighting. JavaScript expressions
// and the htm markup inside html`...` are tokenized independently so component
// names, attributes, strings, and nested interpolations keep distinct colors.
const SYNTAX_KEYWORDS = new Set(["async", "await", "const", "else", "export", "false", "from", "function", "if", "import", "let", "new", "null", "return", "true", "undefined", "var"]);

function escapeHighlightedCode(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function syntaxToken(kind, value) {
  return `<span class="syntax-${kind}">${escapeHighlightedCode(value)}</span>`;
}

function readQuotedToken(source, start) {
  const quote = source[start];
  let escaped = false;
  for (let index = start + 1; index < source.length; index += 1) {
    const character = source[index];
    if (escaped) escaped = false;
    else if (character === "\\") escaped = true;
    else if (character === quote) return index;
  }
  return source.length - 1;
}

function findHtmTagEnd(source, start) {
  let quote = "";
  let escaped = false;
  for (let index = start + 1; index < source.length; index += 1) {
    const character = source[index];
    if (quote) {
      if (escaped) escaped = false;
      else if (character === "\\") escaped = true;
      else if (character === quote) quote = "";
      continue;
    }
    if (character === '"' || character === "'") {
      quote = character;
      continue;
    }
    if (character === "$" && source[index + 1] === "{") {
      const end = findClosingBrace(source, index + 1);
      if (end !== -1) index = end;
      continue;
    }
    if (character === ">") return index;
  }
  return source.length - 1;
}

function highlightHtmTag(tag) {
  let highlighted = "";
  let tagNameSeen = false;
  for (let index = 0; index < tag.length; index += 1) {
    const character = tag[index];
    if (/\s/.test(character)) {
      highlighted += character;
      continue;
    }
    if (character === "$" && tag[index + 1] === "{") {
      const end = findClosingBrace(tag, index + 1);
      if (end !== -1) {
        const expression = tag.slice(index + 2, end);
        const content = tagNameSeen ? highlightJavascript(expression) : syntaxToken("component", expression);
        highlighted += `${syntaxToken("interpolation", "${")}${content}${syntaxToken("interpolation", "}")}`;
        tagNameSeen = true;
        index = end;
        continue;
      }
    }
    if (character === '"' || character === "'") {
      const end = readQuotedToken(tag, index);
      highlighted += syntaxToken("string", tag.slice(index, end + 1));
      index = end;
      continue;
    }
    if (/[A-Za-z_]/.test(character)) {
      const match = tag.slice(index).match(/^[A-Za-z_][A-Za-z0-9_:-]*/)[0];
      highlighted += syntaxToken(tagNameSeen ? "attribute" : "tag", match);
      tagNameSeen = true;
      index += match.length - 1;
      continue;
    }
    highlighted += syntaxToken(character === "=" ? "operator" : "punctuation", character);
  }
  return highlighted;
}

function highlightHtmTemplate(source, start) {
  let highlighted = syntaxToken("template-punctuation", "`");
  for (let index = start + 1; index < source.length; index += 1) {
    if (source[index] === "`" && source[index - 1] !== "\\") {
      highlighted += syntaxToken("template-punctuation", "`");
      return { highlighted, end: index };
    }
    if (source[index] === "$" && source[index + 1] === "{") {
      const end = findClosingBrace(source, index + 1);
      if (end !== -1) {
        highlighted += syntaxToken("interpolation", "${");
        highlighted += highlightJavascript(source.slice(index + 2, end));
        highlighted += syntaxToken("interpolation", "}");
        index = end;
        continue;
      }
    }
    if (source[index] === "<") {
      const end = findHtmTagEnd(source, index);
      highlighted += highlightHtmTag(source.slice(index, end + 1));
      index = end;
      continue;
    }
    let end = index + 1;
    while (end < source.length && source[end] !== "`" && source[end] !== "<" && !(source[end] === "$" && source[end + 1] === "{")) end += 1;
    highlighted += escapeHighlightedCode(source.slice(index, end));
    index = end - 1;
  }
  return { highlighted, end: source.length - 1 };
}

function highlightJavascript(source) {
  let highlighted = "";
  let previousWord = "";
  for (let index = 0; index < source.length; index += 1) {
    const character = source[index];
    if (/\s/.test(character)) {
      highlighted += character;
      continue;
    }
    if (source.startsWith("//", index)) {
      const end = source.indexOf("\n", index);
      const tokenEnd = end === -1 ? source.length : end;
      highlighted += syntaxToken("comment", source.slice(index, tokenEnd));
      index = tokenEnd - 1;
      continue;
    }
    if (source.startsWith("/*", index)) {
      const end = source.indexOf("*/", index + 2);
      const tokenEnd = end === -1 ? source.length : end + 2;
      highlighted += syntaxToken("comment", source.slice(index, tokenEnd));
      index = tokenEnd - 1;
      continue;
    }
    if (character === '"' || character === "'") {
      const end = readQuotedToken(source, index);
      highlighted += syntaxToken("string", source.slice(index, end + 1));
      index = end;
      continue;
    }
    if (character === "`") {
      const end = readQuotedToken(source, index);
      highlighted += syntaxToken("string", source.slice(index, end + 1));
      index = end;
      continue;
    }
    if (/[A-Za-z_$]/.test(character)) {
      const word = source.slice(index).match(/^[A-Za-z_$][A-Za-z0-9_$]*/)[0];
      const afterWord = source.slice(index + word.length);
      const nextCharacter = afterWord.match(/^\s*(.)/)?.[1] || "";
      if (word === "html" && nextCharacter === "`") {
        const whitespace = afterWord.match(/^\s*/)[0];
        const templateStart = index + word.length + whitespace.length;
        const template = highlightHtmTemplate(source, templateStart);
        highlighted += syntaxToken("function", word) + whitespace + template.highlighted;
        index = template.end;
      } else {
        let kind = "identifier";
        if (SYNTAX_KEYWORDS.has(word)) kind = "keyword";
        else if (previousWord === "function" || nextCharacter === "(") kind = "function";
        else if (/^[A-Z]/.test(word)) kind = "component";
        highlighted += syntaxToken(kind, word);
        index += word.length - 1;
      }
      previousWord = word;
      continue;
    }
    if (/\d/.test(character)) {
      const number = source.slice(index).match(/^\d+(?:\.\d+)?/)[0];
      highlighted += syntaxToken("number", number);
      index += number.length - 1;
      continue;
    }
    const operator = source.slice(index).match(/^(?:=>|===|!==|==|!=|<=|>=|&&|\|\||\?\?|\+\+|--|[=+\-*\/%!?<>])/);
    if (operator) {
      highlighted += syntaxToken("operator", operator[0]);
      index += operator[0].length - 1;
      continue;
    }
    highlighted += syntaxToken("punctuation", character);
  }
  return highlighted;
}

function highlightCode(code) {
  return highlightJavascript(code);
}

function slugForSection(section) {
  return section.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function CopyPageActions({ markdown }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      /* Clipboard permissions are optional. */
    }
  };
  const prompt = encodeURIComponent(`Explain this HTM UI component and help me use it:\n\n${markdown}`);
  return html`
    <div class="flex shrink-0 items-center">
      <${Button} type="button" variant="outline" size="sm" onClick=${copy} className="rounded-r-none border-r-0 text-xs">
        <iconify-icon icon=${copied ? "lucide:check" : "lucide:copy"} width="14"></iconify-icon>
        ${copied ? "Copied" : "Copy Page"}
      <//>
      <${DropdownMenu}>
        <${DropdownMenuTrigger} variant="outline" size="sm" aria-label="More copy options" className="rounded-l-none px-2">
          <iconify-icon icon="lucide:chevron-down" width="14"></iconify-icon>
        <//>
        <${DropdownMenuContent} align="end" className="w-48 min-w-0">
          <${DropdownMenuItem} onClick=${copy}>Copy Markdown<//>
          <a href=${`https://chatgpt.com/?q=${prompt}`} target="_blank" rel="noreferrer" class="flex h-8 items-center rounded-sm px-2 hover:bg-accent">Open in ChatGPT</a>
          <a href=${`https://claude.ai/new?q=${prompt}`} target="_blank" rel="noreferrer" class="flex h-8 items-center rounded-sm px-2 hover:bg-accent">Open in Claude</a>
        <//>
      <//>
    </div>
  `;
}

function InstallationSection({ doc }) {
  const importmap = (doc.modules || [doc.module]).map((module) => `"htm-ui/${module}.js": "https://cdn.jsdelivr.net/gh/djalmajr/htm-ui@main/packages/ui/${module}.js"`).join(",\n    ");
  return html`
    <section id="installation" class="flex flex-col gap-4">
      <div class="flex items-center gap-2">
        <h2 class="scroll-m-20 text-2xl font-semibold tracking-tight">Installation</h2>
        <a href="#installation" class="text-sm text-muted-foreground">#</a>
      </div>
      <p class="text-sm text-muted-foreground">Map the per-file module in your importmap. The usage section below shows how to import and render it.</p>
      <${CodeBlock} code=${`<script type="importmap">\n{\n  "imports": {\n    ${importmap}\n  }\n}\n</script>`} />
    </section>
  `;
}

function UsageSection({ doc, code }) {
  const usage = buildHtmUsageCode(doc, code);
  return html`
    <section id="usage" class="flex flex-col gap-4">
      <div class="flex items-center gap-2">
        <h2 class="scroll-m-20 text-2xl font-semibold tracking-tight">Usage</h2>
        <a href="#usage" class="text-sm text-muted-foreground">#</a>
      </div>
      <${CodeBlock} code=${usage} />
    </section>
  `;
}

// Section demos intentionally live next to the generic component demos. The
// documentation used to mount the same demo for every section, which made a
// "Disabled", "Sizes", or "With action" page look identical to "Basic".
// Keep these examples small, but make each section demonstrate the API it is
// documenting rather than merely changing the heading above it.
const SECTION_EXAMPLE_CODE = {
  ActionBar: {
    Variants: `const [activity, setActivity] = useState("No changes yet.");

<div className="grid gap-2">
  <ActionBar>
    <Button size="sm" onClick={() => setActivity("Changes saved.")}>Save changes</Button>
    <Button variant="outline" size="sm" onClick={() => setActivity("Preview opened.")}>Preview</Button>
    <Button variant="ghost" size="sm" onClick={() => setActivity("Share link copied.")}>Share</Button>
    <Button variant="destructive" size="sm" onClick={() => setActivity("Draft deleted.")}>Delete</Button>
  </ActionBar>
  <p aria-live="polite" className="text-sm text-muted-foreground">{activity}</p>
</div>`,
  },
  Alert: {
    Destructive: `<Alert variant="destructive">\n  <AlertTitle>Unable to publish</AlertTitle>\n  <AlertDescription>Resolve the validation errors and try again.</AlertDescription>\n</Alert>`,
    Action: `<Alert>\n  <AlertTitle>Draft saved</AlertTitle>\n  <Button variant="outline" size="sm">Review draft</Button>\n</Alert>`,
  },
  Avatar: {
    Badge: `<div class="relative w-fit">\n  <Avatar><AvatarFallback>CN</AvatarFallback></Avatar>\n  <span class="absolute bottom-0 right-0 size-3 rounded-full border-2 border-background bg-primary" />\n</div>`,
    "Avatar Group": `<AvatarGroup
  max={3}
  items={[
    { initials: "CN", name: "Carla Nunes" },
    { initials: "AB", name: "Ana Braga" },
    { initials: "JK", name: "João Klein" },
    { initials: "MR", name: "Marina Reis" },
    { initials: "LS", name: "Lucas Silva" },
  ]}
/>`,
    Sizes: `<Avatar className="size-7"><AvatarFallback>SM</AvatarFallback></Avatar>\n<Avatar className="size-10"><AvatarFallback>MD</AvatarFallback></Avatar>\n<Avatar className="size-14"><AvatarFallback>LG</AvatarFallback></Avatar>`,
    Dropdown: `<DropdownMenu>\n  <DropdownMenuTrigger variant="ghost" size="icon"><Avatar><AvatarFallback>CN</AvatarFallback></Avatar></DropdownMenuTrigger>\n  <DropdownMenuContent><DropdownMenuItem>Profile</DropdownMenuItem><DropdownMenuItem>Sign out</DropdownMenuItem></DropdownMenuContent>\n</DropdownMenu>`,
  },
  Badge: {
    "Badge Overflow": `<BadgeOverflow max={3} items={["Design", "Frontend", "Docs", "QA", "Release"]} />`,
    "With Icon": `<Badge><Icon icon="lucide:check" size={14} />Published</Badge>`,
    "With Spinner": `<Badge variant="secondary"><Spinner size={12} />Syncing</Badge>`,
    Link: `<a href="#release"><Badge variant="outline">Release notes</Badge></a>`,
  },
  Button: {
    "Button Group": `const [period, setPeriod] = useState("Month");

<div className="grid gap-2">
  <ButtonGroup>
    {["Year", "Month", "Day"].map((option) => (
      <Button
        key={option}
        variant={period === option ? "default" : "outline"}
        aria-pressed={period === option}
        onClick={() => setPeriod(option)}
      >
        {option}
      </Button>
    ))}
  </ButtonGroup>
  <p aria-live="polite" className="text-sm text-muted-foreground">Showing results by {period.toLowerCase()}.</p>
</div>`,
    Sizes: `<Button size="sm">Small</Button>\n<Button>Default</Button>\n<Button size="lg">Large</Button>`,
    "With Icon": `<Button><Icon icon="lucide:plus" />Create project</Button>`,
    Loading: `<Button disabled><Spinner size={14} />Saving</Button>`,
    "As a Link": `<Button variant="link">View documentation</Button>`,
  },
  Card: {
    "With Action": `<Card>\n  <CardHeader><CardTitle>Team members</CardTitle><Button size="sm">Invite</Button></CardHeader>\n  <CardContent>4 members have access.</CardContent>\n</Card>`,
    Footer: `<Card>\n  <CardContent>Invoice #1042 is ready.</CardContent>\n  <CardFooter><Button>View invoice</Button></CardFooter>\n</Card>`,
  },
  Checkbox: {
    "Checkbox Group": `const [preferences, setPreferences] = useState(["Security alerts"]);

<div className="grid gap-2">
  <CheckboxGroup
    aria-label="Notification preferences"
    items={["Product updates", "Security alerts", "Weekly digest"]}
    value={preferences}
    onChange={setPreferences}
  />
  <p aria-live="polite" className="text-sm text-muted-foreground">{preferences.length} preferences selected.</p>
</div>`,
  },
  Breadcrumb: {
    "Link component": `<Breadcrumb>\n  <BreadcrumbList>\n    <BreadcrumbItem><BreadcrumbLink href="/">Home <Icon icon="lucide:external-link" size={12} /></BreadcrumbLink></BreadcrumbItem>\n    <BreadcrumbSeparator />\n    <BreadcrumbItem><BreadcrumbPage>Profile</BreadcrumbPage></BreadcrumbItem>\n  </BreadcrumbList>\n</Breadcrumb>`,
  },
  DatePicker: {
    "Calendar popover": `<div class="max-w-sm rounded-lg border p-4">\n  <p class="mb-3 text-sm font-medium">Schedule publication</p>\n  <DatePicker value={new Date()} placeholder="Choose publication date" />\n</div>`,
  },
  Field: {
    Horizontal: `<Field orientation="horizontal" className="max-w-md">
  <FieldLabel for="workspace-name" className="w-28">Workspace</FieldLabel>
  <Input id="workspace-name" value="Design system" />
</Field>`,
    Validation: `<Field className="max-w-md">
  <FieldLabel for="project-slug">Project slug</FieldLabel>
  <Input id="project-slug" value="Invalid Slug" aria-invalid="true" />
  <FieldError>Use lowercase letters, numbers, and hyphens only.</FieldError>
</Field>`,
    Disabled: `<FieldSet disabled className="max-w-md">
  <Field>
    <FieldLabel for="locked-email">Email</FieldLabel>
    <Input id="locked-email" value="owner@example.com" />
    <FieldDescription>Managed by your organization.</FieldDescription>
  </Field>
</FieldSet>`,
  },
  Input: {
    "Input Group": `const [query, setQuery] = useState("");
const [result, setResult] = useState("Enter a component name.");

<div className="grid max-w-md gap-2">
  <InputGroup>
    <InputGroupAddon><Icon icon="lucide:search" /></InputGroupAddon>
    <InputGroupInput value={query} onInput={(event) => setQuery(event.currentTarget.value)} placeholder="Search components..." />
    <InputGroupAddon align="inline-end"><Button size="sm" onClick={() => setResult(query ? "Searching for " + query + "." : "Enter a component name.")}>Search</Button></InputGroupAddon>
  </InputGroup>
  <p aria-live="polite" className="text-sm text-muted-foreground">{result}</p>
</div>`,
    Disabled: `<Input value="Read-only value" disabled />`,
    Invalid: `<Input aria-invalid="true" value="not-an-email" />`,
    "With label": `<Label for="email">Email</Label>\n<Input id="email" type="email" placeholder="you@example.com" />`,
  },
  Progress: {
    Values: `<Progress value={25} />\n<Progress value={60} />\n<Progress value={100} />`,
  },
  Slider: {
    Range: `<Slider defaultValue={[25, 75]} min={0} max={100} />`,
    Disabled: `<Slider defaultValue={40} disabled />`,
  },
  Spinner: {
    Sizes: `<Spinner size={14} />\n<Spinner size={20} />\n<Spinner size={32} />`,
    Button: `<Button disabled><Spinner size={14} />Saving</Button>`,
  },
  Switch: {
    "With label": `<Label for="notifications">Email notifications</Label>\n<Switch id="notifications" defaultChecked />`,
    Disabled: `<Switch checked disabled aria-label="Notifications disabled" />`,
  },
  Textarea: {
    Disabled: `<Textarea value="This content is locked." disabled />`,
    Invalid: `<Textarea aria-invalid="true" value="Please add more detail." />`,
  },
  Toggle: {
    "Toggle Group": `const [alignment, setAlignment] = useState("left");

<div className="grid gap-2">
  <ToggleGroup type="single" value={alignment} onValueChange={setAlignment}>
    <ToggleGroupItem value="left" aria-label="Align left"><Icon icon="lucide:align-left" /></ToggleGroupItem>
    <ToggleGroupItem value="center" aria-label="Align center"><Icon icon="lucide:align-center" /></ToggleGroupItem>
    <ToggleGroupItem value="right" aria-label="Align right"><Icon icon="lucide:align-right" /></ToggleGroupItem>
  </ToggleGroup>
  <p aria-live="polite" className="text-sm text-muted-foreground">Alignment: {alignment}.</p>
</div>`,
    Variants: `<Toggle variant="outline"><Icon icon="lucide:bold" /></Toggle>\n<Toggle variant="default" defaultPressed><Icon icon="lucide:italic" /></Toggle>`,
    "With icon": `<Toggle aria-label="Bold"><Icon icon="lucide:bold" /></Toggle>`,
  },
  ToggleGroup: {
    "Single selection": `<ToggleGroup type="single" defaultValue="center"><ToggleGroupItem value="left">Left</ToggleGroupItem><ToggleGroupItem value="center">Center</ToggleGroupItem><ToggleGroupItem value="right">Right</ToggleGroupItem></ToggleGroup>`,
    "With icons": `<ToggleGroup type="single" defaultValue="left"><ToggleGroupItem value="left"><Icon icon="lucide:align-left" /></ToggleGroupItem><ToggleGroupItem value="center"><Icon icon="lucide:align-center" /></ToggleGroupItem><ToggleGroupItem value="right"><Icon icon="lucide:align-right" /></ToggleGroupItem></ToggleGroup>`,
  },
  Resizable: {
    Horizontal: `<ResizablePanelGroup direction="horizontal"><ResizablePanel>One</ResizablePanel><ResizableHandle /><ResizablePanel>Two</ResizablePanel></ResizablePanelGroup>`,
    Vertical: `<ResizablePanelGroup direction="vertical" className="h-64"><ResizablePanel>Top</ResizablePanel><ResizableHandle /><ResizablePanel>Bottom</ResizablePanel></ResizablePanelGroup>`,
    "With handle": `<ResizablePanelGroup direction="horizontal" className="h-40">
  <ResizablePanel>Navigation</ResizablePanel>
  <ResizableHandle withHandle />
  <ResizablePanel>Content</ResizablePanel>
</ResizablePanelGroup>`,
  },
  Separator: {
    Horizontal: `<div class="space-y-3"><p>Account</p><Separator /><p class="text-sm text-muted-foreground">Profile and security settings.</p></div>`,
    Vertical: `<div class="flex h-8 items-center gap-3"><span>Blog</span><Separator orientation="vertical" /><span>Docs</span><Separator orientation="vertical" /><span>Source</span></div>`,
  },
  Message: {
    "Start alignment": `<Message align="start"><MessageAvatar>AI</MessageAvatar><MessageContent><MessageHeader>Assistant</MessageHeader><Bubble variant="muted">How can I help?</Bubble></MessageContent></Message>`,
    "End alignment": `<Message align="end"><MessageAvatar>You</MessageAvatar><MessageContent><MessageHeader>You</MessageHeader><Bubble>Show the component catalog.</Bubble></MessageContent></Message>`,
  },
  SpeedDial: {
    Basic: `<SpeedDial
  defaultOpen
  side="bottom"
  align="start"
  actions={[{ label: "New document" }, { label: "Invite member" }]}
/>`,
  },
};

const DICE_VARIANT_CODE = {
  AngleSlider: `<AngleSlider value={275} min={0} max={360} />`,
  AvatarGroup: `<AvatarGroup max={2} items={[{ initials: "AM" }, { initials: "BR" }, { initials: "CL" }, { initials: "DT" }]} />`,
  BadgeOverflow: `<BadgeOverflow max={2} items={["Design", "Frontend", "Docs", "QA", "Release"]} />`,
  Banner: `const [showRelease, setShowRelease] = useState(false);

<div className="grid gap-2">
  <Banner
    title="Deployment complete"
    variant="success"
    action={
      <Button size="sm" variant="outline" onClick={() => setShowRelease(!showRelease)}>
        {showRelease ? "Hide release" : "View release"}
      </Button>
    }
  >
    Version 2.4 is now available to your team.
  </Banner>
  {showRelease ? <p className="rounded-md border bg-muted/40 p-3 text-sm">Release 2.4 adds collision-aware overlays and functional examples.</p> : null}
</div>`,
  CheckboxGroup: `<CheckboxGroup items={["Product updates", "Security alerts", "Weekly digest"]} value={["Security alerts", "Weekly digest"]} />`,
  CircularProgress: `<CircularProgress value={36} size={72} label="36%" />
<CircularProgress value={88} size={72} label="88%" />`,
  ColorPicker: `<ColorPicker value="#f97316" swatches={["#f97316", "#ef4444", "#ec4899", "#8b5cf6"]} />`,
  ColorSwatch: `<ColorSwatch color="#0f172a" label="Slate" />
<ColorSwatch color="#22c55e" label="Green" selected />`,
  CompareSlider: `<CompareSlider before="New design" after="Current design" position={34} />`,
  Editable: `<Editable value="Quarterly planning" placeholder="Project name" />`,
  FileUpload: `<FileUpload accept=".pdf, .docx" multiple />`,
  FPS: `<FPS value={60} />
<FPS value={42} />`,
  Gauge: `<Gauge value={42} label="Coverage" />
<Gauge value={94} label="Quality" />`,
  Kanban: `<Kanban columns={[
  { title: "Backlog", items: ["Research", "Brief"] },
  { title: "Review", items: ["Design QA"] },
  { title: "Shipped", items: ["Release notes", "Changelog"] },
]} />`,
  KeyValue: `<KeyValue items={[["Environment", "Production"], ["Region", "us-east-1"], ["Updated", "2 minutes ago"]]} />`,
  Listbox: `<Listbox items={[{ value: "starter", label: "Starter plan" }, { value: "team", label: "Team plan" }]} value="team" />`,
  Marquee: `<Marquee>New templates <span>✦</span> 50+ components <span>✦</span> Browser-first UI</Marquee>`,
  Masonry: `<Masonry items={["Compact note", "A longer supporting note.", "Status update", "Another card with more content."]} />`,
  Mention: `<Mention value="Thanks @" suggestions={["@design", "@frontend", "@release"]} />`,
  PhoneInput: `<div class="grid max-w-lg gap-4 sm:grid-cols-2">\n  <label class="space-y-2 text-sm">Mobile<PhoneInput value="+55 (82) 99999-9999" /></label>\n  <label class="space-y-2 text-sm">Office<PhoneInput value="+55 (82) 3333-4444" /></label>\n</div>`,
  QRCode: `<QRCode value="https://example.com/get-started" size={13} />`,
  Rating: `<Rating value={2} />
<Rating value={5} readOnly />`,
  RelativeTimeCard: `<RelativeTimeCard label="Last deployment" date={new Date(Date.now() - 95 * 60000)} />`,
  ScrollSpy: `<ScrollSpy items={[{ id: "installation", label: "Installation" }, { id: "usage", label: "Usage" }, { id: "api", label: "API reference" }]} />`,
  Scroller: `<Scroller>
  <div class="grid gap-2">
    <div class="rounded bg-muted px-3 py-2">First item</div>
    <div class="rounded bg-muted px-3 py-2">Second item</div>
    <div class="rounded bg-muted px-3 py-2">Third item</div>
  </div>
</Scroller>`,
  SegmentedInput: `<SegmentedInput value="48271" length={5} />`,
  SelectionToolbar: `const [selectedCount, setSelectedCount] = useState(7);
const [result, setResult] = useState("7 items selected.");
const complete = (action) => {
  setSelectedCount(0);
  setResult(\`\${action} 7 items.\`);
};

<div className="grid gap-2">
  <SelectionToolbar selectedCount={selectedCount}>
    <Button variant="ghost" size="sm" onClick={() => complete("Assigned")}>Assign</Button>
    <Button variant="ghost" size="sm" onClick={() => complete("Archived")}>Archive</Button>
  </SelectionToolbar>
  <p aria-live="polite" className="text-sm text-muted-foreground">{result}</p>
</div>`,
  Sortable: `<Sortable items={["Research", "Prototype", "Validate", "Release"]} />`,
  SpeedDial: `<div className="flex flex-wrap items-end gap-12">
  <SpeedDial
    defaultOpen
    align="start"
    actions={[{ label: "Create issue" }, { label: "Invite teammate" }]}
  />
  <SpeedDial
    triggerLabel="Open sharing actions"
    triggerContent={
      <Icon icon="lucide:share-2" size={16} />
    }
    triggerClassName="bg-secondary text-secondary-foreground"
    actions={[{ label: "Copy link" }, { label: "Share update" }]}
  />
</div>`,
  Stack: `<Stack>
  <div class="rounded-lg border p-3">Summary</div>
  <div class="rounded-lg bg-muted p-3">Supporting context</div>
</Stack>`,
  Stat: `<Stat label="Conversion" value="8.4%" trend="+1.2%" />
<Stat label="Active users" value="2,841" trend="+8.1%" />`,
  Status: `<Status status="online" label="Operational" />
<Status status="busy" label="Maintenance" />
<Status status="error" label="Outage" />`,
  Stepper: `<Stepper steps={["Workspace", "Members", "Billing", "Launch"]} current={2} />`,
  Swap: `const [showSpecifications, setShowSpecifications] = useState(false);

<div className="grid max-w-md gap-3">
  <Swap
    swapped={showSpecifications}
    onSwappedChange={setShowSpecifications}
    first="Show specifications"
    second="Hide specifications"
    className="w-fit"
  />
  {showSpecifications ? (
    <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 rounded-md border bg-muted/40 p-3 text-sm">
      <dt className="text-muted-foreground">Runtime</dt>
      <dd>htm/preact</dd>
      <dt className="text-muted-foreground">Build step</dt>
      <dd>Not required</dd>
    </dl>
  ) : (
    <p className="text-sm text-muted-foreground">Specifications are hidden.</p>
  )}
</div>`,
  TagsInput: `<TagsInput value={["design", "docs", "release"]} placeholder="Add topic" />`,
  TimePicker: `<div class="grid max-w-lg gap-4 sm:grid-cols-2">\n  <label class="space-y-2 text-sm">Starts at<TimePicker value="09:30" /></label>\n  <label class="space-y-2 text-sm">Ends at<TimePicker value="16:45" /></label>\n</div>`,
  Timeline: `<Timeline items={[
  { title: "Brief approved", description: "The team agreed on the scope." },
  { title: "Preview shipped", description: "A new build is ready for review." },
  { title: "Release scheduled", description: "Friday at 16:45." },
]} />`,
  Tour: `<Tour steps={[{ title: "Navigation", description: "Start with the catalog." }, { title: "Preview", description: "Try the example." }]} />`,
};

function getSectionExampleCode(doc, section, fallback) {
  const explicit = SECTION_EXAMPLE_CODE[doc.name]?.[section];
  if (explicit) return explicit;
  if (section === "Basic") return fallback;
  if (section === "Variants" && ["Badge", "Button"].includes(doc.name)) return fallback;
  if (section === "Variants" && doc.sourceFamily === "Dice UI-inspired") {
    return DICE_VARIANT_CODE[doc.name] || `<div className="space-y-4">\n  <${doc.name} />\n  <div className="bg-muted/50 p-4"><${doc.name} /></div>\n</div>`;
  }
  const documented = getExampleCode(doc.name, section, fallback);
  if (!documented.startsWith(`// ${section}\n`)) return documented;
  return getContextualSectionCode(doc, section);
}

function normalizeExampleCode(code) {
  return formatHtmDemoCode(String(code), "Example").replace(/\s+/g, " ").trim();
}

function getRenderableSections(doc, code) {
  const structuralSections = new Set(["Composition", "API Reference", "RTL"]);
  const seenExamples = new Set([normalizeExampleCode(code)]);
  return doc.sections.filter((section) => {
    if (structuralSections.has(section)) return true;
    const example = normalizeExampleCode(getSectionExampleCode(doc, section, code));
    if (seenExamples.has(example)) return false;
    seenExamples.add(example);
    return true;
  });
}

function getContextualSectionCode(doc, section) {
  if (section === "Disabled") return `<fieldset disabled className="rounded-lg border border-dashed p-4 opacity-60">\n  <${doc.name} />\n</fieldset>`;
  if (/size/i.test(section)) return `<div className="flex flex-wrap items-center gap-6">\n  <div className="scale-75"><${doc.name} /></div>\n  <${doc.name} />\n  <div className="scale-110"><${doc.name} /></div>\n</div>`;
  if (/horizontal|vertical|orientation|alignment|sides/i.test(section)) return `<div className="grid gap-4 sm:grid-cols-2">\n  <div className="flex justify-start rounded-lg border p-4"><${doc.name} /></div>\n  <div className="flex justify-end rounded-lg bg-muted/50 p-4"><${doc.name} /></div>\n</div>`;
  if (/action|footer|form|dropdown|group/i.test(section)) return `<div className="max-w-xl rounded-lg border p-4">\n  <${doc.name} />\n  <div className="mt-4 flex justify-end gap-2"><Button variant="outline" size="sm">Cancel</Button><Button size="sm">Continue</Button></div>\n</div>`;
  if (/keyboard|shortcut|accessibility/i.test(section)) return `<div className="max-w-xl rounded-lg border p-4">\n  <${doc.name} />\n  <p className="mt-4 text-xs text-muted-foreground"><Kbd>Tab</Kbd> then <Kbd>Enter</Kbd></p>\n</div>`;
  const mode = contextualMode(section);
  return `<div className="${mode.codeClass}">\n  <div className="mb-3 text-xs font-medium text-muted-foreground">${section}</div>\n  <${doc.name} />\n</div>`;
}

function contextualMode(section) {
  const modes = [
    { className: "rounded-lg border border-dashed p-5", codeClass: "rounded-lg border border-dashed p-5", icon: "lucide:scan" },
    { className: "max-w-xl rounded-lg bg-muted/50 p-5", codeClass: "max-w-xl rounded-lg bg-muted/50 p-5", icon: "lucide:layers-3" },
    { className: "ml-auto max-w-lg rounded-lg border p-5", codeClass: "ml-auto max-w-lg rounded-lg border p-5", icon: "lucide:align-end-horizontal" },
    { className: "max-w-2xl rounded-xl border bg-card p-6 shadow-sm", codeClass: "max-w-2xl rounded-xl border bg-card p-6 shadow-sm", icon: "lucide:panel-top" },
    { className: "max-w-md rounded-lg border-l-4 border-l-primary bg-muted/30 p-5", codeClass: "max-w-md rounded-lg border-l-4 border-l-primary bg-muted/30 p-5", icon: "lucide:panel-left" },
  ];
  const hash = Array.from(section).reduce((total, character) => total + character.charCodeAt(0), 0);
  return modes[hash % modes.length];
}

function ContextualSectionPreview({ doc, section, Demo }) {
  if (section === "Disabled") return html`<fieldset disabled class="rounded-lg border border-dashed p-4 opacity-60"><${Demo} /></fieldset>`;
  if (/size/i.test(section)) return html`<div class="flex flex-wrap items-center gap-6"><div class="origin-center scale-75"><${Demo} /></div><${Demo} /><div class="origin-center scale-110"><${Demo} /></div></div>`;
  if (/horizontal|vertical|orientation|alignment|sides/i.test(section)) return html`<div class="grid gap-4 sm:grid-cols-2"><div class="flex justify-start rounded-lg border p-4"><${Demo} /></div><div class="flex justify-end rounded-lg bg-muted/50 p-4"><${Demo} /></div></div>`;
  if (/action|footer|form|dropdown|group/i.test(section)) return html`<div class="max-w-xl rounded-lg border p-4"><${Demo} /><div class="mt-4 flex justify-end gap-2"><${Button} variant="outline" size="sm">Cancel<//><${Button} size="sm">Continue<//></div></div>`;
  if (/keyboard|shortcut|accessibility/i.test(section)) return html`<div class="max-w-xl rounded-lg border p-4"><${Demo} /><p class="mt-4 flex items-center gap-1 text-xs text-muted-foreground"><${Kbd}>Tab<//> then <${Kbd}>Enter<//></p></div>`;
  const mode = contextualMode(section);
  return html`<div class=${mode.className}><div class="mb-3 flex items-center gap-2 text-xs font-medium text-muted-foreground"><${Icon} icon=${mode.icon} size=${14} />${section}<//><${Demo} /></div>`;
}

function SectionPreview({ doc, section, Demo }) {
  if (section === "Basic") {
    if (doc.name === "Spinner") return html`<${Spinner} size=${20} />`;
    if (doc.name === "SpeedDial") return html`<div class="min-h-44"><${SpeedDial} defaultOpen side="bottom" align="start" actions=${[{ label: "New document" }, { label: "Invite member" }]} /><//>`;
    return html`<${Demo} />`;
  }

  if (doc.name === "ActionBar") {
    if (section === "Variants") {
      return html`
        <${ActionBar} className="max-w-xl justify-between">
          <div class="flex flex-wrap items-center gap-2">
            <${Button} size="sm"><${Icon} icon="lucide:save" size=${14} />Save changes<//>
            <${Button} variant="outline" size="sm"><${Icon} icon="lucide:eye" size=${14} />Preview<//>
            <${Button} variant="ghost" size="sm"><${Icon} icon="lucide:share-2" size=${14} />Share<//>
          </div>
          <${Button} variant="destructive" size="sm"><${Icon} icon="lucide:trash-2" size=${14} />Delete<//>
        <//>
      `;
    }
    return html`<${Demo} />`;
  }

  if (doc.name === "Alert") {
    if (section === "Destructive") return html`<${Alert} variant="destructive" className="max-w-lg"><${Icon} icon="lucide:circle-alert" /><${AlertTitle}>Unable to publish<//><${AlertDescription}>Resolve the validation errors and try again.<//><//>`;
    if (section === "Action") return html`<${Alert} className="max-w-lg"><${Icon} icon="lucide:circle-check" /><div class="flex flex-1 flex-wrap items-center justify-between gap-3"><div><${AlertTitle}>Draft saved<//><${AlertDescription}>Your changes are ready to review.<//></div><${Button} variant="outline" size="sm">Review draft<//></div><//>`;
    if (section === "Custom Colors") return html`<div class="grid max-w-lg gap-3 sm:grid-cols-2"><${Alert} className="border-blue-500/30 bg-blue-500/10 text-blue-950 dark:text-blue-100"><${Icon} icon="lucide:info" /><${AlertTitle}>Information<//><${AlertDescription}>A new version is available.<//><//><${Alert} className="border-amber-500/30 bg-amber-500/10 text-amber-950 dark:text-amber-100"><${Icon} icon="lucide:triangle-alert" /><${AlertTitle}>Attention<//><${AlertDescription}>Review access before continuing.<//><//></div>`;
    return html`<${Demo} />`;
  }

  if (doc.name === "Badge") {
    if (section === "With Icon") return html`<div class="flex flex-wrap gap-2"><${Badge}><${Icon} icon="lucide:check" size=${14} />Published<//><${Badge} variant="secondary"><${Icon} icon="lucide:clock-3" size=${14} />Scheduled<//><//>`;
    if (section === "With Spinner") return html`<div class="flex gap-2"><${Badge} variant="secondary"><${Spinner} size=${12} />Syncing<//><${Badge} variant="outline"><${Spinner} size=${12} />Indexing<//><//>`;
    if (section === "Link") return html`<div class="flex gap-2"><a href="#release" class="inline-flex"><${Badge} variant="outline">Release notes<//></a><a href="#docs" class="inline-flex"><${Badge}>View docs<//></a><//>`;
    if (section === "Custom Colors") return html`<div class="flex flex-wrap gap-2"><${Badge} className="bg-emerald-600 text-white">Healthy<//><${Badge} className="bg-amber-500 text-amber-950">Review<//><${Badge} className="bg-blue-600 text-white">In progress<//><//>`;
    return html`<${Demo} />`;
  }

  if (doc.name === "Avatar") {
    if (section === "Badge") return html`<div class="relative w-fit"><${Avatar}><${AvatarFallback}>CN<//><//><span class="absolute bottom-0 right-0 size-3 rounded-full border-2 border-background bg-primary"></span></div>`;
    if (section === "Avatar Group") return html`<div class="flex -space-x-2"><${Avatar} className="border-2 border-background"><${AvatarFallback}>CN<//><//><${Avatar} className="border-2 border-background"><${AvatarFallback}>AB<//><//><${Avatar} className="border-2 border-background"><${AvatarFallback}>+3<//><//></div>`;
    if (section === "Sizes") return html`<div class="flex items-center gap-4"><${Avatar} className="size-7"><${AvatarFallback}>SM<//><//><${Avatar} className="size-10"><${AvatarFallback}>MD<//><//><${Avatar} className="size-14"><${AvatarFallback}>LG<//><//></div>`;
    if (section === "Dropdown") return html`<${DropdownMenu}><${DropdownMenuTrigger} variant="ghost" size="icon" aria-label="Open user menu"><${Avatar}><${AvatarFallback}>CN<//><//><//><${DropdownMenuContent} align="end"><${DropdownMenuLabel}>Carla Nunes<//><${DropdownMenuSeparator} /><${DropdownMenuItem}>Profile<//><${DropdownMenuItem}>Sign out<//><//><//>`;
    return html`<${Demo} />`;
  }

  if (doc.name === "Button") {
    if (section === "Sizes") return html`<div class="flex flex-wrap items-center gap-3"><${Button} size="sm">Small<//><${Button}>Default<//><${Button} size="lg">Large<//><${Button} size="icon" aria-label="Add"><${Icon} icon="lucide:plus" /><//><//>`;
    if (section === "With Icon") return html`<div class="flex flex-wrap gap-2"><${Button}><${Icon} icon="lucide:plus" />Create project<//><${Button} variant="outline"><${Icon} icon="lucide:download" />Export<//><//>`;
    if (section === "Loading") return html`<div class="flex gap-2"><${Button} disabled><${Spinner} size=${14} />Saving<//><${Button} variant="outline" disabled><${Spinner} size=${14} />Loading<//><//>`;
    if (section === "As a Link") return html`<div class="flex gap-4"><${Button} variant="link">Read the documentation<//><${Button} variant="link"><${Icon} icon="lucide:external-link" size=${14} />Open registry<//><//>`;
    return html`<${Demo} />`;
  }

  if (doc.name === "Card") {
    if (section === "With Action") return html`<${Card} className="max-w-md"><${CardHeader} className="flex-row items-start justify-between gap-4"><div><${CardTitle}>Team members<//><${CardDescription}>People with workspace access.<//></div><${Button} size="sm">Invite<//><//><${CardContent}><p class="text-sm text-muted-foreground">4 members can edit this project.</p><//><//>`;
    if (section === "Footer") return html`<${Card} className="max-w-md"><${CardHeader}><${CardTitle}>Invoice #1042<//><${CardDescription}>Due on June 24, 2026<//><//><${CardContent}><p class="text-2xl font-semibold">$248.00<//><//><div class="flex justify-end gap-2 border-t px-6 py-4"><${Button} variant="outline" size="sm">Download<//><${Button} size="sm">Pay invoice<//></div><//>`;
    return html`<${Demo} />`;
  }

  if (doc.name === "Checkbox") {
    if (section === "Disabled") return html`<div class="space-y-3"><label class="flex items-center gap-2 text-sm opacity-60"><${Checkbox} checked disabled /> Workspace notifications<//><label class="flex items-center gap-2 text-sm opacity-60"><${Checkbox} disabled /> Product updates<//></div>`;
    if (section === "With Label") return html`<label class="flex max-w-md items-start gap-3 rounded-md border p-3"><${Checkbox} defaultChecked className="mt-0.5" /><div><p class="text-sm font-medium">Accept the terms</p><p class="text-sm text-muted-foreground">You agree to receive account updates by email.</p></div></label>`;
    return html`<${Demo} />`;
  }

  if (doc.name === "Collapsible") {
    if (section === "With Icon") return html`<${Collapsible} open className="max-w-md rounded-lg border p-2"><${CollapsibleTrigger} className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-sm font-medium">Recent files<${Icon} icon="lucide:chevron-down" size=${16} /><//><${CollapsibleContent} className="space-y-1 px-2 pb-2 pt-3 text-sm text-muted-foreground"><p>component-spec.md<//><p>design-tokens.json<//><p>release-notes.md<//><//><//>`;
    return html`<${Demo} />`;
  }

  if (doc.name === "Input") {
    if (section === "Disabled") return html`<${Input} className="max-w-sm" value="Read-only value" disabled />`;
    if (section === "Invalid") return html`<div class="max-w-sm space-y-1"><${Input} aria-invalid="true" value="not-an-email" /><p class="text-xs text-destructive">Enter a valid email address.<//></div>`;
    if (section === "With label") return html`<div class="max-w-sm space-y-2"><${Label} for="example-email">Email address<//><${Input} id="example-email" type="email" placeholder="you@example.com" /><//>`;
    return html`<${Demo} />`;
  }

  if (doc.name === "Field") {
    if (section === "Horizontal") return html`<${Field} orientation="horizontal" className="max-w-md"><${FieldLabel} for="example-workspace-name" className="w-28">Workspace<//><${Input} id="example-workspace-name" value="Design system" /><//>`;
    if (section === "Validation") return html`<${Field} className="max-w-md"><${FieldLabel} for="example-project-slug">Project slug<//><${Input} id="example-project-slug" value="Invalid Slug" aria-invalid="true" /><${FieldError}>Use lowercase letters, numbers, and hyphens only.<//><//>`;
    if (section === "Disabled") return html`<${FieldSet} disabled className="max-w-md opacity-60"><${Field}><${FieldLabel} for="example-locked-email">Email<//><${Input} id="example-locked-email" value="owner@example.com" /><${FieldDescription}>Managed by your organization.<//><//><//>`;
    return html`<${Demo} />`;
  }

  if (doc.name === "InputGroup") {
    if (section === "With button") return html`<${InputGroup} className="max-w-md"><${InputGroupInput} placeholder="Search documentation..." /><${InputGroupAddon} align="inline-end"><${Button} size="sm">Search<//><//><//>`;
    if (section === "With keyboard hint") return html`<${InputGroup} className="max-w-md"><${InputGroupAddon}><${Icon} icon="lucide:search" /><//><${InputGroupInput} placeholder="Search components..." /><${InputGroupAddon} align="inline-end"><${Kbd}>⌘K<//><//><//>`;
    return html`<${Demo} />`;
  }

  if (doc.name === "Progress" && section === "Values") return html`<div class="w-full max-w-md space-y-4"><div><div class="mb-1 flex justify-between text-sm"><span>Upload<//><span>25%<//></div><${Progress} value=${25} /><//><div><div class="mb-1 flex justify-between text-sm"><span>Processing<//><span>60%<//></div><${Progress} value=${60} /><//><div><div class="mb-1 flex justify-between text-sm"><span>Complete<//><span>100%<//></div><${Progress} value=${100} /><//></div>`;

  if (doc.name === "Slider") {
    if (section === "Range") return html`<div class="w-full max-w-md space-y-2"><div class="flex justify-between text-sm"><span>Price range<//><span>$25 – $75<//></div><${Slider} defaultValue=${[25, 75]} min=${0} max=${100} /><//>`;
    if (section === "Disabled") return html`<${Slider} defaultValue=${40} disabled className="max-w-md" />`;
    return html`<${Demo} />`;
  }

  if (doc.name === "Resizable") {
    if (section === "Horizontal") return html`<${ResizablePanelGroup} direction="horizontal" className="h-40 max-w-2xl"><${ResizablePanel} className="grid place-items-center">One<//><${ResizableHandle} /><${ResizablePanel} className="grid place-items-center">Two<//><//>`;
    if (section === "Vertical") return html`<${ResizablePanelGroup} direction="vertical" className="h-64 max-w-2xl"><${ResizablePanel} className="grid place-items-center">Top<//><${ResizableHandle} /><${ResizablePanel} className="grid place-items-center">Bottom<//><//>`;
    if (section === "With handle") return html`<${ResizablePanelGroup} direction="horizontal" className="h-40 max-w-2xl rounded-md border"><${ResizablePanel} className="grid place-items-center bg-muted/30">Navigation<//><${ResizableHandle} withHandle /><${ResizablePanel} className="grid place-items-center">Content<//><//>`;
    return html`<${Demo} />`;
  }

  if (doc.name === "Separator") {
    if (section === "Horizontal") return html`<div class="max-w-md space-y-3"><p class="font-medium">Account<//><${Separator} /><p class="text-sm text-muted-foreground">Profile and security settings.<//></div>`;
    if (section === "Vertical") return html`<div class="flex h-8 items-center gap-3 text-sm"><span>Blog<//><${Separator} orientation="vertical" /><span>Docs<//><${Separator} orientation="vertical" /><span>Source<//></div>`;
    return html`<${Demo} />`;
  }

  if (doc.name === "Spinner") {
    if (section === "Basic") return html`<${Spinner} size=${20} />`;
    if (section === "Button") return html`<${Button} disabled><${Spinner} size=${14} />Saving changes<//>`;
    return html`<${Demo} />`;
  }

  if (doc.name === "Switch") {
    if (section === "With label") return html`<div class="flex max-w-md items-center justify-between rounded-md border p-3"><div><p class="text-sm font-medium">Email notifications</p><p class="text-xs text-muted-foreground">Receive a weekly activity summary.</p></div><${Switch} defaultChecked aria-label="Email notifications" /><//>`;
    if (section === "Disabled") return html`<div class="flex max-w-md items-center justify-between rounded-md border p-3 opacity-60"><span class="text-sm">Automatic updates<//><${Switch} checked disabled aria-label="Automatic updates disabled" /><//>`;
    return html`<${Demo} />`;
  }

  if (doc.name === "Textarea") {
    if (section === "Disabled") return html`<${Textarea} className="max-w-md" value="This content is locked." disabled />`;
    if (section === "Invalid") return html`<div class="max-w-md space-y-1"><${Textarea} aria-invalid="true" value="Please add more detail." /><p class="text-xs text-destructive">Your message needs at least 20 characters.<//></div>`;
    return html`<${Demo} />`;
  }

  if (doc.name === "Toggle") {
    if (section === "Variants") return html`<div class="flex gap-2"><${Toggle} variant="outline" aria-label="Bold"><${Icon} icon="lucide:bold" /><//><${Toggle} defaultPressed aria-label="Italic"><${Icon} icon="lucide:italic" /><//><${Toggle} variant="ghost" aria-label="Underline"><${Icon} icon="lucide:underline" /><//></div>`;
    if (section === "With icon") return html`<div class="flex gap-2"><${Toggle} defaultPressed aria-label="Align left"><${Icon} icon="lucide:align-left" /><//><${Toggle} aria-label="Align center"><${Icon} icon="lucide:align-center" /><//><${Toggle} aria-label="Align right"><${Icon} icon="lucide:align-right" /><//></div>`;
    return html`<${Demo} />`;
  }

  if (doc.name === "ToggleGroup") {
    if (section === "Single selection") return html`<${ToggleGroup} type="single" defaultValue="center"><${ToggleGroupItem} value="left">Left<//><${ToggleGroupItem} value="center">Center<//><${ToggleGroupItem} value="right">Right<//><//>`;
    if (section === "Multiple selection") return html`<${ToggleGroup} type="multiple" defaultValue=${["bold", "italic"]}><${ToggleGroupItem} value="bold" variant="outline" aria-label="Bold"><${Icon} icon="lucide:bold" /><//><${ToggleGroupItem} value="italic" variant="outline" aria-label="Italic"><${Icon} icon="lucide:italic" /><//><${ToggleGroupItem} value="underline" variant="outline" aria-label="Underline"><${Icon} icon="lucide:underline" /><//><//>`;
    if (section === "With icons") return html`<${ToggleGroup} type="single" defaultValue="left"><${ToggleGroupItem} value="left" aria-label="Align left"><${Icon} icon="lucide:align-left" /><//><${ToggleGroupItem} value="center" aria-label="Align center"><${Icon} icon="lucide:align-center" /><//><${ToggleGroupItem} value="right" aria-label="Align right"><${Icon} icon="lucide:align-right" /><//><//>`;
    return html`<${Demo} />`;
  }

  if (doc.name === "Message") {
    if (section === "Start alignment") return html`<${Message} align="start" className="max-w-md"><${MessageAvatar}>AI<//><${MessageContent}><${MessageHeader}>Assistant<//><${Bubble} variant="muted"><${BubbleContent}>How can I help?<//><//><//><//>`;
    if (section === "End alignment") return html`<${Message} align="end" className="ml-auto max-w-md"><${MessageAvatar}>You<//><${MessageContent}><${MessageHeader}>You<//><${Bubble}><${BubbleContent}>Show the component catalog.<//><//><//><//>`;
    return html`<${Demo} />`;
  }

  if (doc.name === "Tooltip" && section === "With icon") return html`<div class="flex gap-2"><${Tooltip} content="Add project"><${Button} variant="outline" size="icon" aria-label="Add"><${Icon} icon="lucide:plus" /><//><//><${Tooltip} content="Open settings"><${Button} variant="outline" size="icon" aria-label="Settings"><${Icon} icon="lucide:settings" /><//><//></div>`;

  if (section === "Variants" && doc.sourceFamily === "Dice UI-inspired") {
    if (doc.name === "AngleSlider") return html`<${AngleSlider} value=${275} min=${0} max=${360} />`;
    if (doc.name === "AvatarGroup") return html`<${AvatarGroup} max=${2} items=${[{ initials: "AM" }, { initials: "BR" }, { initials: "CL" }, { initials: "DT" }, { initials: "ER" }]} />`;
    if (doc.name === "BadgeOverflow") return html`<${BadgeOverflow} max=${2} items=${["Design", "Frontend", "Docs", "QA", "Release"]} />`;
    if (doc.name === "Banner") return html`<${Banner} title="Deployment complete" variant="success" action=${html`<${Button} size="sm" variant="outline">View release<//>`}>Version 2.4 is now available to your team.<//>`;
    if (doc.name === "CheckboxGroup") return html`<${CheckboxGroup} items=${["Product updates", "Security alerts", "Weekly digest"]} value=${["Security alerts", "Weekly digest"]} />`;
    if (doc.name === "CircularProgress") return html`<div class="flex items-center gap-6"><${CircularProgress} value=${36} size=${72} label="36%" /><${CircularProgress} value=${88} size=${72} label="88%" /><//>`;
    if (doc.name === "ColorPicker") return html`<${ColorPicker} value="#f97316" swatches=${["#f97316", "#ef4444", "#ec4899", "#8b5cf6"]} />`;
    if (doc.name === "ColorSwatch") return html`<div class="flex gap-3"><${ColorSwatch} color="#0f172a" label="Slate" /><${ColorSwatch} color="#22c55e" label="Green" selected /><${ColorSwatch} color="#eab308" label="Yellow" /><//>`;
    if (doc.name === "CompareSlider") return html`<${CompareSlider} before="New design" after="Current design" position=${34} />`;
    if (doc.name === "Editable") return html`<${Editable} value="Quarterly planning" placeholder="Project name" />`;
    if (doc.name === "FileUpload") return html`<${FileUpload} accept=".pdf, .docx" multiple />`;
    if (doc.name === "FPS") return html`<div class="flex gap-2"><${FPS} value=${60} /><${FPS} value=${42} /><//>`;
    if (doc.name === "Gauge") return html`<div class="flex gap-8"><${Gauge} value=${42} label="Coverage" /><${Gauge} value=${94} label="Quality" /><//>`;
    if (doc.name === "Kanban") return html`<div class="overflow-x-auto"><${Kanban} columns=${[{ title: "Backlog", items: ["Research", "Brief"] }, { title: "Review", items: ["Design QA"] }, { title: "Shipped", items: ["Release notes", "Changelog"] }]} /><//>`;
    if (doc.name === "KeyValue") return html`<${KeyValue} items=${[["Environment", "Production"], ["Region", "us-east-1"], ["Updated", "2 minutes ago"]]} />`;
    if (doc.name === "Listbox") return html`<${Listbox} items=${[{ value: "starter", label: "Starter plan" }, { value: "team", label: "Team plan" }, { value: "enterprise", label: "Enterprise plan" }]} value="team" />`;
    if (doc.name === "Marquee") return html`<${Marquee}>New templates <span>✦</span> 50+ components <span>✦</span> Browser-first UI<//>`;
    if (doc.name === "Masonry") return html`<${Masonry} items=${["Compact note", "A longer supporting note that makes the responsive masonry columns visibly different.", "Status update", "Another card with enough content to establish a second visual rhythm."]} />`;
    if (doc.name === "Mention") return html`<${Mention} value="Thanks @" suggestions=${["@design", "@frontend", "@release"]} />`;
    if (doc.name === "PhoneInput") return html`<div class="grid max-w-lg gap-4 sm:grid-cols-2"><label class="space-y-2 text-sm">Mobile<${PhoneInput} value="+55 (82) 99999-9999" /><//><label class="space-y-2 text-sm">Office<${PhoneInput} value="+55 (82) 3333-4444" /><//></div>`;
    if (doc.name === "QRCode") return html`<${QRCode} value="https://example.com/get-started" size=${13} />`;
    if (doc.name === "Rating") return html`<div class="flex items-center gap-4"><${Rating} value=${2} /><${Rating} value=${5} readOnly /><//>`;
    if (doc.name === "RelativeTimeCard") return html`<${RelativeTimeCard} label="Last deployment" date=${new Date(Date.now() - 95 * 60000)} />`;
    if (doc.name === "ScrollSpy") return html`<${ScrollSpy} items=${[{ id: "installation", label: "Installation" }, { id: "usage", label: "Usage" }, { id: "api", label: "API reference" }]} />`;
    if (doc.name === "Scroller") return html`<${Scroller}><div class="grid gap-2">${["New message", "Design review", "Build complete", "Published release", "Resolved comment", "Deployment ready"].map((label) => html`<div key=${label} class="rounded bg-muted px-3 py-2 text-sm">${label}<//>`)}</div><//>`;
    if (doc.name === "SegmentedInput") return html`<${SegmentedInput} value="48271" length=${5} />`;
    if (doc.name === "SelectionToolbar") return html`<${SelectionToolbar} selectedCount=${7}><${Button} variant="ghost" size="sm">Assign<//><${Button} variant="ghost" size="sm">Archive<//><${Button} variant="ghost" size="sm">Delete<//><//>`;
    if (doc.name === "Sortable") return html`<${Sortable} items=${["Research", "Prototype", "Validate", "Release"]} />`;
    if (doc.name === "SpeedDial") return html`<div class="flex min-h-48 flex-wrap items-end gap-12"><div class="grid gap-2"><span class="text-xs text-muted-foreground">Create<//><${SpeedDial} defaultOpen align="start" actions=${[{ label: "Create issue" }, { label: "Invite teammate" }]} /><//><div class="grid gap-2"><span class="text-xs text-muted-foreground">Share<//><${SpeedDial} triggerLabel="Open sharing actions" triggerContent=${html`<${Icon} icon="lucide:share-2" size=${16} />`} triggerClassName="bg-secondary text-secondary-foreground" actions=${[{ label: "Copy link" }, { label: "Share update" }]} /><//><//>`;
    if (doc.name === "Stack") return html`<${Stack}><div class="rounded-lg border border-dashed p-3 text-sm">Summary<//><div class="rounded-lg bg-muted p-3 text-sm">Supporting context<//><div class="rounded-lg border p-3 text-sm">Next step<//><//>`;
    if (doc.name === "Stat") return html`<div class="grid max-w-md gap-3 sm:grid-cols-2"><${Stat} label="Conversion" value="8.4%" trend="+1.2%" /><${Stat} label="Active users" value="2,841" trend="+8.1%" /><//>`;
    if (doc.name === "Status") return html`<div class="flex flex-wrap gap-2"><${Status} status="online" label="Operational" /><${Status} status="busy" label="Maintenance" /><${Status} status="error" label="Outage" /><//>`;
    if (doc.name === "Stepper") return html`<${Stepper} steps=${["Workspace", "Members", "Billing", "Launch"]} current=${2} />`;
    if (doc.name === "Swap") return html`<${Swap} first="Show specifications" second="Hide specifications" />`;
    if (doc.name === "TagsInput") return html`<${TagsInput} value=${["design", "docs", "release"]} placeholder="Add topic" />`;
    if (doc.name === "TimePicker") return html`<div class="grid max-w-lg gap-4 sm:grid-cols-2"><label class="space-y-2 text-sm">Starts at<${TimePicker} value="09:30" /><//><label class="space-y-2 text-sm">Ends at<${TimePicker} value="16:45" /><//></div>`;
    if (doc.name === "Timeline") return html`<${Timeline} items=${[{ title: "Brief approved", description: "The team agreed on the scope." }, { title: "Preview shipped", description: "A new build is ready for review." }, { title: "Release scheduled", description: "Friday at 16:45." }]} />`;
    if (doc.name === "Tour") return html`<${Tour} steps=${[{ title: "Navigation", description: "Start with the component catalog." }, { title: "Preview", description: "Try the interactive example." }, { title: "Copy code", description: "Take the snippet to your project." }]} />`;

    return html`<div class="space-y-4"><div class="rounded-md border border-dashed p-4"><p class="mb-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">Default<//><${Demo} /></div><div class="rounded-md bg-muted/50 p-4"><p class="mb-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">Compact context<//><div class="origin-top-left scale-90"><${Demo} /></div></div></div>`;
  }

  return html`<${ContextualSectionPreview} doc=${doc} section=${section} Demo=${Demo} />`;
}

function ActionBarExamplePreview() {
  const [activity, setActivity] = useState("No changes yet.");
  return html`<div class="grid gap-2"><${ActionBar}><${Button} size="sm" onClick=${() => setActivity("Changes saved.")}>Save changes<//><${Button} variant="outline" size="sm" onClick=${() => setActivity("Preview opened.")}>Preview<//><${Button} variant="ghost" size="sm" onClick=${() => setActivity("Share link copied.")}>Share<//><${Button} variant="destructive" size="sm" onClick=${() => setActivity("Draft deleted.")}>Delete<//><//><p aria-live="polite" class="text-sm text-muted-foreground">${activity}<//><//>`;
}

function ButtonGroupExamplePreview() {
  const [period, setPeriod] = useState("Month");
  return html`<div class="grid gap-2"><${ButtonGroup}>${["Year", "Month", "Day"].map((option) => html`<${Button} key=${option} variant=${period === option ? "default" : "outline"} aria-pressed=${period === option} onClick=${() => setPeriod(option)}>${option}<//>`)}<//><p aria-live="polite" class="text-sm text-muted-foreground">Showing results by ${period.toLowerCase()}.<//><//>`;
}

function CheckboxGroupExamplePreview() {
  const [preferences, setPreferences] = useState(["Security alerts"]);
  return html`<div class="grid gap-2"><${CheckboxGroup} aria-label="Notification preferences" items=${["Product updates", "Security alerts", "Weekly digest"]} value=${preferences} onChange=${setPreferences} /><p aria-live="polite" class="text-sm text-muted-foreground">${preferences.length} preferences selected.<//><//>`;
}

function InputGroupExamplePreview() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState("Enter a component name.");
  const search = () => setResult(query ? `Searching for ${query}.` : "Enter a component name.");
  return html`<div class="grid max-w-md gap-2"><${InputGroup}><${InputGroupAddon}><${Icon} icon="lucide:search" /><//><${InputGroupInput} value=${query} onInput=${(event) => setQuery(event.currentTarget.value)} placeholder="Search components..." /><${InputGroupAddon} align="inline-end"><${Button} size="sm" onClick=${search}>Search<//><//><//><p aria-live="polite" class="text-sm text-muted-foreground">${result}<//><//>`;
}

function ToggleGroupExamplePreview() {
  const [alignment, setAlignment] = useState("left");
  return html`<div class="grid gap-2"><${ToggleGroup} type="single" value=${alignment} onValueChange=${setAlignment}><${ToggleGroupItem} value="left" aria-label="Align left"><${Icon} icon="lucide:align-left" /><//><${ToggleGroupItem} value="center" aria-label="Align center"><${Icon} icon="lucide:align-center" /><//><${ToggleGroupItem} value="right" aria-label="Align right"><${Icon} icon="lucide:align-right" /><//><//><p aria-live="polite" class="text-sm text-muted-foreground">Alignment: ${alignment}.<//><//>`;
}

function BannerExamplePreview() {
  const [showRelease, setShowRelease] = useState(false);
  const action = html`<${Button} size="sm" variant="outline" onClick=${() => setShowRelease(!showRelease)}>${showRelease ? "Hide release" : "View release"}<//>`;
  return html`<div class="grid gap-2"><${Banner} title="Deployment complete" variant="success" action=${action}>Version 2.4 is now available to your team.<//>${showRelease ? html`<p class="rounded-md border bg-muted/40 p-3 text-sm">Release 2.4 adds collision-aware overlays and functional examples.<//>` : null}<//>`;
}

function SelectionToolbarExamplePreview() {
  const [selectedCount, setSelectedCount] = useState(7);
  const [result, setResult] = useState("7 items selected.");
  const complete = (action) => { setSelectedCount(0); setResult(`${action} 7 items.`); };
  return html`<div class="grid gap-2"><${SelectionToolbar} selectedCount=${selectedCount}><${Button} variant="ghost" size="sm" onClick=${() => complete("Assigned")}>Assign<//><${Button} variant="ghost" size="sm" onClick=${() => complete("Archived")}>Archive<//><//><p aria-live="polite" class="text-sm text-muted-foreground">${result}<//><//>`;
}

function SwapExamplePreview({ section }) {
  const specifications = section === "Variants";
  const [expanded, setExpanded] = useState(false);
  const first = specifications ? "Show specifications" : "Show details";
  const second = specifications ? "Hide specifications" : "Hide details";
  return html`
    <div class="grid max-w-md gap-3">
      <${Swap} swapped=${expanded} onSwappedChange=${setExpanded} first=${first} second=${second} className="w-fit" />
      ${expanded
        ? specifications
          ? html`<dl class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 rounded-md border bg-muted/40 p-3 text-sm"><dt class="text-muted-foreground">Runtime<//><dd>htm/preact<//><dt class="text-muted-foreground">Build step<//><dd>Not required<//><//>`
          : html`<div class="rounded-md border bg-muted/40 p-3 text-sm"><p class="font-medium">Buildless component delivery<//><p class="mt-1 text-muted-foreground">Import the module directly and render it with htm/preact.<//><//>`
        : html`<p class="text-sm text-muted-foreground">${specifications ? "Specifications" : "Details"} are hidden.<//>`}
    </div>
  `;
}

function ExamplePreview({ doc, section, Demo }) {
  if (doc.name === "Avatar" && section === "Avatar Group") return html`<${AvatarGroup} max=${3} items=${[{ initials: "CN", name: "Carla Nunes" }, { initials: "AB", name: "Ana Braga" }, { initials: "JK", name: "João Klein" }, { initials: "MR", name: "Marina Reis" }, { initials: "LS", name: "Lucas Silva" }]} />`;
  if (doc.name === "Badge" && section === "Badge Overflow") return html`<${BadgeOverflow} max=${3} items=${["Design", "Frontend", "Docs", "QA", "Release"]} />`;
  if (doc.name === "Button" && section === "Button Group") return html`<${ButtonGroupExamplePreview} />`;
  if (doc.name === "Checkbox" && section === "Checkbox Group") return html`<${CheckboxGroupExamplePreview} />`;
  if (doc.name === "Input" && section === "Input Group") return html`<${InputGroupExamplePreview} />`;
  if (doc.name === "Toggle" && section === "Toggle Group") return html`<${ToggleGroupExamplePreview} />`;
  if (doc.name === "ActionBar" && section === "Variants") return html`<${ActionBarExamplePreview} />`;
  if (doc.name === "Banner" && section === "Variants") return html`<${BannerExamplePreview} />`;
  if (doc.name === "SelectionToolbar" && section === "Variants") return html`<${SelectionToolbarExamplePreview} />`;
  if (doc.name === "Swap") return html`<${SwapExamplePreview} section=${section} />`;
  if (doc.name === "DatePicker") {
    const [date, setDate] = useState(section === "Controlled value" ? new Date(2024, 5, 15) : new Date());
    if (section === "Calendar popover") return html`<div class="max-w-sm rounded-lg border p-4"><p class="mb-3 text-sm font-medium">Schedule publication<//><${DatePicker} value=${date} onChange=${setDate} placeholder="Choose publication date" /><//>`;
    return html`<${DatePicker} value=${date} onChange=${setDate} placeholder="Pick a date" />`;
  }
  if (doc.name === "Combobox") {
    const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];
    const id = `demo-cb-${section.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    if (section === "Multiple") {
      return html`<${Combobox} id=${id} multiple defaultValue=${["Next.js"]} items=${frameworks} placeholder="Select frameworks" />`;
    }
    if (section === "Clear Button") {
      return html`<${Combobox} id=${id} showClear defaultValue="Remix" items=${frameworks} placeholder="Select a framework" />`;
    }
    if (section === "Groups") {
      return html`<${Combobox} id=${id} items=${[
        { label: "Frontend", items: ["Next.js", "Astro"] },
        { label: "Backend", items: ["Hono", "Express"] },
      ]} placeholder="Select a technology" />`;
    }
    if (section === "Custom Items") {
      return html`<${Combobox} id=${id} items=${[
        { value: "next", label: "Next.js" },
        { value: "solid", label: "Solid Start" },
        { value: "svelte", label: "SvelteKit" },
      ]} placeholder="Select a framework" />`;
    }
    if (section === "Invalid") {
      return html`<${Combobox} id=${id} invalid items=${frameworks} placeholder="Select a framework" />`;
    }
    if (section === "Disabled") {
      return html`<${Combobox} id=${id} disabled value="Next.js" items=${frameworks} placeholder="Select a framework" />`;
    }
    return html`<${Combobox} id=${id} items=${frameworks} placeholder="Select a framework" />`;
  }
  if (doc.name === "Chart") {
    const labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const barData = [40, 25, 55, 45, 65, 35, 75, 50, 60, 30, 70, 45];
    const lineData = [10, 30, 20, 50, 40, 70, 60, 90, 72, 84, 66, 95];
    if (section === "Bar chart") {
      return html`<${ChartContainer} className="min-h-[260px]"><${BarChartPlaceholder} data=${barData} labels=${labels} /><//>`;
    }
    if (section === "Line chart") {
      return html`<${ChartContainer} className="min-h-[260px]"><${LineChartPlaceholder} data=${lineData} labels=${labels} /><//>`;
    }
    return html`
      <div class="grid w-full gap-6 lg:grid-cols-2">
        <div class="flex flex-col gap-3"><div><p class="text-sm font-medium">Monthly visitors</p><p class="text-xs text-muted-foreground">Bar chart overview</p></div><${ChartContainer}><${BarChartPlaceholder} data=${barData} labels=${labels} /><//></div>
        <div class="flex flex-col gap-3"><div><p class="text-sm font-medium">Conversion trend</p><p class="text-xs text-muted-foreground">Line chart overview</p></div><${ChartContainer}><${LineChartPlaceholder} data=${lineData} labels=${labels} /><//></div>
      </div>
    `;
  }
  if (doc.name === "Breadcrumb") {
    if (section === "Custom separator") {
      return html`
        <${Breadcrumb}>
          <${BreadcrumbList}>
            <${BreadcrumbItem}><${BreadcrumbLink} href="/apps/docs/introduction">Home<//><//>
            <${BreadcrumbSeparator}><${Icon} icon="lucide:slash" size=${14} /><//>
            <${BreadcrumbItem}><${BreadcrumbLink} href="/apps/docs/components">Settings<//><//>
            <${BreadcrumbSeparator}><${Icon} icon="lucide:slash" size=${14} /><//>
            <${BreadcrumbItem}><${BreadcrumbPage}>Profile<//><//>
          <//>
        <//>
      `;
    }
    if (section === "Dropdown") {
      return html`
        <${Breadcrumb}>
          <${BreadcrumbList}>
            <${BreadcrumbItem}><${BreadcrumbLink} href="/apps/docs/introduction">Home<//><//>
            <${BreadcrumbSeparator} />
            <${BreadcrumbItem}>
              <${DropdownMenu}>
                <${DropdownMenuTrigger} variant="ghost" size="icon" aria-label="Show breadcrumb items">
                  <${BreadcrumbEllipsis} />
                <//>
                <${DropdownMenuContent} align="start">
                  <${DropdownMenuLabel}>Navigate to<//>
                  <${DropdownMenuItem}>Components<//>
                  <${DropdownMenuItem}>Settings<//>
                  <${DropdownMenuItem}>Account<//>
                <//>
              <//>
            <//>
            <${BreadcrumbSeparator} />
            <${BreadcrumbItem}><${BreadcrumbPage}>Profile<//><//>
          <//>
        <//>
      `;
    }
    if (section === "Collapsed") {
      return html`
        <${Breadcrumb}>
          <${BreadcrumbList}>
            <${BreadcrumbItem}><${BreadcrumbLink} href="/apps/docs/introduction">Home<//><//>
            <${BreadcrumbSeparator} />
            <${BreadcrumbItem}>
              <${DropdownMenu}>
                <${DropdownMenuTrigger} variant="ghost" size="icon" aria-label="Expand breadcrumb">
                  <${BreadcrumbEllipsis} />
                <//>
                <${DropdownMenuContent} align="start">
                  <${DropdownMenuItem}>Workspace<//>
                  <${DropdownMenuItem}>Projects<//>
                  <${DropdownMenuItem}>Settings<//>
                <//>
              <//>
            <//>
            <${BreadcrumbSeparator} />
            <${BreadcrumbItem}><${BreadcrumbPage}>Profile<//><//>
          <//>
        <//>
      `;
    }
    if (section === "Link component") {
      return html`
        <${Breadcrumb}>
          <${BreadcrumbList}>
            <${BreadcrumbItem}><${BreadcrumbLink} href="/apps/docs/introduction">Home <${Icon} icon="lucide:external-link" size=${12} /><//><//>
            <${BreadcrumbSeparator} />
            <${BreadcrumbItem}><${BreadcrumbPage}>Profile<//><//>
          <//>
        <//>
      `;
    }
    return html`
      <${Breadcrumb}>
        <${BreadcrumbList}>
          <${BreadcrumbItem}><${BreadcrumbLink} href="/apps/docs/introduction">Home<//><//>
          <${BreadcrumbSeparator} />
          <${BreadcrumbItem}><${BreadcrumbLink} href="/apps/docs/components">Settings<//><//>
          <${BreadcrumbSeparator} />
          <${BreadcrumbItem}><${BreadcrumbPage}>Profile<//><//>
        <//>
      <//>
    `;
  }
  if (doc.name !== "Accordion") return html`<${SectionPreview} doc=${doc} section=${section} Demo=${Demo} />`;
  if (section === "Multiple") {
    return html`
      <${Accordion} className="rounded-md border-x px-4">
        <${AccordionItem} title="Notification Settings" open>Manage how you receive notifications. You can enable email alerts for updates or push notifications for mobile devices.<//>
        <${AccordionItem} title="Privacy & Security">Manage sessions, devices, and account visibility.<//>
        <${AccordionItem} title="Billing & Subscription">Review invoices and update your plan.<//>
      <//>
    `;
  }
  if (section === "Disabled") {
    return html`
      <${Accordion} className="rounded-md border-x px-4">
        <${AccordionItem} title="Can I access my account history?">Yes, account history is available from Settings.<//>
        <${AccordionItem} title="Premium feature information" disabled>Available on the Pro plan.<//>
        <${AccordionItem} title="How do I update my email address?">Update it from your profile settings.<//>
      <//>
    `;
  }
  if (section === "Borders") {
    return html`
      <div class="rounded-lg border p-4">
        <${Accordion}>
          <${AccordionItem} title="Shipping options" open>Standard, express, and overnight delivery options.<//>
          <${AccordionItem} title="Return policy">Returns are accepted within 30 days.<//>
        <//>
      </div>
    `;
  }
  if (section === "Card") {
    return html`
      <${Card}>
        <${CardHeader}><${CardTitle}>Subscription<//><${CardDescription}>Manage plan details<//><//>
        <${CardContent}><${Accordion}><${AccordionItem} title="Current plan" open>Pro · $24/month<//><${AccordionItem} title="Payment method">Visa ending in 4242<//><//><//>
      <//>
    `;
  }
  return html`<${Demo} />`;
}

function ExampleBlock({ section, doc, Demo, exampleCode }) {
  const formattedExampleCode = formatHtmDemoCode(exampleCode, `${doc.name} ${section}`);
  return html`
    <div data-floating-boundary class="overflow-hidden rounded-lg border bg-card">
      <div class="bg-background p-6">
        <div class="w-full"><${ExamplePreview} doc=${doc} section=${section} Demo=${Demo} /></div>
      </div>
      <div class="border-t"><${CodeBlock} code=${formattedExampleCode} embedded /></div>
    </div>
  `;
}

function describeExampleSection(doc, section) {
  const documented = doc.examples.find(([title]) => title === section)?.[1];
  if (documented && !/^Use the\b/i.test(documented)) return documented;
  const subject = doc.title;
  if (doc.name === "Table" && section === "With footer") return "Adds a footer row for totals while preserving the table column structure.";
  const exact = {
    Basic: `A practical ${subject} example using its default behavior and semantic styling.`,
    Default: `The default ${subject} treatment in a representative interface.`,
    Overview: `An overview of the primary ${subject} capabilities shown together.`,
    Variants: `Compares the supported ${subject} visual treatments without changing its core behavior.`,
    Sizes: `Compares compact, default, and spacious ${subject} sizes at their actual rendered dimensions.`,
    Disabled: `Shows ${subject} unavailable for interaction while keeping its label and context visible.`,
    Invalid: `Shows ${subject} with an invalid state and visible validation feedback.`,
    Validation: `Connects ${subject} validation state to clear, semantic feedback.`,
    Loading: `Shows ${subject} during an in-progress action and prevents duplicate interaction.`,
    Horizontal: `Arranges ${subject} horizontally and preserves its expected interaction model.`,
    Vertical: `Arranges ${subject} vertically and preserves its expected interaction model.`,
    Sides: `Compares the supported viewport sides used to place ${subject}.`,
    Orientation: `Demonstrates the alternate orientation supported by ${subject}.`,
    Dismissal: `Demonstrates how the user dismisses ${subject} after it is no longer needed.`,
    Controlled: `Keeps the ${subject} value in application state and reflects changes immediately.`,
    "Controlled value": `Keeps the ${subject} value in application state and reflects changes immediately.`,
    Groups: `Organizes related ${subject} choices into clearly labelled groups.`,
    "Custom Items": `Uses structured values and labels to render custom ${subject} items.`,
    "Custom Colors": `Applies semantic custom colors while preserving ${subject} contrast and meaning.`,
    "With Icon": `Adds an icon that reinforces the ${subject} label without replacing accessible text.`,
    "With icon": `Adds an icon that reinforces the ${subject} label without replacing accessible text.`,
    "With Spinner": `Combines ${subject} with progress feedback for an in-flight operation.`,
    "With Label": `Associates ${subject} with a visible label and supporting context.`,
    "With label": `Associates ${subject} with a visible label and supporting context.`,
    "With Action": `Composes ${subject} with a contextual action in the same surface.`,
    "With action": `Composes ${subject} with a contextual action in the same surface.`,
    "With actions": `Composes ${subject} with contextual actions in the same surface.`,
    "With button": `Combines ${subject} with an adjacent action at the standard control height.`,
    "With footer": `Adds a footer that separates supporting ${subject} actions from its main content.`,
    "With form": `Places a labelled, actionable form inside ${subject}.`,
    "With input": `Associates the label with a real input so clicking it moves focus correctly.`,
    "With media": `Adds supporting media while keeping the ${subject} content aligned.`,
    "With avatar": `Adds identity context to ${subject} with an avatar and supporting text.`,
    "With content": `Pairs ${subject} navigation with distinct, selectable content panels.`,
    "With groups": `Separates related ${subject} actions into scannable groups.`,
    "With ellipsis": `Condenses unavailable ${subject} pages without hiding the surrounding navigation context.`,
    "With separator": `Uses a visible separator to clarify the structure of ${subject}.`,
    "With handle": `Adds a visible drag handle while retaining keyboard resizing for ${subject}.`,
    Dropdown: `Opens related ${subject} actions in a collision-aware menu that closes on outside interaction.`,
    Link: `Uses ${subject} inside a real link while preserving the destination semantics.`,
    "As a Link": `Presents ${subject} as link-styled navigation rather than an action.`,
    Shortcut: `Groups the keys in a readable ${subject} shortcut hint.`,
    "Keyboard shortcuts": `Pairs ${subject} actions with discoverable keyboard shortcuts.`,
    "Calendar popover": `Opens the ${subject} month grid in a collision-aware popover.`,
    "Date Selection": `Updates the selected date through the ${subject} interaction.`,
    "Month Navigation": `Moves between months without losing the current ${subject} selection context.`,
    Pattern: `Applies the declared ${subject} pattern while the user types.`,
    Range: `Uses two ${subject} values to select the start and end of a range.`,
    Color: `Applies theme colors to ${subject} without changing its geometry.`,
    Paragraph: `Uses the paragraph primitive for readable body copy and consistent rhythm.`,
    Blockquote: `Uses the blockquote primitive to distinguish quoted content semantically and visually.`,
    Caption: `Adds an accessible caption that explains the purpose of the table.`,
    Destructive: `Uses the destructive ${subject} treatment for an action or message with irreversible consequences.`,
    Action: `Adds a contextual action to ${subject} without obscuring its message.`,
    Features: `Demonstrates the primary ${subject} capabilities in one practical file workflow.`,
    Image: `Uses an image preview as the ${subject} media content.`,
    Trigger: `Lets the user trigger the ${subject} workflow from a standard action.`,
    Accessibility: `Demonstrates labelled ${subject} controls and keyboard-reachable actions.`,
    Small: `Uses a compact ${subject} layout for short, focused content.`,
    Media: `Adds supporting media to ${subject} without changing the action hierarchy.`,
    Form: `Places labelled fields and submission actions inside ${subject}.`,
    Scrollable: `Keeps long ${subject} content reachable without overflowing the viewport.`,
    Border: `Uses a border to distinguish ${subject} from the surrounding content.`,
    Borders: `Uses a bordered treatment to distinguish ${subject} from the surrounding content.`,
    Separator: `Uses ${subject} as a labelled visual separator between content regions.`,
    Alignment: `Compares start and end alignment while preserving the ${subject} content structure.`,
    Anchoring: `Keeps the relevant ${subject} item anchored while surrounding content changes.`,
    "Avatar Group": `Stacks several avatars and summarizes members beyond the visible limit.`,
    Badge: `Adds a compact status badge without obscuring the avatar image or fallback.`,
    "Badge Overflow": `Limits a long badge collection and summarizes the remaining items.`,
    "Bar chart": `Plots the supplied values as bars with labels that remain readable across the chart.`,
    Button: `Places ${subject} inside a standard action without changing the control height.`,
    "Button Group": `Joins related buttons and exposes the currently selected action.`,
    Card: `Composes ${subject} inside a card to create a bounded settings surface.`,
    "Card placeholder": `Combines ${subject} shapes into a recognizable loading placeholder for a card.`,
    Checkboxes: `Presents independent menu choices whose checked state remains visible.`,
    "Clear Button": `Shows a clear action only while ${subject} contains a value.`,
    Collapsed: `Condenses intermediate content while keeping it available through an explicit control.`,
    "Custom separator": `Replaces the default separator without changing the navigation hierarchy.`,
    Dialog: `Opens ${subject} in a focused dialog surface with keyboard-accessible actions.`,
    Filtering: `Filters the visible ${subject} results from the entered query.`,
    Footer: `Adds a distinct footer region for supporting information and actions.`,
    Group: `Presents related ${subject} items as one visually and semantically connected collection.`,
    Headings: `Compares the semantic heading levels and their visual hierarchy.`,
    "Inline code": `Marks API names and short snippets as inline code within surrounding copy.`,
    "Input Group": `Combines an input, contextual addon, and action in one standard-height control surface.`,
    "Jump to latest": `Reveals a jump control when the reader moves away from the latest ${subject} item.`,
    "Line chart": `Connects the supplied values as a labelled trend line.`,
    "Link component": `Uses a real link element for navigation while preserving the ${subject} styling.`,
    LTR: `Renders ${subject} with left-to-right reading and layout direction.`,
    Multiple: `Allows more than one ${subject} item or value to remain selected or expanded.`,
    "Nested direction": `Overrides direction in a nested region without changing the surrounding layout.`,
    Pagination: `Moves between ${subject} pages while keeping the current range visible.`,
    Portrait: `Constrains ${subject} to a portrait aspect ratio without stretching its content.`,
    Reactions: `Adds compact reactions to ${subject} without changing the message alignment.`,
    "Reusable columns": `Defines ${subject} columns as reusable configuration shared by the rendered rows.`,
    Shortcuts: `Displays discoverable keyboard shortcuts beside their corresponding ${subject} actions.`,
    Sorting: `Changes the ${subject} row order from the selected column heading.`,
    Square: `Constrains ${subject} to a square aspect ratio without stretching its content.`,
    States: `Compares the supported ${subject} lifecycle states with distinct visual feedback.`,
    "Toggle Group": `Coordinates related toggles and exposes the selected value.`,
    Values: `Compares representative ${subject} values with their exact numeric labels.`,
    "Start alignment": `Places ${subject} at the start edge for incoming content.`,
    "End alignment": `Places ${subject} at the end edge for outgoing content.`,
  };
  return exact[section] || `Demonstrates the ${section.toLowerCase()} behavior of ${subject} with the exact markup shown below.`;
}

function ComponentDocSection({ section, doc, Demo, code }) {
  const sectionId = slugForSection(section);
  if (section === "Composition") {
    return html`
      <section id=${sectionId} class="flex flex-col gap-4">
        <div class="flex items-center gap-2"><h2 class="scroll-m-20 text-2xl font-semibold tracking-tight">${section}</h2><a href=${`#${sectionId}`} class="text-sm text-muted-foreground">#</a></div>
        <p class="text-sm text-muted-foreground">Compose this component from the following parts:</p>
        <${CodeBlock} code=${doc.composition} />
      </section>
    `;
  }
  if (section === "API Reference") {
    return html`
      <section id=${sectionId} class="flex flex-col gap-4">
        <div class="flex items-center gap-2"><h2 class="scroll-m-20 text-2xl font-semibold tracking-tight">${section}</h2><a href=${`#${sectionId}`} class="text-sm text-muted-foreground">#</a></div>
        <p class="text-sm text-muted-foreground">These are the stable props and exports exposed by the htm/preact port.</p>
        <div class="overflow-hidden rounded-lg border">
          <table class="w-full text-sm">
            <thead class="border-b bg-muted/40"><tr><th class="px-3 py-2 text-left font-medium">Prop</th><th class="px-3 py-2 text-left font-medium">Type</th><th class="px-3 py-2 text-left font-medium">Description</th></tr></thead>
            <tbody>${doc.props.map(([prop, type, description]) => html`<tr key=${prop} class="border-b last:border-0"><td class="px-3 py-2 font-mono text-xs">${prop}</td><td class="px-3 py-2 text-muted-foreground">${type}</td><td class="px-3 py-2 text-muted-foreground">${description}</td></tr>`)}</tbody>
          </table>
        </div>
        <div class="flex flex-wrap gap-x-2 text-sm text-muted-foreground"><span>Source modules:<//>${(doc.sourceModules || [doc.module]).map((module) => html`<a key=${module} class="underline" href=${withDeploymentBase(`/packages/ui/${module}.js`)}>packages/ui/${module}.js</a>`)}</div>
      </section>
    `;
  }
  if (section === "RTL") {
    return html`
      <section id="rtl" class="flex flex-col gap-4">
        <div class="flex items-center gap-2"><h2 class="scroll-m-20 text-2xl font-semibold tracking-tight">RTL</h2><a href="#rtl" class="text-sm text-muted-foreground">#</a></div>
        <p class="text-sm text-muted-foreground">Wrap the component in <code>DirectionProvider dir="rtl"</code> or set <code>dir="rtl"</code> on the surrounding document.</p>
        <${CodeBlock} code=${formatHtmDemoCode(`<DirectionProvider dir="rtl">\n  <${doc.name} />\n</DirectionProvider>`, `${doc.name} RTL`)} />
      </section>
    `;
  }
  const description = describeExampleSection(doc, section);
  const exampleCode = getSectionExampleCode(doc, section, code);
  return html`
    <section id=${sectionId} class="flex flex-col gap-4">
      <div class="flex items-center gap-2"><h2 class="scroll-m-20 text-2xl font-semibold tracking-tight">${section}</h2><a href=${`#${sectionId}`} class="text-sm text-muted-foreground">#</a></div>
      <p class="text-sm text-muted-foreground">${description}</p>
      <${ExampleBlock} section=${section} doc=${doc} Demo=${Demo} exampleCode=${exampleCode} />
    </section>
  `;
}

function ComponentNavigation({ previous, next }) {
  if (!previous && !next) return null;
  const previousDoc = previous && getComponentDoc(previous.name, previous.slug);
  const nextDoc = next && getComponentDoc(next.name, next.slug);
  return html`
    <nav aria-label="Navigate between components" class="border-t pt-6">
      <div class="grid gap-4 sm:grid-cols-2">
        ${previous
          ? html`
              <a href=${withDocsBase(`/components/${previous.slug}`)} class="group flex min-h-28 flex-col justify-between rounded-lg border p-4 text-left transition-colors hover:bg-accent hover:text-accent-foreground">
                <span class="inline-flex items-center gap-1 text-xs text-muted-foreground group-hover:text-accent-foreground"><iconify-icon icon="lucide:arrow-left" width="14"></iconify-icon>Previous</span>
                <span class="flex flex-col gap-1">
                  <span class="text-sm font-semibold">${previous.label}</span>
                  <span class="line-clamp-2 text-xs text-muted-foreground group-hover:text-accent-foreground">${previousDoc.description}</span>
                </span>
              </a>
            `
          : html`<div aria-hidden="true" class="hidden sm:block"></div>`}
        ${next
          ? html`
              <a href=${withDocsBase(`/components/${next.slug}`)} class="group flex min-h-28 flex-col items-end justify-between rounded-lg border p-4 text-right transition-colors hover:bg-accent hover:text-accent-foreground">
                <span class="inline-flex items-center gap-1 text-xs text-muted-foreground group-hover:text-accent-foreground">Next<iconify-icon icon="lucide:arrow-right" width="14"></iconify-icon></span>
                <span class="flex flex-col gap-1">
                  <span class="text-sm font-semibold">${next.label}</span>
                  <span class="line-clamp-2 text-xs text-muted-foreground group-hover:text-accent-foreground">${nextDoc.description}</span>
                </span>
              </a>
            `
          : null}
      </div>
    </nav>
  `;
}

function buildPageMarkdown(doc, code) {
  return `# ${doc.title}\n\n${doc.description}\n\n## Installation\n\nMap ${(doc.modules || [doc.module]).map((module) => `\\"htm-ui/${module}.js\\"`).join(", ")} to the CDN in your importmap.\n\n## Usage\n\n${buildHtmUsageCode(doc, code)}\n\n## Composition\n\n${doc.composition}\n\n## API Reference\n\n${doc.props.map(([prop, type, description]) => `- ${prop} (${type}): ${description}`).join("\\n")}`;
}

// Single-component reference view with header actions, a live preview,
// installation, usage, practical examples, anatomy,
// RTL guidance, and an API table are shared by every component route.
export function ComponentPage({ slug }) {
  const requestedEntry = BY_SLUG[slug] || COMPONENT_LIST[0];
  const entry = getCanonicalComponentEntry(requestedEntry);
  const Demo = DEMOS[entry.name];
  const doc = consolidateComponentDoc(getComponentDoc(entry.name, entry.slug));
  const code = extractCode(Demo);
  const demoCode = formatHtmDemoCode(code, doc.name);
  const markdown = buildPageMarkdown(doc, code);
  const index = COMPONENT_LIST.findIndex((component) => component.slug === entry.slug);
  const previous = COMPONENT_LIST[index - 1];
  const next = COMPONENT_LIST[index + 1];

  useEffect(() => {
    if (requestedEntry.slug === entry.slug) return;
    globalThis.history?.replaceState(null, "", `${withDocsBase(`/components/${entry.slug}`)}${globalThis.location?.hash || ""}`);
  }, [requestedEntry.slug, entry.slug]);

  const sections = getRenderableSections(doc, code);

  return html`
    <${ScrollArea} className="min-h-0 flex-1">
      <article class="mx-auto flex max-w-4xl flex-col gap-12 p-8">
        <header class="flex flex-col gap-5">
          <div class="flex items-start justify-between gap-6">
            <div class="flex flex-col gap-2">
              <h1 class="scroll-m-20 text-3xl font-bold tracking-tight">${doc.title}</h1>
              <p class="max-w-2xl text-base leading-7 text-muted-foreground">${doc.description}</p>
              <p class="text-xs text-muted-foreground">${doc.sourceFamily} · <code>${doc.module}.js</code> · htm/preact · no build step</p>
            </div>
            <${CopyPageActions} markdown=${markdown} />
          </div>
        </div>

        <section id="preview" data-floating-boundary class="overflow-hidden rounded-xl border bg-card">
          <div class="p-8">
            <div class="w-full"><${Demo} /></div>
          </div>
          <div class="border-t"><${CodeBlock} code=${demoCode} embedded /></div>
        </section>

        <${InstallationSection} doc=${doc} />
        <${UsageSection} doc=${doc} code=${code} />
        ${sections.map((section) => html`<${ComponentDocSection} key=${section} section=${section} doc=${doc} Demo=${Demo} code=${code} />`)}
        <${ComponentNavigation} previous=${previous} next=${next} />
      </article>
    <//>
  `;
}
