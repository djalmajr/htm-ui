import { html, render } from "htm/preact";
import { LocationProvider, Route, Router, useLocation } from "preact-iso";
import { AppShell } from "./components/app-shell.js";
import { Button } from "shadcn-htm/button.js";
import { Icon } from "shadcn-htm/icon.js";
import { COMPONENT_LIST, ComponentPage } from "./routes/components.js";
import { IntroductionPage } from "./routes/introduction.js";
import { InstallationPage } from "./routes/installation.js";
import { ThemingPage } from "./routes/theming.js";
import { DarkModePage } from "./routes/dark-mode.js";
import { DashboardPage } from "./routes/dashboard.js";
import { HomePage } from "./routes/home.js";
import { MusicPage } from "./routes/music.js";
import { SettingsPage } from "./routes/settings.js";
import { TasksPage } from "./routes/tasks.js";

// BASE is fixed by <base href="/apps/docs/">; scene paths are absolute.
const BASE = new URL(document.baseURI).pathname.replace(/\/$/, "");
const ROOT_PATH = `${BASE}/` || "/";
const withBase = (p) => `${BASE}${p.startsWith("/") ? p : `/${p}`}` || "/";
const normalize = (p) => p.replace(/\/+$/, "") || BASE;

// Docs + example pages (the Components group is generated from COMPONENT_LIST).
const PAGES = [
  { url: "/introduction", label: "Introduction", icon: "lucide:book-open", group: "Getting Started", Component: IntroductionPage },
  { url: "/installation", label: "Installation", icon: "lucide:download", group: "Getting Started", Component: InstallationPage },
  { url: "/theming", label: "Theming", icon: "lucide:palette", group: "Getting Started", Component: ThemingPage },
  { url: "/dark-mode", label: "Dark mode", icon: "lucide:moon", group: "Getting Started", Component: DarkModePage },
  { url: "/dashboard", label: "Dashboard", icon: "lucide:layout-dashboard", group: "Examples", Component: DashboardPage },
  { url: "/home", label: "Home", icon: "lucide:layout", group: "Examples", Component: HomePage },
  { url: "/tasks", label: "Tasks", icon: "lucide:list-checks", group: "Examples", Component: TasksPage },
  { url: "/music", label: "Music", icon: "lucide:music", group: "Examples", Component: MusicPage },
  { url: "/settings", label: "Settings", icon: "lucide:settings", group: "Examples", Component: SettingsPage },
];

const groupItems = (group) =>
  PAGES.filter((p) => p.group === group).map((p) => ({ title: p.label, url: p.url, icon: p.icon }));

const NAV_GROUPS = [
  { label: "Getting Started", items: groupItems("Getting Started") },
  { label: "Components", items: COMPONENT_LIST.map((c) => ({ title: c.label, url: `/components/${c.slug}` })) },
  { label: "Examples", items: groupItems("Examples") },
];

function pageLabelFor(path) {
  const np = normalize(path);
  if (np === BASE) return "Introduction";
  const page = PAGES.find((p) => withBase(p.url) === np);
  if (page) return page.label;
  const comp = COMPONENT_LIST.find((c) => withBase(`/components/${c.slug}`) === np);
  return comp ? comp.label : "";
}

function DashboardActions() {
  return html`
    <${Button} size="sm">
      <${Icon} icon="lucide:plus" size=${14} />
      New item
    <//>
  `;
}

// Persistent shell: sidebar + header stay mounted (collapse state survives navigation);
// only the routed content swaps inside.
function Shell({ children }) {
  const { path, route } = useLocation();
  const np = normalize(path);
  const activeUrl = np === BASE ? withBase("/introduction") : np;
  const actions = np === withBase("/dashboard") ? DashboardActions() : null;
  return html`
    <${AppShell}
      navGroups=${NAV_GROUPS}
      activeUrl=${activeUrl}
      basePath=${BASE}
      pageLabel=${pageLabelFor(path)}
      actions=${actions}
      onNavigate=${route}
    >
      ${children}
    <//>
  `;
}

function AppRoutes() {
  return html`
    <${Router}>
      <${Route} path=${ROOT_PATH} component=${IntroductionPage} />
      ${PAGES.map(
        (p) => html`<${Route} key=${p.url} path=${withBase(p.url)} component=${p.Component} />`,
      )}
      <${Route} path=${withBase("/components/:slug")} component=${ComponentPage} />
      <${Route} default component=${IntroductionPage} />
    <//>
  `;
}

function App() {
  return html`
    <${LocationProvider}>
      <${Shell}>
        <${AppRoutes} />
      <//>
    <//>
  `;
}

render(html`<${App} />`, document.getElementById("app"));
