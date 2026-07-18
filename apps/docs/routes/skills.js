import { html } from "htm/preact";
import { Alert, AlertDescription, AlertTitle } from "htm-ui/alert.js";
import { Badge } from "htm-ui/badge.js";
import { Button } from "htm-ui/button.js";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "htm-ui/card.js";
import { Icon } from "htm-ui/icon.js";
import { Separator } from "htm-ui/separator.js";

function CodeBlock({ children }) {
  return html`
    <div class="code-theme-github relative rounded-lg border p-4">
      <pre class="overflow-x-auto font-mono text-sm"><code>${children}</code></pre>
    </div>
  `;
}

const INSTALL = `bunx skills add djalmajr/skills --skill htm-ui`;

const INSPECT = `node ~/.agents/skills/htm-ui/scripts/htm-ui-info.mjs .`;

const REQUEST = `Use HTM UI to build a functional settings panel.
Inspect the current importmap first, compose existing components,
and validate the interactions in light, dark, and mobile layouts.`;

const CAPABILITIES = [
  ["Project-aware", "Inspects importmaps, runtime dependencies, stylesheets, theme mapping, and existing per-file imports."],
  ["API-grounded", "Reads the live docs and real module exports instead of inferring the React shadcn API."],
  ["Interaction-focused", "Treats keyboard behavior, outside-click dismissal, collision positioning, scroll ownership, and responsive states as completion gates."],
  ["Migration-ready", "Moves copied component catalogs to HTM UI modules and flags the unpublished npm CDN mapping."],
];

export function SkillsPage() {
  return html`
    <div class="flex-1 overflow-y-auto">
      <article class="mx-auto flex max-w-4xl flex-col gap-10 p-8">
        <header class="flex flex-col gap-3">
          <${Badge} variant="secondary" className="w-fit">
            Agent Skill
          <//>
          <h1 class="text-3xl font-bold tracking-tight">
            HTM UI skill
          </h1>
          <p class="max-w-3xl text-muted-foreground">
            Give coding agents project context, component-selection rules, theming guidance, and browser validation checks for HTM UI interfaces.
          </p>
        </header>
        <section class="flex flex-col gap-4">
          <div>
            <h2 class="text-xl font-semibold tracking-tight">
              Install from the official skills repository
            </h2>
            <p class="mt-1 text-sm text-muted-foreground">
              The portable skill works with Codex, Claude Code, OpenCode, and other skills.sh-compatible agents.
            </p>
          </div>
          <${CodeBlock}>
            ${INSTALL}
          <//>
          <a href="https://github.com/djalmajr/skills/tree/main/skills/htm-ui" target="_blank" rel="noreferrer" class="w-fit">
            <${Button} variant="outline">
              <${Icon} icon="lucide:github" size=${16} />
              View skill source
            <//>
          </a>
        </section>
        <${Separator} />
        <section class="flex flex-col gap-4">
          <div>
            <h2 class="text-xl font-semibold tracking-tight">
              Context before code
            </h2>
            <p class="mt-1 text-sm text-muted-foreground">
              The bundled inspector reports the actual project mode and wiring as JSON before the agent proposes imports or edits.
            </p>
          </div>
          <${CodeBlock}>
            ${INSPECT}
          <//>
          <div class="grid gap-4 md:grid-cols-2">
            ${CAPABILITIES.map(([title, description]) => html`
              <${Card} key=${title}>
                <${CardHeader}>
                  <${CardTitle}>
                    ${title}
                  <//>
                  <${CardDescription}>
                    ${description}
                  <//>
                <//>
              <//>
            `)}
          </div>
        </section>
        <section class="flex flex-col gap-4">
          <div>
            <h2 class="text-xl font-semibold tracking-tight">
              Example request
            </h2>
            <p class="mt-1 text-sm text-muted-foreground">
              Mention HTM UI explicitly or work inside a project already using its importmap.
            </p>
          </div>
          <${CodeBlock}>
            ${REQUEST}
          <//>
        </section>
        <${Alert}>
          <${Icon} icon="lucide:package-search" size=${18} />
          <${AlertTitle}>
            Public modules, not an imaginary npm release
          <//>
          <${AlertDescription}>
            The skill maps HTM UI directly from GitHub through jsDelivr, without requiring an npm package. Use <code>@main</code> for prototypes and pin a tag or commit for production.
          <//>
        <//>
      </article>
    </div>
  `;
}
