import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const themeCss = readFileSync(resolve(root, "packages/ui/theme.css"), "utf8");
const appFiles = ["apps/docs/index.html", "apps/site/index.html", "apps/todo/index.html"];

function selectorBlock(source, selector) {
  const start = source.indexOf(`${selector} {`);
  if (start < 0) throw new Error(`Missing ${selector} block`);
  const openingBrace = source.indexOf("{", start);
  let depth = 0;
  for (let index = openingBrace; index < source.length; index += 1) {
    if (source[index] === "{") depth += 1;
    if (source[index] === "}") depth -= 1;
    if (depth === 0) return source.slice(openingBrace + 1, index);
  }
  throw new Error(`Unclosed ${selector} block`);
}

function variables(block) {
  return new Map([...block.matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)].map((match) => [match[1], match[2].trim()]));
}

const light = variables(selectorBlock(themeCss, ":root"));
const dark = variables(selectorBlock(themeCss, ".dark"));
const required = [
  "radius", "background", "foreground", "card", "card-foreground", "popover", "popover-foreground",
  "primary", "primary-foreground", "secondary", "secondary-foreground", "muted", "muted-foreground",
  "accent", "accent-foreground", "destructive", "destructive-foreground", "border", "input", "ring",
  "chart-1", "chart-2", "chart-3", "chart-4", "chart-5", "sidebar", "sidebar-foreground",
  "sidebar-primary", "sidebar-primary-foreground", "sidebar-accent", "sidebar-accent-foreground",
  "sidebar-border", "sidebar-ring",
];

const problems = [];
for (const token of required) {
  if (!light.has(token)) problems.push(`theme.css :root is missing --${token}`);
  if (token !== "radius" && !dark.has(token)) problems.push(`theme.css .dark is missing --${token}`);
}
for (const token of light.keys()) {
  if (token !== "radius" && !dark.has(token)) problems.push(`theme.css .dark does not mirror --${token}`);
}
for (const token of dark.keys()) {
  if (!light.has(token)) problems.push(`theme.css :root does not mirror --${token}`);
}

for (const appFile of appFiles) {
  const source = readFileSync(resolve(root, appFile), "utf8");
  for (const token of required.filter((name) => name !== "radius")) {
    if (!source.includes(`--color-${token}: var(--${token})`)) {
      problems.push(`${appFile} does not map --${token}`);
    }
  }
  for (const radius of ["sm", "md", "lg", "xl"]) {
    if (!source.includes(`--radius-${radius}:`)) problems.push(`${appFile} does not map --radius-${radius}`);
  }
}

if (problems.length) {
  console.error(problems.map((problem) => `✗ ${problem}`).join("\n"));
  process.exit(1);
}

console.log(`✓ Theme contract valid — ${required.length} tokens across light, dark, and ${appFiles.length} app mappings.`);
