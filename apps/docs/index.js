import { html, render } from "htm/preact";
import { LocationProvider, Route, Router, useLocation } from "preact-iso";
import { AppShell } from "./components/app-shell.js";
import { Button } from "htm-ui/button.js";
import { Icon } from "htm-ui/icon.js";
import { COMPONENT_LIST, COMPONENT_GROUP_IDS, COMPONENT_NAV_GROUPS, ComponentPage } from "./routes/components.js";
import { IntroductionPage } from "./routes/introduction.js";
import { InstallationPage } from "./routes/installation.js";
import { SkillsPage } from "./routes/skills.js";
import { ThemingPage } from "./routes/theming.js";
import { DarkModePage } from "./routes/dark-mode.js";
import { DashboardPage } from "./routes/dashboard.js";
import { HomePage } from "./routes/home.js";
import { MusicPage } from "./routes/music.js";
import { SettingsPage } from "./routes/settings.js";
import { TasksPage } from "./routes/tasks.js";
import { ChangelogPage, TypesetPage } from "./routes/docs-pages.js";
import { CHART_NAV_ITEMS, ChartsPage } from "./routes/charts.js";
import { DOCS_BASE_PATH, withDocsBase } from "./lib/paths.js";

// The HTML base includes the GitHub Pages project prefix when deployed.
const BASE = DOCS_BASE_PATH;
const ROOT_PATH = `${BASE}/` || "/";
const withBase = withDocsBase;
const normalize = (p) => p.replace(/\/+$/, "") || BASE;

// Docs + example pages (the Components group is generated from COMPONENT_LIST).
const PAGES = [
  { url: "/introduction", label: "Introduction", icon: "lucide:book-open", group: "Getting Started", Component: IntroductionPage },
  { url: "/installation", label: "Installation", icon: "lucide:download", group: "Getting Started", Component: InstallationPage },
  { url: "/skills", label: "Skills", icon: "lucide:sparkles", group: "Getting Started", Component: SkillsPage },
  { url: "/theming", label: "Theming", icon: "lucide:palette", group: "Getting Started", Component: ThemingPage },
  { url: "/dark-mode", label: "Dark mode", icon: "lucide:moon", group: "Getting Started", Component: DarkModePage },
  { url: "/typeset", label: "Typeset", icon: "lucide:type", group: "Getting Started", Component: TypesetPage },
  { url: "/changelog", label: "Changelog", icon: "lucide:history", group: "Getting Started", Component: ChangelogPage },
  { url: "/dashboard", label: "Dashboard", icon: "lucide:layout-dashboard", group: "Examples", Component: DashboardPage },
  { url: "/home", label: "Home", icon: "lucide:layout", group: "Examples", Component: HomePage },
  { url: "/tasks", label: "Tasks", icon: "lucide:list-checks", group: "Examples", Component: TasksPage },
  { url: "/music", label: "Music", icon: "lucide:music", group: "Examples", Component: MusicPage },
  { url: "/settings", label: "Settings", icon: "lucide:settings", group: "Examples", Component: SettingsPage },
];

const groupItems = (group) =>
  PAGES.filter((p) => p.group === group).map((p) => ({ title: p.label, url: p.url, icon: p.icon }));

const DOCS_ITEMS = groupItems("Getting Started");

const NAV_GROUPS = [
  { id: "docs", label: "Sections", items: DOCS_ITEMS },
  ...COMPONENT_NAV_GROUPS,
  { id: "charts", label: "Charts", items: CHART_NAV_ITEMS },
  { id: "examples", label: "Examples", items: groupItems("Examples") },
];

