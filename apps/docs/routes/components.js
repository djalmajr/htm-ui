// Live reference — sidebar on the left lists every available component.
// Each entry renders a short demo using the original shadcn class strings.

import { html } from "htm/preact";
import { useState } from "preact/hooks";

import { Accordion, AccordionItem } from "shadcn-htm/accordion.js";
import { Alert, AlertDescription, AlertTitle } from "shadcn-htm/alert.js";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  closeAlertDialog,
  openAlertDialog,
} from "shadcn-htm/alert-dialog.js";
import { AspectRatio } from "shadcn-htm/aspect-ratio.js";
import { Avatar, AvatarFallback } from "shadcn-htm/avatar.js";
import { Badge } from "shadcn-htm/badge.js";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "shadcn-htm/breadcrumb.js";
import { Button } from "shadcn-htm/button.js";
import { ButtonGroup, ButtonGroupSeparator } from "shadcn-htm/button-group.js";
import { Calendar } from "shadcn-htm/calendar.js";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "shadcn-htm/card.js";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "shadcn-htm/carousel.js";
import { BarChartPlaceholder, ChartContainer, LineChartPlaceholder } from "shadcn-htm/chart.js";
import { Checkbox } from "shadcn-htm/checkbox.js";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "shadcn-htm/collapsible.js";
import { Combobox } from "shadcn-htm/combobox.js";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "shadcn-htm/command.js";
import {
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuTrigger,
  useContextMenu,
} from "shadcn-htm/context-menu.js";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  closeDialog,
  openDialog,
} from "shadcn-htm/dialog.js";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  closeDrawer,
  openDrawer,
} from "shadcn-htm/drawer.js";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "shadcn-htm/dropdown-menu.js";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "shadcn-htm/empty.js";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "shadcn-htm/field.js";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "shadcn-htm/hover-card.js";
import { Icon } from "shadcn-htm/icon.js";
import { Input } from "shadcn-htm/input.js";
import { InputGroup, InputGroupAddon, InputGroupInput } from "shadcn-htm/input-group.js";
import { InputOTP, InputOTPSeparator } from "shadcn-htm/input-otp.js";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "shadcn-htm/item.js";
import { Kbd } from "shadcn-htm/kbd.js";
import { Label } from "shadcn-htm/label.js";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "shadcn-htm/menubar.js";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "shadcn-htm/navigation-menu.js";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "shadcn-htm/pagination.js";
import { PopoverContent, PopoverTrigger } from "shadcn-htm/popover.js";
import { Progress } from "shadcn-htm/progress.js";
import { RadioGroup, RadioGroupItem } from "shadcn-htm/radio-group.js";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "shadcn-htm/resizable.js";
import { ScrollArea } from "shadcn-htm/scroll-area.js";
import { Select, SelectGroup, SelectItem } from "shadcn-htm/select.js";
import { Separator } from "shadcn-htm/separator.js";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  closeSheet,
  openSheet,
} from "shadcn-htm/sheet.js";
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
} from "shadcn-htm/sidebar.js";
import { Skeleton } from "shadcn-htm/skeleton.js";
import { Slider } from "shadcn-htm/slider.js";
import { Toast, Toaster } from "shadcn-htm/sonner.js";
import { Spinner } from "shadcn-htm/spinner.js";
import { Switch } from "shadcn-htm/switch.js";
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "shadcn-htm/table.js";
import { TabsList, TabsTrigger } from "shadcn-htm/tabs.js";
import { Textarea } from "shadcn-htm/textarea.js";
import { Toggle } from "shadcn-htm/toggle.js";
import { ToggleGroup } from "shadcn-htm/toggle-group.js";
import { Tooltip } from "shadcn-htm/tooltip.js";

// ─────────────────────────────────────────────────────────────────────────────
// Demos — one function per component. Keep them short (5-30 lines).
// ─────────────────────────────────────────────────────────────────────────────

