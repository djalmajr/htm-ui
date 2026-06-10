// Visual replica of the shadcn MainLayout (left sidebar + topbar with breadcrumbs and actions).

import { html } from "htm/preact";
import { useState } from "preact/hooks";
import { Avatar, AvatarFallback } from "shadcn-htm/avatar.js";
import { Badge } from "shadcn-htm/badge.js";
import { Button } from "shadcn-htm/button.js";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "shadcn-htm/breadcrumb.js";
import { Icon } from "shadcn-htm/icon.js";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from "shadcn-htm/sidebar.js";

// Nav groups are supplied by the app via the `navGroups` prop. Each group:
// { label, items: [{ title, url, icon?, isNew? }] }. URLs are preact-iso paths,
// resolved against the prototype <base href>. Items without an icon (e.g. the
// Components list) fall back to a short abbreviation when the sidebar collapses.

function joinBase(basePath = "", url = "/") {
  if (url.startsWith("#") || /^https?:\/\//.test(url)) return url;
  const base = basePath.replace(/\/$/, "");
  const path = url.startsWith("/") ? url : `/${url}`;
  return `${base}${path}` || "/";
}

function AppInfo({ collapsed }) {
  return html`
    <${SidebarMenu}>
      <${SidebarMenuItem} className=${`flex ${collapsed ? "justify-center" : "gap-3"}`}>
        <div class="flex aspect-square size-8 items-center justify-center">
          <${Icon} icon="lucide:blocks" size=${22} className="text-sidebar-primary" />
        </div>
        ${!collapsed &&
        html`
          <div class="grid flex-1 text-left text-sm leading-tight">
            <span class="truncate font-medium">shadcn-htm</span>
            <span class="truncate text-xs text-muted-foreground">Buildless UI</span>
          </div>
        `}
      <//>
    <//>
  `;
}

function NavUser({ collapsed }) {
  return html`
    <${SidebarMenu}>
      <${SidebarMenuItem}>
        <${SidebarMenuButton} size="lg" className=${collapsed ? "justify-center px-0" : ""} title="User">
          <${Avatar} className="h-8 w-8 rounded-lg">
            <${AvatarFallback} className="rounded-lg">CN<//>
          <//>
          ${!collapsed &&
          html`
            <div class="grid flex-1 text-left text-sm leading-tight">
              <span class="truncate font-medium">User</span>
              <span class="truncate text-xs">user@app.com</span>
            </div>
            <${Icon} icon="lucide:chevrons-up-down" size=${14} className="ml-auto" />
          `}
        <//>
      <//>
    <//>
  `;
}

function NavMain({ group, activeUrl, basePath, onNavigate, collapsed }) {
  return html`
    <${SidebarGroup}>
      ${group.label && !collapsed && html`<${SidebarGroupLabel}>${group.label}<//>`}
      <${SidebarGroupContent}>
        <${SidebarMenu}>
          ${group.items.map((item) => {
            const itemUrl = joinBase(basePath, item.url);
            return html`
              <${SidebarMenuItem} key=${item.title}>
                <${SidebarMenuButton}
                  isActive=${activeUrl === itemUrl}
                  href=${itemUrl}
                  className=${collapsed ? "justify-center px-0" : ""}
                  title=${item.title}
                  onClick=${(event) => {
                    if (!onNavigate || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                    event.preventDefault();
                    onNavigate(itemUrl);
                  }}
                >
                  ${item.icon
                    ? html`<${Icon} icon=${item.icon} />`
                    : collapsed
                      ? html`<span class="flex size-4 items-center justify-center text-[10px] font-semibold">${item.title.slice(0, 2)}</span>`
                      : ""}
                  <span class=${collapsed ? "sr-only" : ""}>${item.title}</span>
                  ${item.isNew && !collapsed &&
                  html`<${Badge} className="ml-auto h-4 px-1 text-xs font-bold uppercase">new<//>`}
                <//>
              <//>
            `;
          })}
        <//>
      <//>
    <//>
  `;
}

function ThemeToggle() {
  const [dark, setDark] = useState(document.documentElement.classList.contains("dark"));
  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    setDark(next);
  };
  return html`
    <${Button} variant="ghost" size="icon-sm" title="Toggle theme" onClick=${toggle}>
      <${Icon} icon=${dark ? "lucide:sun" : "lucide:moon"} size=${16} />
    <//>
  `;
}

function DefaultHeader({ pageLabel, title, description, breadcrumbs, actions, sidebarCollapsed, onToggleSidebar }) {
  return html`
    <header class="border-b px-3 py-3 shrink-0">
      <div class="flex items-center justify-between gap-2 min-w-0">
        <div class="flex items-center gap-2 min-w-0">
          <${SidebarTrigger}
            className="-ml-1"
            aria-expanded=${sidebarCollapsed ? "false" : "true"}
            title=${sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick=${onToggleSidebar}
          />
          ${pageLabel &&
          html`<span class="text-sm font-medium text-foreground">${pageLabel}</span>`}
          ${breadcrumbs && breadcrumbs.length > 0 &&
          html`
            <${Breadcrumb}>
              <${BreadcrumbList}>
                ${breadcrumbs.map((bc, index) => {
                  const isLast = index === breadcrumbs.length - 1;
                  return html`
                    <span class="contents" key=${bc.label}>
                      <${BreadcrumbItem}>
                        <${BreadcrumbPage}>${bc.label}<//>
                      <//>
                      ${!isLast && html`<${BreadcrumbSeparator} />`}
                    </span>
                  `;
                })}
              <//>
            <//>
          `}
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <${ThemeToggle} />
          ${actions}
        </div>
      </div>
      ${(title || description) &&
      html`
        <div class="mt-3 pl-7">
          ${title && html`<div class="flex items-center gap-2 text-lg font-semibold leading-none">${title}</div>`}
          ${description && html`<p class="text-muted-foreground mt-1 text-sm">${description}</p>`}
        </div>
      `}
    </header>
  `;
}

export function AppShell({
  activeUrl,
  basePath = "",
  navGroups = [],
  onNavigate,
  pageLabel,
  title,
  description,
  breadcrumbs,
  actions,
  children,
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return html`
    <div class="flex flex-1 min-h-0 min-w-0 overflow-hidden bg-background">
      <${Sidebar} collapsed=${sidebarCollapsed}>
        <${SidebarHeader}>
          <${AppInfo} collapsed=${sidebarCollapsed} />
        <//>
        <${SidebarContent}>
          ${navGroups.map(
            (group) => html`
              <${NavMain}
                key=${group.label}
                group=${group}
                activeUrl=${activeUrl}
                basePath=${basePath}
                onNavigate=${onNavigate}
                collapsed=${sidebarCollapsed}
              />
            `,
          )}
        <//>
        <${SidebarFooter}>
          <${NavUser} collapsed=${sidebarCollapsed} />
        <//>
      <//>
      <${SidebarInset}>
        <${DefaultHeader}
          pageLabel=${pageLabel}
          title=${title}
          description=${description}
          breadcrumbs=${breadcrumbs}
          actions=${actions}
          sidebarCollapsed=${sidebarCollapsed}
          onToggleSidebar=${() => setSidebarCollapsed((value) => !value)}
        />
        <div class="flex-1 min-h-0 min-w-0 flex flex-col overflow-hidden">
          ${children}
        </div>
      <//>
    </div>
  `;
}
