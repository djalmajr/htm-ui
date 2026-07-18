import { html } from "htm/preact";
import { useState } from "preact/hooks";
import { Badge } from "htm-ui/badge.js";
import { BarChartPlaceholder, ChartContainer, LineChartPlaceholder } from "htm-ui/chart.js";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "htm-ui/card.js";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "htm-ui/dropdown-menu.js";
import { Icon } from "htm-ui/icon.js";
import { Tabs, TabsList, TabsTrigger } from "htm-ui/tabs.js";
import { withDocsBase } from "../lib/paths.js";

export const CHART_NAV_ITEMS = [
  { title: "Area Charts", url: "/charts/area" },
  { title: "Bar Charts", url: "/charts/bar" },
  { title: "Line Charts", url: "/charts/line" },
  { title: "Pie Charts", url: "/charts/pie" },
  { title: "Radar Charts", url: "/charts/radar" },
  { title: "Radial Charts", url: "/charts/radial" },
  { title: "Tooltips", url: "/charts/tooltips" },
];

const CHARTS = Object.fromEntries(CHART_NAV_ITEMS.map((item) => [item.url.split("/").pop(), item.title]));
const BAR_DATA = [38, 22, 54, 42, 68, 31, 76, 49, 59, 26, 71, 45];
const LINE_DATA = [12, 32, 21, 49, 39, 68, 53, 88];
const PERIOD_OPTIONS = ["Last 3 months", "Last 6 months", "Last 12 months"];
const PERIOD_DATA = {
  "Last 3 months": { line: [18, 34, 26, 51, 43, 70, 58, 88], bar: [34, 24, 49, 42, 64, 52, 71, 58], labels: ["Apr 5", "Apr 11", "Apr 17", "Apr 23", "Apr 29", "May 5", "May 11", "May 17"] },
  "Last 6 months": { line: LINE_DATA, bar: BAR_DATA, labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"] },
  "Last 12 months": { line: [24, 18, 32, 27, 41, 36, 52, 47], bar: [28, 44, 36, 58, 42, 67, 54, 73], labels: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb"] },
};

const CHART_VARIATIONS = {
  area: [
    ["Area Chart", "default", "A responsive area chart with a smooth fill."],
    ["Area Chart - Linear", "linear", "A linear area chart for direct comparisons."],
    ["Area Chart - Step", "step", "A stepped area chart for discrete changes."],
    ["Area Chart - Gradient", "gradient", "An area chart with a stronger visual emphasis."],
    ["Area Chart - Stacked", "stacked", "A stacked area chart for grouped values."],
    ["Area Chart - Dots", "dots", "An area chart with compact data points."],
  ],
  bar: [
    ["Bar Chart", "default", "A responsive bar chart with monthly values."],
    ["Bar Chart - Horizontal", "horizontal", "A horizontal-style comparison of values."],
    ["Bar Chart - Rounded", "rounded", "A bar chart with softened visual weight."],
    ["Bar Chart - Stacked", "stacked", "A stacked bar chart for composition."],
    ["Bar Chart - Mixed", "mixed", "A mixed-color bar chart for highlighting values."],
    ["Bar Chart - Custom", "custom", "A bar chart with a custom palette."],
  ],
  line: [
    ["Line Chart", "default", "A responsive line chart with a compact data series."],
    ["Line Chart - Linear", "linear", "A linear line chart without an area fill."],
    ["Line Chart - Dots", "dots", "A line chart with small data point markers."],
    ["Line Chart - Step", "step", "A stepped line chart for discrete values."],
    ["Line Chart - Multiple", "multiple", "A filled line chart for an additional series."],
    ["Line Chart - Gradient", "gradient", "A line chart with a highlighted trend."],
  ],
  pie: [
    ["Pie Chart", "default", "A simple pie chart with a legend."],
    ["Pie Chart - Donut", "donut", "A donut chart with a centered value."],
    ["Pie Chart - Label", "label", "A pie chart with labels beside the segments."],
    ["Pie Chart - Legend", "legend", "A pie chart with a compact legend."],
    ["Pie Chart - Simple", "simple", "A minimal pie chart for dashboards."],
    ["Pie Chart - Custom", "custom", "A pie chart with a custom segment palette."],
  ],
  radar: [
    ["Radar Chart", "default", "A filled radar chart with a polygon grid."],
    ["Radar Chart - Dots", "dots", "A radar chart with data point markers."],
    ["Radar Chart - Lines Only", "lines", "A radar chart that emphasizes the outline."],
    ["Radar Chart - Custom Label", "label", "A radar chart ready for custom labels."],
    ["Radar Chart - Grid Custom", "grid", "A radar chart with a custom grid."],
    ["Radar Chart - Grid None", "none", "A radar chart without the background grid."],
  ],
  radial: [
    ["Radial Chart", "default", "A radial chart with a percentage value."],
    ["Radial Chart - Label", "label", "A radial chart with a centered label."],
    ["Radial Chart - Grid", "grid", "A radial chart with a supporting grid ring."],
    ["Radial Chart - Text", "text", "A radial chart with a numeric text value."],
    ["Radial Chart - Shape", "shape", "A radial chart using a bolder shape treatment."],
    ["Radial Chart - Stacked", "stacked", "A stacked radial chart with two segments."],
  ],
  tooltips: [
    ["Tooltip - Default", "default", "Default tooltip with chart content."],
    ["Tooltip - Line Indicator", "line", "Tooltip with a line indicator."],
    ["Tooltip - No Indicator", "none", "Tooltip with no indicator."],
    ["Tooltip - Custom Label", "custom", "Tooltip with a custom label."],
    ["Tooltip - Label Formatter", "formatter", "Tooltip with a formatted label."],
    ["Tooltip - No Label", "nolabel", "Tooltip with no label."],
  ],
};

const CHART_CODE = {
  line: [
    'import { html } from "htm/preact";',
    'import { ChartContainer, LineChartPlaceholder } from "htm-ui/chart.js";',
    '',
    'html`',
    '  <${ChartContainer} className="min-h-[280px]">',
    '    <${LineChartPlaceholder}',
    '      fill=${false}',
    '      data=${[18, 34, 26, 51, 43, 70, 58, 88]}',
    '      labels=${["Apr 5", "Apr 11", "Apr 17", "Apr 23"]}',
    '    />',
    '  <//>',
    '`;',
  ].join("\n"),
  area: [
    'import { html } from "htm/preact";',
    'import { ChartContainer, LineChartPlaceholder } from "htm-ui/chart.js";',
    '',
    'html`<${ChartContainer} className="min-h-[280px]">',
    '  <${LineChartPlaceholder} fill=${true} data=${[18, 34, 26, 51, 43, 70, 58, 88]} />',
    '<//>`;',
  ].join("\n"),
  bar: [
    'import { BarChartPlaceholder, ChartContainer } from "htm-ui/chart.js";',
    '',
    'html`',
    '  <${ChartContainer} className="min-h-[280px]">',
    '    <${BarChartPlaceholder} data=${[34, 24, 49, 42, 64, 52]} />',
    '  <//>',
    '`;',
  ].join("\n"),
  pie: [
    'import { html } from "htm/preact";',
    '',
    'html`',
    '  <div',
    '    class="size-40 rounded-full"',
    '    style="background: conic-gradient(var(--chart-1) 0 34%, var(--chart-2) 34% 58%, var(--chart-3) 58% 78%, var(--chart-4) 78% 100%)"',
    '  ></div>',
    '`;',
  ].join("\n"),
  radar: '<svg viewBox="0 0 240 200" role="img" aria-label="Radar chart">...</svg>',
  radial: '<div class="relative size-44 rounded-full" style="background: conic-gradient(var(--chart-1) 0 72%, var(--muted) 72% 100%)">...</div>',
  tooltips: '<Tooltip content={<ChartTooltipContent />} />',
};

function ChartGraphic({ kind, compact = false, period = "Last 6 months", variant = "default" }) {
  const heightClass = compact ? "min-h-[180px]" : "min-h-[280px]";
  const periodData = PERIOD_DATA[period] || PERIOD_DATA["Last 6 months"];
  if (kind === "pie") {
    const donut = variant === "donut";
    const simple = variant === "simple";
    const custom = variant === "custom";
    const background = custom ? "conic-gradient(var(--chart-2) 0 28%, var(--chart-4) 28% 51%, var(--chart-1) 51% 79%, var(--chart-3) 79% 100%)" : "conic-gradient(var(--chart-1) 0 34%, var(--chart-2) 34% 58%, var(--chart-3) 58% 78%, var(--chart-4) 78% 100%)";
    return html`<div class=${`flex ${heightClass} items-center justify-center gap-5`}><div class=${`relative size-32 rounded-full sm:size-40 ${donut ? "p-5" : ""}`} style=${{ background }}>${donut && html`<div class="size-full rounded-full bg-card"></div>`}${variant === "label" && html`<span class="absolute -right-14 top-3 text-[10px] text-muted-foreground">34%</span>`}${variant === "label" && html`<span class="absolute -left-14 bottom-5 text-[10px] text-muted-foreground">24%</span>`}</div>${!simple && html`<div class="flex flex-col gap-2 text-xs text-muted-foreground"><span>Desktop · 34%</span><span>Mobile · 24%</span><span>Tablet · 20%</span></div>`}</div>`;
  }
  if (kind === "radar") {
    const noGrid = variant === "none";
    const linesOnly = variant === "lines";
    const dots = variant === "dots" || variant === "none";
    return html`<div class=${`flex ${heightClass} items-center justify-center`}><svg viewBox="0 0 240 200" class="size-full max-w-sm" role="img" aria-label="Radar chart">${!noGrid && html`<polygon points="120,12 220,75 182,178 58,178 20,75" fill="none" stroke="var(--border)" stroke-width="1"></polygon><polygon points="120,42 184,82 160,148 80,148 56,82" fill="none" stroke="var(--border)" stroke-width="1"></polygon>`}<polygon points="120,30 195,78 170,154 69,138 52,72" fill=${linesOnly ? "none" : "var(--chart-1)"} fill-opacity=${linesOnly ? "0" : "0.28"} stroke="var(--chart-1)" stroke-width="3"></polygon>${dots && ["120,30", "195,78", "170,154", "69,138", "52,72"].map((point, index) => { const [cx, cy] = point.split(","); return html`<circle key=${index} cx=${cx} cy=${cy} r="2" fill="var(--chart-1)"></circle>`; })}</svg></div>`;
  }
  if (kind === "radial") {
    const percent = variant === "label" ? 84 : variant === "text" ? 64 : variant === "shape" ? 58 : 72;
    const stacked = variant === "stacked";
    return html`<div class=${`flex ${heightClass} items-center justify-center`}><div class=${`relative size-36 rounded-full sm:size-44 ${variant === "shape" ? "rotate-[-12deg]" : ""}`} style=${{ background: stacked ? "conic-gradient(var(--chart-1) 0 46%, var(--chart-2) 46% 78%, var(--muted) 78% 100%)" : `conic-gradient(var(--chart-1) 0 ${percent}%, var(--muted) ${percent}% 100%)` }}>${variant === "grid" && html`<div class="absolute inset-3 rounded-full border border-dashed border-muted-foreground/40"></div>`}<div class="absolute inset-5 flex flex-col items-center justify-center rounded-full bg-card text-2xl font-semibold">${variant === "text" ? "200" : `${percent}%`}${variant === "text" && html`<span class="text-xs font-normal text-muted-foreground">Visitors</span>`}</div></div></div>`;
  }
  if (kind === "tooltips") {
    const values = [38, 46, 28, 42, 58, 51];
    const showIndicator = variant === "line";
    const showLabel = variant !== "nolabel";
    const tooltipLabel = variant === "custom" ? "Activities" : variant === "formatter" ? "Thu · 420" : "Running   380";
    return html`<div class=${`relative ${heightClass} overflow-hidden p-4`}><div class="absolute inset-x-8 bottom-8 top-8 flex items-end gap-3">${values.map((value, index) => html`<div key=${index} class="flex h-full min-w-0 flex-1 items-end"><div class="w-full rounded-t-md" style=${{ height: `${(value / 60) * 100}%`, backgroundColor: "var(--chart-1)" }}></div></div>`)}</div><div class="absolute inset-x-8 bottom-2 flex justify-between text-[10px] text-muted-foreground"><span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span></div>${showIndicator && html`<div class="absolute bottom-8 left-1/2 top-8 border-l border-dashed border-primary/50"></div>`}${showLabel && html`<div class="absolute left-1/2 top-6 rounded-md border bg-popover px-3 py-2 text-xs shadow-sm"><div class="font-medium">${tooltipLabel}</div><div class="text-muted-foreground">Swimming&nbsp;&nbsp;420</div></div>`}</div>`;
  }
  if (kind === "bar") {
    const color = variant === "custom" ? "var(--chart-3)" : variant === "mixed" ? "var(--chart-2)" : "var(--chart-1)";
    return html`<${ChartContainer} className=${heightClass}><${BarChartPlaceholder} data=${variant === "horizontal" ? periodData.bar.slice(0, 6).reverse() : periodData.bar} labels=${periodData.labels} color=${color} /><//>`;
  }
  const isArea = kind === "area";
  const fill = isArea || variant === "gradient" || variant === "multiple";
  const color = variant === "gradient" ? "var(--chart-1)" : variant === "multiple" ? "var(--chart-3)" : "var(--chart-2)";
  return html`<${ChartContainer} className=${heightClass}><${LineChartPlaceholder} fill=${fill} curve=${variant === "step" ? "step" : "linear"} showDots=${variant !== "linear"} data=${periodData.line} labels=${periodData.labels} color=${color} /><//>`;
}

function ChartCard({ kind, title, description, variant = "default", featured = false }) {
  const [period, setPeriod] = useState("Last 3 months");
  const [showCode, setShowCode] = useState(false);
  const code = CHART_CODE[kind] || CHART_CODE.line;
  return html`
    <div class="flex min-w-0 flex-col gap-3">
      <${Tabs}
        value=${showCode ? "code" : "preview"}
        onValueChange=${(value) => setShowCode(value === "code")}
        className="contents"
      >
        <${TabsList} className="h-8 rounded-md p-0.5" aria-label=${`${title} view`}>
          <${TabsTrigger} className="h-7 gap-1 px-1.5 py-0.5 text-xs" value="preview"><${Icon} icon="lucide:eye" size=${12} />Preview<//>
          <${TabsTrigger} className="h-7 gap-1 px-1.5 py-0.5 text-xs" value="code"><${Icon} icon="lucide:code-2" size=${12} />Code<//>
        <//>
      <//>
      ${showCode ? html`
        <div class="min-h-[260px] overflow-auto rounded-xl border bg-muted/20 p-4">
          <pre class="whitespace-pre-wrap font-mono text-xs leading-6 text-foreground"><code>${code}</code></pre>
        </div>
      ` : html`
        <${Card} className="h-full overflow-hidden">
          <${CardHeader} className="gap-1 border-b"><${CardTitle} className="text-base">${title}${featured ? " · Interactive" : ""}<//><${CardDescription}>${description || `Showing total visitors for the ${featured ? period.toLowerCase() : "last 6 months"}`}<//>${featured && html`
            <${DropdownMenu}>
              <${DropdownMenuTrigger} variant="outline" size="sm" aria-label="Select chart period">${period}<${Icon} icon="lucide:chevron-down" size=${14} /><//>
              <${DropdownMenuContent} align="start">
                ${PERIOD_OPTIONS.map((option) => html`
                  <${DropdownMenuItem}
                    key=${option}
                    aria-pressed=${period === option ? "true" : "false"}
                    onClick=${(event) => { setPeriod(option); event.currentTarget.closest("details")?.removeAttribute("open"); }}
                  >
                    ${option}
                  <//>
                `)}
              <//>
            <//>
          `}<//>
          <${CardContent} className="p-4"><${ChartGraphic} kind=${kind} period=${featured ? period : "Last 6 months"} variant=${variant} compact=${!featured} />${!featured && html`<p class="mt-3 text-sm font-medium">Trending up by 5.2% this month <${Icon} icon="lucide:trending-up" size=${14} /><//>`}<//>
        <//>
      `}
    </div>
  `;
}

export function ChartsPage({ slug = "area" }) {
  const title = CHARTS[slug] || CHARTS.area;
  const kind = slug === "area" ? "area" : slug === "bar" ? "bar" : slug === "pie" ? "pie" : slug === "radar" ? "radar" : slug === "radial" ? "radial" : slug === "tooltips" ? "tooltips" : "line";
  const variations = CHART_VARIATIONS[kind] || CHART_VARIATIONS.line;
  return html`
    <div class="flex-1 overflow-y-auto">
      <div class="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-8 sm:px-8 lg:gap-12 lg:py-14">
        <header class="flex flex-col items-center gap-5 text-center">
          <${Badge} variant="secondary"><${Icon} icon="lucide:sparkles" size=${14} /> Preact + htm is now available<//>
          <h1 class="text-4xl font-bold tracking-tight sm:text-6xl">Beautiful Charts & Graphs</h1>
          <p class="max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg">A collection of ready-to-use chart components built for the browser. From basic charts to rich data displays, copy and paste into your apps.</p>
        </header>
        <nav class="flex justify-center gap-5 overflow-x-auto border-b pb-2 text-sm" aria-label="Chart categories">
          ${CHART_NAV_ITEMS.map((item) => {
            const itemSlug = item.url.split("/").pop();
            const active = itemSlug === slug;
            return html`<a key=${itemSlug} href=${withDocsBase(`/charts/${itemSlug}`)} aria-current=${active ? "page" : undefined} class=${`shrink-0 rounded-md px-2 py-2 transition-colors ${active ? "font-medium text-foreground" : "text-muted-foreground hover:bg-accent hover:text-foreground"}`}>${item.title}</a>`;
          })}
        </nav>
        <div id="chart-gallery" class="grid min-w-0 gap-6 md:grid-cols-2 xl:grid-cols-3">
          ${variations.map(([variationTitle, variant, description], index) => html`<${ChartCard} key=${variant} kind=${kind} title=${variationTitle} description=${description} variant=${variant} featured=${index === 0} />`)}
        </div>
      </div>
    </div>
  `;
}