const DEMOS = {
  Accordion: () => html`
    <${Accordion}>
      <${AccordionItem} title="Is it accessible?" open>Yes. Uses HTML5 <code>&lt;details&gt;</code>.<//>
      <${AccordionItem} title="Is it styled?">Yes. shadcn class strings.<//>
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
  Avatar: () => html`
    <div class="flex items-center gap-3">
      <${Avatar}><${AvatarFallback}>CN<//><//>
      <${Avatar}><${AvatarFallback}>AB<//><//>
      <${Avatar} className="size-12"><${AvatarFallback}>+5<//><//>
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
        <${BreadcrumbItem}><${BreadcrumbPage}>Home<//><//>
        <${BreadcrumbSeparator} />
        <${BreadcrumbItem}><${BreadcrumbPage}>Settings<//><//>
        <${BreadcrumbSeparator} />
        <${BreadcrumbItem}><${BreadcrumbPage}>Profile<//><//>
      <//>
    <//>
  `,
  Button: () => html`
    <div class="space-y-3">
      <div class="flex flex-wrap gap-2">
        <${Button}>Default<//>
        <${Button} variant="secondary">Secondary<//>
        <${Button} variant="outline">Outline<//>
        <${Button} variant="ghost">Ghost<//>
        <${Button} variant="link">Link<//>
        <${Button} variant="destructive">Destructive<//>
      </div>
      <div class="flex flex-wrap gap-2 items-center">
        <${Button} size="sm">sm<//>
        <${Button}>default<//>
        <${Button} size="lg">lg<//>
        <${Button} size="icon"><${Icon} icon="lucide:plus" /><//>
      </div>
    </div>
  `,
  ButtonGroup: () => html`
    <${ButtonGroup}>
      <${Button} variant="outline">Year<//>
      <${Button} variant="outline">Month<//>
      <${Button} variant="outline">Day<//>
    <//>
  `,
  Calendar: () => html`<${Calendar} selected=${new Date()} />`,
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
      <label class="flex items-center gap-2 text-sm"><${Checkbox} checked /> Accept terms<//>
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
  Dialog: () => html`
    <${Button} onClick=${openDialog("demo-dialog")}>Open Dialog<//>
    <${Dialog} id="demo-dialog">
      <${DialogContent}>
        <${DialogHeader}>
          <${DialogTitle}>Edit profile<//>
          <${DialogDescription}>Make changes to your profile here.<//>
        <//>
        <div class="space-y-2">
          <${Label}>Name<//>
          <${Input} value="Pedro Duarte" />
        </div>
        <${DialogFooter}>
          <${Button} variant="outline" onClick=${closeDialog("demo-dialog")}>Cancel<//>
          <${Button} onClick=${closeDialog("demo-dialog")}>Save<//>
        <//>
      <//>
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
  Empty: () => html`
    <${Empty} className="max-w-md">
      <${EmptyHeader}>
        <${EmptyMedia} variant="icon"><${Icon} icon="lucide:inbox" size=${24} /><//>
        <${EmptyTitle}>No messages<//>
        <${EmptyDescription}>You have no messages in your inbox yet.<//>
      <//>
      <${EmptyContent}>
        <${Button}>Start writing<//>
      <//>
    <//>
  `,
  Field: () => html`
    <${FieldSet} className="max-w-md">
      <${FieldLegend}>Account<//>
      <${FieldGroup}>
        <${Field}>
          <${FieldLabel}>Username<//>
          <${Input} value="shadcn" />
          <${FieldDescription}>Public display name.<//>
        <//>
        <${FieldSeparator}>or<//>
        <${Field}>
          <${FieldLabel}>Email<//>
          <${Input} type="email" value="m@example.com" />
        <//>
      <//>
    <//>
  `,
  HoverCard: () => html`
    <${HoverCard}>
      <${HoverCardTrigger}><${Button} variant="link">@shadcn<//><//>
      <${HoverCardContent}>
        <div class="flex gap-3">
          <${Avatar}><${AvatarFallback}>SC<//><//>
          <div>
            <p class="text-sm font-semibold">@shadcn</p>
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
      <${Input} placeholder="Email" />
      <${Input} type="password" value="password123" />
      <${Input} value="Disabled" disabled />
    </div>
  `,
  InputGroup: () => html`
    <${InputGroup} className="max-w-sm">
      <${InputGroupAddon}><${Icon} icon="lucide:search" /><//>
      <${InputGroupInput} placeholder="Search..." />
      <${InputGroupAddon} align="inline-end"><${Kbd}>⌘K<//><//>
    <//>
  `,
  InputOTP: () => {
    const [v, setV] = useState("");
    return html`<${InputOTP} length=${6} value=${v} onChange=${setV} />`;
  },
  Item: () => html`
    <${ItemGroup} className="max-w-md">
      <${Item} variant="outline">
        <${ItemMedia} variant="icon"><${Icon} icon="lucide:file-text" size=${20} /><//>
        <${ItemContent}>
          <${ItemTitle}>document.pdf<//>
          <${ItemDescription}>2.4 MB · uploaded 2 days ago<//>
        <//>
        <${ItemActions}>
          <${Button} variant="ghost" size="icon-sm"><${Icon} icon="lucide:download" /><//>
        <//>
      <//>
      <${Item} variant="outline" size="sm">
        <${ItemMedia} variant="icon"><${Icon} icon="lucide:image" size=${18} /><//>
        <${ItemContent}>
          <${ItemTitle}>cover.png<//>
          <${ItemDescription}>1.1 MB<//>
        <//>
      <//>
    <//>
  `,
  Kbd: () => html`<p class="text-sm">Press <${Kbd}>⌘<//> + <${Kbd}>K<//> to open.</p>`,
  Label: () => html`
    <div class="space-y-2 max-w-sm">
      <${Label} for="demo-label-input">Email<//>
      <${Input} id="demo-label-input" type="email" placeholder="m@example.com" />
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
        <${PaginationItem}><${PaginationPrevious} /><//>
        <${PaginationItem}><${PaginationLink}>1<//><//>
        <${PaginationItem}><${PaginationLink} active>2<//><//>
        <${PaginationItem}><${PaginationLink}>3<//><//>
        <${PaginationItem}><${PaginationEllipsis} /><//>
        <${PaginationItem}><${PaginationNext} /><//>
      <//>
    <//>
  `,
  Popover: () => html`
    <${PopoverTrigger} targetId="demo-popover" variant="outline">Open popover<//>
    <${PopoverContent} id="demo-popover">
      <h4 class="text-sm font-medium mb-2">Dimensions</h4>
      <p class="text-sm text-muted-foreground">Set the dimensions for the layer.</p>
    <//>
  `,
  Progress: () => html`
    <div class="space-y-3 max-w-sm">
      <${Progress} value=${30} />
      <${Progress} value=${60} />
      <${Progress} value=${90} />
    </div>
  `,
  RadioGroup: () => html`
    <${RadioGroup}>
      <label class="flex items-center gap-2 text-sm"><${RadioGroupItem} name="r" checked /> Default<//>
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
    <${Select} className="max-w-sm">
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
    <div class="h-64 rounded-md border overflow-hidden flex">
      <${Sidebar} className="w-[180px]!">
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
    </div>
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
  Slider: () => html`<${Slider} defaultValue=${50} className="max-w-sm" />`,
  Sonner: () => html`
    <div class="relative h-32 max-w-md rounded-md border bg-muted/30 overflow-hidden">
      <${Toaster} position="top-right" className="!absolute">
        <${Toast} variant="default" title="Event created" description="Your event is scheduled." />
      <//>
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
      <label class="flex items-center justify-between max-w-sm gap-3">
        <span class="text-sm">Airplane mode</span>
        <${Switch} />
      </label>
      <label class="flex items-center justify-between max-w-sm gap-3">
        <span class="text-sm">Notifications</span>
        <${Switch} checked />
      </label>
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
    <${TabsList}>
      <${TabsTrigger} active=${true}>Account<//>
      <${TabsTrigger}>Password<//>
      <${TabsTrigger}>Notifications<//>
    <//>
  `,
  Textarea: () => html`<${Textarea} placeholder="Type a message..." className="max-w-sm" />`,
  Toggle: () => html`
    <div class="flex gap-2">
      <${Toggle} pressed=${true}><${Icon} icon="lucide:bold" /><//>
      <${Toggle}><${Icon} icon="lucide:italic" /><//>
      <${Toggle}><${Icon} icon="lucide:underline" /><//>
    </div>
  `,
  ToggleGroup: () => html`
    <${ToggleGroup} type="single">
      <${Toggle} pressed=${true} variant="outline"><${Icon} icon="lucide:align-left" /><//>
      <${Toggle} variant="outline"><${Icon} icon="lucide:align-center" /><//>
      <${Toggle} variant="outline"><${Icon} icon="lucide:align-right" /><//>
    <//>
  `,
  Tooltip: () => html`
    <${Tooltip} content="Add to library">
      <${Button} variant="outline" size="icon"><${Icon} icon="lucide:plus" /><//>
    <//>
  `,
};

// Registry derived from the DEMOS map: PascalCase demo key -> kebab slug + spaced label.
// Consumed by index.js to build the "Components" sidebar group and the /components/:slug route.
function slugify(name) {
  return name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}
function labelize(name) {
  return name.replace(/([a-z0-9])([A-Z])/g, "$1 $2");
}

export const COMPONENT_LIST = Object.keys(DEMOS)
  .sort()
  .map((name) => ({ name, slug: slugify(name), label: labelize(name) }));

const BY_SLUG = Object.fromEntries(COMPONENT_LIST.map((c) => [c.slug, c]));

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

function CodeBlock({ code }) {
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
    <div class="relative rounded-lg border bg-card">
      <button
        type="button"
        title="Copy code"
        onClick=${copy}
        class="absolute right-2 top-2 inline-flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground"
      >
        <iconify-icon icon=${copied ? "lucide:check" : "lucide:copy"} width="14"></iconify-icon>
      </button>
      <pre class="overflow-x-auto p-4 pr-10 text-sm font-mono leading-relaxed"><code>${code}</code></pre>
    </div>
  `;
}

