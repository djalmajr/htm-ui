// HTM UI/chart — dependency-free chart primitives for the buildless port.
import { html } from "htm/preact";
import { cn } from "./lib/utils.js";

const DEFAULT_LABELS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function valuesOf(data) {
  return data.map((entry) => (typeof entry === "object" ? Number(entry.value ?? entry.amount ?? 0) : Number(entry))).map((value) => (Number.isFinite(value) ? value : 0));
}

function labelsOf(data, labels) {
  return labels?.length ? labels : data.map((entry, index) => (typeof entry === "object" && entry.label ? entry.label : DEFAULT_LABELS[index] ?? `${index + 1}`));
}

function scaleFor(values) {
  const max = Math.max(...values, 1);
  return Math.ceil(max / 4) * 4;
}

function Grid({ className = "" }) {
  return html`
    <div aria-hidden="true" class=${cn("pointer-events-none absolute inset-x-10 top-3 bottom-8 grid grid-rows-5", className)}>
      ${[0, 1, 2, 3, 4].map((line) => html`<div key=${line} class="border-t border-border/60"></div>`)}
    </div>
  `;
}

export function ChartContainer({ className = "", children, ...props }) {
  return html`
    <div data-slot="chart-container" role="img" class=${cn("relative min-h-[220px] w-full aspect-video", className)} ...${props}>
      ${children}
    </div>
  `;
}

export function BarChartPlaceholder({ data = [], labels, className = "", color = "var(--chart-1)" }) {
  const values = valuesOf(data);
  if (!values.length) return null;
  const chartLabels = labelsOf(data, labels);
  const max = scaleFor(values);
  const ticks = [max, Math.round(max * 0.75), Math.round(max * 0.5), Math.round(max * 0.25), 0];
  return html`
    <div data-slot="bar-chart" aria-label="Bar chart" class=${cn("relative h-full min-h-[220px] w-full", className)}>
      <${Grid} />
      <div aria-hidden="true" class="absolute left-0 top-3 bottom-8 flex w-8 flex-col justify-between text-right text-[10px] leading-none text-muted-foreground">
        ${ticks.map((tick) => html`<span key=${tick}>${tick}</span>`)}
      </div>
      <div class="absolute inset-x-10 top-3 bottom-8 flex items-end gap-2">
        ${values.map((value, index) => html`
          <div key=${index} class="flex h-full min-w-0 flex-1 items-end justify-center">
            <div data-slot="chart-bar" role="img" aria-label=${`${chartLabels[index]}: ${value}`} title=${`${chartLabels[index]}: ${value}`} class="w-full max-w-10 rounded-t-sm transition-[height,opacity] hover:opacity-80" style=${{ height: `${Math.max((value / max) * 100, 2)}%`, backgroundColor: color }}></div>
          </div>
        `)}
      </div>
      <div class="absolute inset-x-10 bottom-0 flex gap-2 text-[10px] text-muted-foreground">
        ${chartLabels.map((label, index) => html`<span key=${index} class="min-w-0 flex-1 truncate text-center" title=${label}>${label}</span>`)}
      </div>
    </div>
  `;
}

export function LineChartPlaceholder({ data = [], labels, className = "", color = "var(--chart-2)", fill = true, curve = "linear", showDots = true, dotRadius = 0.65 }) {
  const values = valuesOf(data);
  if (!values.length) return null;
  const chartLabels = labelsOf(data, labels);
  const max = scaleFor(values);
  const linePoints = values.map((value, index) => [values.length === 1 ? 50 : (index / (values.length - 1)) * 100, 100 - (value / max) * 100]);
  const points = (curve === "step" && linePoints.length > 1 ? linePoints.flatMap(([x, y], index) => {
    if (index === 0) return [[x, y]];
    const previous = linePoints[index - 1];
    return [[x, previous[1]], [x, y]];
  }) : linePoints).map(([x, y]) => `${x},${y}`).join(" ");
  const area = `0,100 ${points} 100,100`;
  const ticks = [max, Math.round(max * 0.75), Math.round(max * 0.5), Math.round(max * 0.25), 0];
  return html`
    <div data-slot="line-chart" aria-label="Line chart" class=${cn("relative h-full min-h-[220px] w-full", className)}>
      <${Grid} />
      <div aria-hidden="true" class="absolute left-0 top-3 bottom-8 flex w-8 flex-col justify-between text-right text-[10px] leading-none text-muted-foreground">
        ${ticks.map((tick) => html`<span key=${tick}>${tick}</span>`)}
      </div>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="absolute inset-x-10 top-3 bottom-8 overflow-visible" style=${{ width: "calc(100% - 5rem)", height: "calc(100% - 2.75rem)" }} role="presentation">
        ${fill && html`<polygon points=${area} fill=${color} fill-opacity="0.12"></polygon>`}
        <polyline fill="none" stroke=${color} stroke-width="2.5" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round" points=${points}></polyline>
        ${showDots && values.map((value, index) => {
          const x = values.length === 1 ? 50 : (index / (values.length - 1)) * 100;
          const y = 100 - (value / max) * 100;
          return html`<circle key=${index} cx=${x} cy=${y} r=${dotRadius} fill=${color}><title>${chartLabels[index]}: ${value}</title></circle>`;
        })}
      </svg>
      <div class="absolute inset-x-10 bottom-0 flex gap-2 text-[10px] text-muted-foreground">
        ${chartLabels.map((label, index) => html`<span key=${index} class="min-w-0 flex-1 truncate text-center" title=${label}>${label}</span>`)}
      </div>
    </div>
  `;
}
