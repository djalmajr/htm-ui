// HTM UI/typography — semantic text primitives using the documentation styles.
import { html } from "htm/preact";
import { cn } from "./lib/utils.js";

export function Typography({ as = "p", className = "", children, ...props }) {
  const Tag = as;
  return html`<${Tag} data-slot="typography" class=${cn(className)} ...${props}>${children}<//>`;
}

export function TypographyH1({ className = "", children, ...props }) {
  return html`<h1 data-slot="typography-h1" class=${cn("scroll-m-20 text-4xl font-extrabold tracking-tight text-balance", className)} ...${props}>${children}</h1>`;
}
export function TypographyH2({ className = "", children, ...props }) {
  return html`<h2 data-slot="typography-h2" class=${cn("scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0", className)} ...${props}>${children}</h2>`;
}
export function TypographyH3({ className = "", children, ...props }) {
  return html`<h3 data-slot="typography-h3" class=${cn("scroll-m-20 text-2xl font-semibold tracking-tight", className)} ...${props}>${children}</h3>`;
}
export function TypographyH4({ className = "", children, ...props }) {
  return html`<h4 data-slot="typography-h4" class=${cn("scroll-m-20 text-xl font-semibold tracking-tight", className)} ...${props}>${children}</h4>`;
}
export function TypographyP({ className = "", children, ...props }) {
  return html`<p data-slot="typography-p" class=${cn("leading-7 [&:not(:first-child)]:mt-6", className)} ...${props}>${children}</p>`;
}
export function TypographyBlockquote({ className = "", children, ...props }) {
  return html`<blockquote data-slot="typography-blockquote" class=${cn("mt-6 border-l-2 pl-6 italic", className)} ...${props}>${children}</blockquote>`;
}
export function TypographyList({ className = "", children, ...props }) {
  return html`<ul data-slot="typography-list" class=${cn("my-6 ml-6 list-disc [&>li]:mt-2", className)} ...${props}>${children}</ul>`;
}
export function TypographyInlineCode({ className = "", children, ...props }) {
  return html`<code data-slot="typography-inline-code" class=${cn("relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold", className)} ...${props}>${children}</code>`;
}
export function TypographyLead({ className = "", children, ...props }) {
  return html`<p data-slot="typography-lead" class=${cn("text-xl text-muted-foreground", className)} ...${props}>${children}</p>`;
}
export function TypographyLarge({ className = "", children, ...props }) {
  return html`<div data-slot="typography-large" class=${cn("text-lg font-semibold", className)} ...${props}>${children}</div>`;
}
export function TypographySmall({ className = "", children, ...props }) {
  return html`<small data-slot="typography-small" class=${cn("text-sm leading-none font-medium", className)} ...${props}>${children}</small>`;
}
export function TypographyMuted({ className = "", children, ...props }) {
  return html`<p data-slot="typography-muted" class=${cn("text-sm text-muted-foreground", className)} ...${props}>${children}</p>`;
}