// Single-component view (shadcn-docs style): Preview/Code tabs + Usage import.
// No inner sidebar — each component is a main-sidebar item, so navigating the
// Components group swaps just this content pane.
export function ComponentPage({ slug }) {
  const entry = BY_SLUG[slug] || COMPONENT_LIST[0];
  const Demo = DEMOS[entry.name];
  const [tab, setTab] = useState("preview");
  const code = extractCode(Demo);

  return html`
    <div class="flex-1 overflow-y-auto">
      <div class="mx-auto max-w-3xl p-8 space-y-6">
        <div class="space-y-1">
          <h2 class="text-2xl font-bold tracking-tight">${entry.label}</h2>
          <p class="text-sm text-muted-foreground">
            shadcn/<code>${entry.slug}.tsx</code> ported to htm/preact — native HTML5 + CSS, theme-portable.
          </p>
        </div>

        <div class="space-y-3">
          <${TabsList} className="w-fit">
            <${TabsTrigger} active=${tab === "preview"} onClick=${() => setTab("preview")}>
              <${Icon} icon="lucide:eye" size=${14} /> Preview
            <//>
            <${TabsTrigger} active=${tab === "code"} onClick=${() => setTab("code")}>
              <${Icon} icon="lucide:code" size=${14} /> Code
            <//>
          <//>
          ${tab === "preview"
            ? html`
                <div class="rounded-lg border bg-card p-8 flex min-h-[200px] items-center justify-center">
                  <div class="w-full"><${Demo} /></div>
                </div>
              `
            : html`<${CodeBlock} code=${code} />`}
        </div>

        <div class="space-y-2">
          <h3 class="text-sm font-semibold tracking-tight">Usage</h3>
          <${CodeBlock} code=${`import { ${entry.name} } from 'shadcn-htm/${entry.slug}.js'`} />
        </div>
      </div>
    </div>
  `;
}