// Examples are standalone app surfaces. Each one owns its navigation model so
// the preview feels like a real application instead of inheriting the docs UI.
const EXAMPLE_SIDEBARS = {
  "/dashboard": {
    title: "Dashboard",
    subtitle: "Workspace",
    icon: "lucide:layout-dashboard",
    search: true,
    groups: [
      { label: "Overview", items: [{ title: "Dashboard", url: "/dashboard", icon: "lucide:layout-dashboard" }, { title: "Analytics", url: "/dashboard", icon: "lucide:chart-no-axes-combined" }] },
      { label: "Workspace", items: [{ title: "Tasks", url: "/tasks", icon: "lucide:list-checks" }, { title: "Settings", url: "/settings", icon: "lucide:settings" }] },
    ],
  },
  "/home": {
    title: "Workspace",
    subtitle: "Overview",
    icon: "lucide:layout",
    search: true,
    groups: [
      { label: "Overview", items: [{ title: "Home", url: "/home", icon: "lucide:layout" }, { title: "Dashboard", url: "/dashboard", icon: "lucide:layout-dashboard" }] },
      { label: "Workspace", items: [{ title: "Tasks", url: "/tasks", icon: "lucide:list-checks" }, { title: "Music", url: "/music", icon: "lucide:music" }] },
    ],
  },
  "/tasks": {
    title: "Task manager",
    subtitle: "Workspace",
    icon: "lucide:list-checks",
    search: true,
    groups: [
      { label: "Tasks", items: [{ title: "All tasks", url: "/tasks", icon: "lucide:list-checks" }, { title: "Today", url: "/tasks", icon: "lucide:calendar" }] },
      { label: "Workspace", items: [{ title: "Dashboard", url: "/dashboard", icon: "lucide:layout-dashboard" }, { title: "Settings", url: "/settings", icon: "lucide:settings" }] },
    ],
  },
  "/music": {
    title: "Music",
    subtitle: "Library",
    icon: "lucide:music",
    search: true,
    groups: [
      { label: "Library", items: [{ title: "Listen now", url: "/music", icon: "lucide:play-circle" }, { title: "Playlists", url: "/music", icon: "lucide:list-music" }] },
      { label: "Account", items: [{ title: "Settings", url: "/settings", icon: "lucide:settings" }] },
    ],
  },
  "/settings": {
    title: "Settings",
    subtitle: "Account",
    icon: "lucide:settings",
    search: false,
    groups: [
      { label: "Settings", items: [{ title: "Profile", url: "/settings", icon: "lucide:user" }, { title: "Appearance", url: "/settings", icon: "lucide:palette" }, { title: "Notifications", url: "/settings", icon: "lucide:bell" }] },
      { label: "Account", items: [{ title: "Dashboard", url: "/dashboard", icon: "lucide:layout-dashboard" }, { title: "Security", url: "/settings", icon: "lucide:shield" }] },
    ],
  },
};

const TOP_NAV_ITEMS = [
  { key: "home", label: "Home", url: "/" },
  { key: "docs", label: "Docs", url: "/introduction" },
  { key: "components", label: "Components", url: `/components/${COMPONENT_LIST[0].slug}` },
  { key: "charts", label: "Charts", url: "/charts/area" },
];

function pageLabelFor(path) {
  const np = normalize(path);
  if (np === BASE) return "Home";
  if (np.startsWith(withBase("/charts/"))) return "Charts";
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
  const examplePage = PAGES.find((page) => withBase(page.url) === np && page.group === "Examples");
  // Examples are rendered inside the Docs surface. Keep the primary Docs
  // section active so its navigation remains in place while the preview gets
  // its own self-contained sidebar inside the main content frame.
  const activeSection = np === BASE ? "home" : np.startsWith(withBase("/charts/")) ? "charts" : np.startsWith(withBase("/components/")) ? "components" : "docs";
  const sidebarSection = activeSection === "home" ? "docs" : activeSection;
  const exampleSidebar = examplePage ? EXAMPLE_SIDEBARS[examplePage.url] : null;
  const showExamplesInSidebar = activeSection === "docs";
  const sidebarGroups = activeSection === "home"
    ? []
    : NAV_GROUPS.filter((group) => (activeSection === "components" && COMPONENT_GROUP_IDS.includes(group.id)) || group.id === sidebarSection || (showExamplesInSidebar && group.id === "examples"));
  const actions = np === withBase("/dashboard") ? DashboardActions() : null;
  return html`
    <${AppShell}
      navGroups=${sidebarGroups}
      exampleFrame=${exampleSidebar}
      topNavItems=${TOP_NAV_ITEMS}
      activeSection=${activeSection}
      showSidebar=${activeSection !== "home" && activeSection !== "charts"}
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
      <${Route} path=${ROOT_PATH} component=${HomePage} />
      ${PAGES.map(
        (p) => html`<${Route} key=${p.url} path=${withBase(p.url)} component=${p.Component} />`,
      )}
      <${Route} path=${withBase("/components/:slug")} component=${ComponentPage} />
      <${Route} path=${withBase("/charts/:slug")} component=${ChartsPage} />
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
