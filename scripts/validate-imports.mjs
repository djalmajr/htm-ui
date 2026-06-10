#!/usr/bin/env bun
// Buildless import-graph validator.
// For every JS module under packages/ui and apps/**, checks that each named
// import resolves to an actual (transitive) export of the target module.
// Resolves "shadcn-htm/x.js" via importmap convention, relative paths, and
// `export *` re-export chains. Bare CDN specifiers (htm/preact, preact*, clsx,
// tailwind-merge, preact-iso) are treated as external and skipped.
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { dirname, resolve, join } from "node:path";

const ROOT = resolve(import.meta.dir, "..");
const UI_DIR = join(ROOT, "packages/ui");
const EXTERNAL = [/^htm\/preact$/, /^preact(\/.*)?$/, /^clsx$/, /^tailwind-merge$/, /^preact-iso$/];

const isExternal = (spec) => EXTERNAL.some((re) => re.test(spec));

function listJs(dir) {
  const out = [];
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...listJs(p));
    else if (e.name.endsWith(".js")) out.push(p);
  }
  return out;
}

// Resolve a module specifier (from `fromFile`) to an absolute file path, or null if external/unresolvable.
function resolveSpec(spec, fromFile) {
  if (isExternal(spec)) return null;
  if (spec === "shadcn-htm") return join(UI_DIR, "index.js");
  if (spec.startsWith("shadcn-htm/")) return join(UI_DIR, spec.slice("shadcn-htm/".length));
  if (spec.startsWith("./") || spec.startsWith("../")) return resolve(dirname(fromFile), spec);
  return null; // unknown bare specifier
}

const exportCache = new Map();

function getExports(file, seen = new Set()) {
  if (exportCache.has(file)) return exportCache.get(file);
  if (seen.has(file)) return new Set();
  seen.add(file);
  if (!existsSync(file)) return new Set();
  const src = readFileSync(file, "utf8");
  const names = new Set();

  for (const m of src.matchAll(/export\s+(?:async\s+)?function\s+([A-Za-z0-9_$]+)/g)) names.add(m[1]);
  for (const m of src.matchAll(/export\s+(?:const|let|var|class)\s+([A-Za-z0-9_$]+)/g)) names.add(m[1]);
  if (/export\s+default\b/.test(src)) names.add("default");

  // export { a, b as c } [from "..."]
  for (const m of src.matchAll(/export\s*\{([^}]*)\}\s*(?:from\s*["']([^"']+)["'])?/g)) {
    for (const part of m[1].split(",")) {
      const seg = part.trim();
      if (!seg) continue;
      const asMatch = seg.match(/\bas\s+([A-Za-z0-9_$]+)$/);
      names.add(asMatch ? asMatch[1] : seg.split(/\s+/)[0]);
    }
  }
  // export * from "./x.js"  → splice in target exports
  for (const m of src.matchAll(/export\s*\*\s*from\s*["']([^"']+)["']/g)) {
    const target = resolveSpec(m[1], file);
    if (target) for (const n of getExports(target, seen)) names.add(n);
  }
  exportCache.set(file, names);
  return names;
}

// Parse the named/default imports a file requires from each specifier.
function getImports(file) {
  const src = readFileSync(file, "utf8");
  const reqs = []; // { spec, names: [] }
  // Anchor at line start so import-example snippets shown inside <code>/template
  // literals (mid-line) are not mistaken for real import statements.
  const importRe = /^[ \t]*import\s+([^;'"]*?)\s+from\s*["']([^"']+)["']/gm;
  for (const m of src.matchAll(importRe)) {
    const clause = m[1].trim();
    const spec = m[2];
    const names = [];
    const brace = clause.match(/\{([^}]*)\}/);
    if (brace) {
      for (const part of brace[1].split(",")) {
        const seg = part.trim();
        if (!seg) continue;
        const name = seg.split(/\s+as\s+/)[0].trim(); // imported (original) name
        if (!/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(name)) continue; // skip snippet noise like "..."
        names.push(name);
      }
    }
    // default import: leading identifier before any { or *
    const head = clause.replace(/\{[^}]*\}/g, "").replace(/\*\s*as\s+[A-Za-z0-9_$]+/g, "").replace(/,/g, "").trim();
    if (head && !head.startsWith("*")) names.push("default");
    if (/\*\s*as\s+/.test(clause)) names.push("*");
    reqs.push({ spec, names });
  }
  return reqs;
}

const files = [...listJs(UI_DIR), ...listJs(join(ROOT, "apps"))];
let errors = 0;
let checked = 0;

for (const file of files) {
  for (const { spec, names } of getImports(file)) {
    const target = resolveSpec(spec, file);
    if (target === null) continue; // external
    const rel = file.replace(ROOT + "/", "");
    if (!existsSync(target)) {
      console.log(`✗ ${rel}: cannot resolve "${spec}" -> ${target.replace(ROOT + "/", "")}`);
      errors++;
      continue;
    }
    if (names.includes("*")) { checked++; continue; }
    const exp = getExports(target);
    for (const n of names) {
      checked++;
      if (n === "default") continue; // can't reliably detect every default; skip
      if (!exp.has(n)) {
        console.log(`✗ ${rel}: "${n}" not exported by ${target.replace(ROOT + "/", "")}`);
        errors++;
      }
    }
  }
}

console.log(`\n${errors === 0 ? "✓ OK" : "✗ FAIL"} — ${checked} named imports checked across ${files.length} files, ${errors} problem(s).`);
process.exit(errors === 0 ? 0 : 1);
