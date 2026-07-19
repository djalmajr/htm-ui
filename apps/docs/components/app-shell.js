// HTM UI application shell with a sidebar, top bar, and scrollable content.

import { html } from "htm/preact";
import { useEffect, useState } from "preact/hooks";
import { Badge } from "htm-ui/badge.js";
import { Button } from "htm-ui/button.js";
import { Input } from "htm-ui/input.js";
import { Icon } from "htm-ui/icon.js";
import { ScrollArea } from "htm-ui/scroll-area.js";
import { cn } from "htm-ui/lib/utils.js";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "htm-ui/sidebar.js";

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

function NavMain({ group, activeUrl, basePath, onNavigate, collapsed, className = "" }) {
  return html`
    <${SidebarGroup} className=${className}>
      ${group.label && !collapsed && html`<${SidebarGroupLabel} className="h-7 px-0 text-muted-foreground">${group.label}<//>`}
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

function TopNav({ items, activeSection, basePath, onNavigate }) {
  return html`
    <header class="grid h-14 shrink-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b bg-background px-4 sm:px-6">
      <a href=${joinBase(basePath, "/")} class="flex shrink-0 items-center gap-2 text-sm font-semibold tracking-tight">
        <${Icon} icon="lucide:blocks" size=${18} className="text-primary" />
        <span class="hidden sm:inline">HTM UI</span>
      </a>
      <nav aria-label="Primary navigation" class="flex min-w-0 items-center justify-self-center gap-0.5 overflow-x-auto p-1 text-sm">
        ${items.map((item) => {
          const itemUrl = joinBase(basePath, item.url);
          const active = activeSection === item.key;
          return html`
            <a
              key=${item.key}
              href=${itemUrl}
              aria-current=${active ? "page" : undefined}
              class=${cn(
                "whitespace-nowrap rounded-md px-2 py-2 text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:px-3",
                active && "bg-accent font-medium text-foreground",
              )}
              onClick=${(event) => {
                if (!onNavigate || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                onNavigate(itemUrl);
              }}
            >
              ${item.label}
            </a>
          `;
        })}
      </nav>
      <div class="flex shrink-0 items-center justify-self-end gap-1">
        <${GitHubStars} />
        <span aria-hidden="true" class="mx-1 h-4 w-px bg-border" />
        <${ThemeToggle} />
      </div>
    </header>
  `;
}

function formatStars(value) {
  return new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

function GitHubStars() {
  const [stars, setStars] = useState(null);
  useEffect(() => {
    const controller = new AbortController();
    fetch("https://api.github.com/repos/djalmajr/htm-ui", {
      headers: { Accept: "application/vnd.github+json" },
      signal: controller.signal,
    })
      .then((response) => response.ok ? response.json() : Promise.reject(new Error("GitHub request failed")))
      .then((repository) => setStars(repository.stargazers_count))
      .catch((error) => {
        if (error.name !== "AbortError") setStars(null);
      });
    return () => controller.abort();
  }, []);
  const label = stars === null ? "GitHub" : formatStars(stars);
  return html`
    <a
      href="https://github.com/djalmajr/htm-ui"
      target="_blank"
      rel="noreferrer"
      aria-label=${stars === null ? "HTM UI on GitHub" : `HTM UI on GitHub, ${stars} stars`}
      class="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md px-2 text-xs text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      <${Icon} icon="lucide:github" size=${16} />
      <span>${label}</span>
    </a>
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

function ExamplePreviewSidebar({ config, compact, onToggle }) {
  if (!config) return null;
  return html`
    <aside class=${cn("flex h-full shrink-0 flex-col border-r bg-sidebar text-sidebar-foreground transition-[width] duration-200", compact ? "w-14" : "w-56")}>
      <div class=${cn("flex items-center gap-2 border-b p-3", compact && "justify-center px-2")}>
        ${!compact && html`
          <div class="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
            <${Icon} icon=${config.icon || "lucide:layout-dashboard"} size=${16} />
          </div>
        `}
        ${!compact && html`
          <div class="min-w-0 leading-tight">
            <div class="truncate text-sm font-semibold">${config.title}</div>
            ${config.subtitle && html`<div class="truncate text-xs text-sidebar-foreground/60">${config.subtitle}</div>`}
          </div>
        `}
        <${Button}
          type="button"
          variant="ghost"
          size="icon-sm"
          className=${compact ? "mx-auto" : "ml-auto"}
          aria-label=${compact ? "Expand example sidebar" : "Collapse example sidebar"}
          aria-expanded=${compact ? "false" : "true"}
          title=${compact ? "Expand example sidebar" : "Collapse example sidebar"}
          onClick=${onToggle}
        >
          <${Icon} icon=${compact ? "lucide:panel-left-open" : "lucide:panel-left-close"} size=${16} />
        <//>
      </div>
      ${config.search && !compact && html`
        <div class="border-b px-3 pb-3 pt-2">
          <${Input} type="search" aria-label="Search preview" placeholder="Search..." className="h-8 bg-background" />
        </div>
      `}
      <${ScrollArea} className="min-h-0 flex-1 p-3">
        ${config.groups.map((group) => html`
          <div class="mb-4 last:mb-0">
            ${!compact && html`<div class="mb-1 px-2 text-[0.625rem] font-medium uppercase text-sidebar-foreground/60">${group.label}</div>`}
            <div class="space-y-1">
              ${group.items.map((item) => html`
                <button
                  type="button"
                  class=${cn("flex h-8 w-full items-center gap-2 rounded-md px-2 text-left text-sm transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground", compact && "justify-center px-0")}
                  title=${item.title}
                  aria-label=${item.title}
                >
                  <${Icon} icon=${item.icon || "lucide:circle"} size=${16} />
                  ${!compact && html`<span class="truncate">${item.title}</span>`}
                </button>
              `)}
            </div>
          </div>
        `)}
      <//>
    </aside>
  `;
}

function ExampleFrame({ config, children }) {
  const [viewport, setViewport] = useState("desktop");
  const [previewSidebarCollapsed, setPreviewSidebarCollapsed] = useState(false);
  const compact = previewSidebarCollapsed;
  const frameWidth = viewport === "mobile" ? "max-w-[390px]" : viewport === "tablet" ? "max-w-3xl" : "max-w-[1280px]";
  const viewports = [
    ["desktop", "lucide:monitor", "Desktop"],
    ["tablet", "lucide:tablet", "Tablet"],
    ["mobile", "lucide:smartphone", "Mobile"],
  ];

  return html`
    <${ScrollArea} className="flex min-h-0 flex-1 flex-col bg-muted/20 p-3 sm:p-5">
      <div class=${cn("mx-auto flex min-h-full w-full flex-col gap-3", frameWidth)}>
        <div class="flex items-center justify-end gap-2">
          <div class="flex items-center gap-0.5 rounded-md border bg-background p-0.5" aria-label="Preview viewport">
            ${viewports.map(([value, icon, label]) => html`
              <${Button}
                key=${value}
                type="button"
                variant=${viewport === value ? "secondary" : "ghost"}
                size="icon-xs"
                aria-label=${label}
                aria-pressed=${viewport === value ? "true" : "false"}
                title=${label}
                onClick=${() => {
                  setViewport(value);
                  if (value === "mobile") setPreviewSidebarCollapsed(true);
                }}
              >
                <${Icon} icon=${icon} size=${14} />
              <//>
            `)}
          </div>
        </div>
        <div class="flex min-h-[620px] flex-1 overflow-hidden rounded-xl border bg-background">
          <${ExamplePreviewSidebar}
            config=${config}
            compact=${compact}
            onToggle=${() => setPreviewSidebarCollapsed((value) => !value)}
          />
          <div class="@container flex min-w-0 flex-1 flex-col overflow-hidden bg-background">
            ${children}
          </div>
        </div>
      </div>
    <//>
  `;
}

export function AppShell({
  activeUrl,
  basePath = "",
  navGroups = [],
  topNavItems = [],
  activeSection,
  showSidebar = true,
  exampleFrame = null,
  onNavigate,
  pageLabel,
  title,
  description,
  breadcrumbs,
  actions,
  children,
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => typeof window !== "undefined" && window.innerWidth < 768);

  return html`
    <div class="flex flex-1 min-h-0 min-w-0 flex-col overflow-hidden bg-background">
      <${TopNav} items=${topNavItems} activeSection=${activeSection} basePath=${basePath} onNavigate=${onNavigate} />
      <div class="flex flex-1 min-h-0 min-w-0 overflow-hidden">
        ${showSidebar && html`
          <${Sidebar} collapsed=${sidebarCollapsed}>
            <${SidebarContent} className=${activeSection === "components" ? "gap-0" : ""}>
              ${navGroups.map(
                (group, index) => html`
                  <${NavMain}
                    key=${group.label}
                    group=${group}
                    activeUrl=${activeUrl}
                    basePath=${basePath}
                    onNavigate=${onNavigate}
                    collapsed=${sidebarCollapsed}
                    className=${activeSection === "components" && index > 0 ? "mt-5" : ""}
                  />
                `,
              )}
            <//>
          <//>
        `}
        <${SidebarInset}>
          <div class="flex-1 min-h-0 min-w-0 flex flex-col overflow-hidden">
            ${exampleFrame ? html`
              <${ExampleFrame}
                config=${exampleFrame}
              >
                ${children}
              <//>
            ` : children}
          </div>
        <//>
        </div>
      </div>
  `;
}
