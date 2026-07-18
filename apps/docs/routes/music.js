// Demo inspired by https://ui.shadcn.com/examples/music
// Showcases: album cards, tabs (visual), and tooltip.

import { html } from "htm/preact";
import { Button } from "htm-ui/button.js";
import { Icon } from "htm-ui/icon.js";
import { ScrollArea } from "htm-ui/scroll-area.js";
import { Separator } from "htm-ui/separator.js";
import { TabsList, TabsTrigger } from "htm-ui/tabs.js";
import { Tooltip } from "htm-ui/tooltip.js";

const ALBUMS = [
  { title: "React Rendezvous", artist: "Ethan Byte", color: "from-red-500 to-orange-500" },
  { title: "Async Awakenings", artist: "Nina Netcode", color: "from-purple-500 to-pink-500" },
  { title: "The Art of Reusability", artist: "Lena Logic", color: "from-blue-500 to-cyan-500" },
  { title: "Stateful Symphony", artist: "Beth Binary", color: "from-emerald-500 to-teal-500" },
  { title: "Thinking Components", artist: "Lena Logic", color: "from-amber-500 to-yellow-500" },
  { title: "Functional Fury", artist: "Beth Binary", color: "from-fuchsia-500 to-rose-500" },
];

function AlbumCard({ album }) {
  return html`
    <div class="flex flex-col gap-3">
      <${Tooltip} content="Play preview" side="top">
        <div
          class=${`relative aspect-square w-full rounded-md overflow-hidden bg-gradient-to-br ${album.color} shadow-md cursor-pointer group`}
        >
          <div class="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
            <${Icon} icon="lucide:play" size=${32} className="text-white opacity-0 group-hover:opacity-100" />
          </div>
        </div>
      <//>
      <div>
        <p class="text-sm font-medium leading-none truncate">${album.title}</p>
        <p class="text-xs text-muted-foreground mt-1 truncate">${album.artist}</p>
      </div>
    </div>
  `;
}

export function MusicPage() {
  return html`
    <${ScrollArea} className="flex h-full w-full flex-1 flex-col gap-6 p-6">
        <div class="flex flex-col gap-3 @sm:flex-row @sm:items-center @sm:justify-between">
          <${TabsList}>
            <${TabsTrigger} active=${true}>Music<//>
            <${TabsTrigger}>Podcasts<//>
            <${TabsTrigger}>Live<//>
          <//>
          <${Button} size="sm">
            <${Icon} icon="lucide:plus-circle" size=${14} />
            Add music
          <//>
        </div>

        <div>
          <h2 class="text-2xl font-bold tracking-tight">Listen Now</h2>
          <p class="text-muted-foreground text-sm mt-1">Top picks for you. Updated daily.</p>
        </div>

        <div class="grid grid-cols-1 gap-4 @sm:grid-cols-2 @2xl:grid-cols-3 @3xl:grid-cols-4">
          ${ALBUMS.map((album) => html`<${AlbumCard} key=${album.title} album=${album} />`)}
        </div>

        <${Separator} />

        <div>
          <h2 class="text-xl font-semibold tracking-tight">Made for You</h2>
          <p class="text-muted-foreground text-sm mt-1">Your personal playlists. Updated daily.</p>
        </div>

        <div class="grid grid-cols-1 gap-4 @sm:grid-cols-2 @2xl:grid-cols-3 @3xl:grid-cols-4">
          ${ALBUMS.slice(0, 4).map((album) => html`<${AlbumCard} key=${album.title} album=${album} />`)}
        </div>
    <//>
  `;
}
