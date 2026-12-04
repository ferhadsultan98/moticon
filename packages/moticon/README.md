![moticon — icons that move with intent](https://raw.githubusercontent.com/ferhadsultan98/moticon/main/github-readme.png)

# @moticon/react

[![npm version](https://img.shields.io/npm/v/@moticon/react?color=3dff9e)](https://www.npmjs.com/package/@moticon/react)
[![bundle size](https://img.shields.io/bundlephobia/minzip/@moticon/react?color=3dff9e)](https://bundlephobia.com/package/@moticon/react)
[![license](https://img.shields.io/npm/l/@moticon/react?color=3dff9e)](https://github.com/ferhadsultan98/moticon/blob/main/packages/moticon/LICENSE)

415 animated React icons, each modeling a real physical mechanic — swing,
drip, unfurl, snap — instead of a generic scale/opacity tween applied to
every icon, and the same set in 3D. Built on [motion](https://motion.dev)
(Framer Motion) and [three.js](https://threejs.org).

Full catalog, live previews, and the copy-paste code for every icon:
**[moticon-web.vercel.app](https://moticon-web.vercel.app/)** ·
source on [GitHub](https://github.com/ferhadsultan98/moticon)

## Why

Most icon animation packages give every icon the same tween — scale up on
hover, fade in on tap. moticon doesn't. Each icon has its own hand-built
motion spec that matches what the object actually does:

- 🔔 `Bell` **rings**
- ❤️ `Heart` **beats**
- ⭐ `Star` **sparkles**
- 📥 `Inbox` **receives**
- 🔋 `BatteryCharging` **charges**
- ✂️ `Scissors` **snaps**

Fully typed, tree-shakeable, zero runtime CSS, `"use client"` baked into
every icon so it drops straight into a Next.js App Router server component.

## Install

```bash
npm install @moticon/react motion
```

`motion` is a peer dependency — install it alongside `@moticon/react`.

## Usage

```tsx
import { Bell } from "@moticon/react";

export function Notification() {
  return (
    <button>
      <Bell size={20} /> Notifications
    </button>
  );
}
```

## When icons move

An icon plays when someone points at, focuses or taps the control it sits in. Put a `Bell` inside a button and hovering anywhere on the button rings it; tabbing to the button with the keyboard does too. On touch screens a tap plays it.

The motion is short and lively. Each move winds up a little, overshoots and settles, and the parts of an icon move a beat apart, the way a bell's clapper lags behind the bell. Most icons play once and land back where they started, even if the pointer leaves halfway. A few (arrows, chevrons, toggles) lean into a pose while hovered, with a small bounce, and settle back when the pointer leaves. Pose timing follows Material 3's expressive fast spatial spring.

The control that triggers an icon is the nearest `a[href]`, `button`, `label`, `summary`, element with a button-like `role` (button, link, menu item, tab, option, switch, checkbox, radio), or any element you mark with `data-moticon-trigger`. Without one, the icon reacts to itself.

When the system asks for reduced motion, icons stay still.

## Props

Every icon accepts the same props, plus any SVG attribute:

```ts
interface MoticonIconProps {
  size?: number | string;        // default: 24
  color?: string;                // default: "currentColor"
  strokeWidth?: number | string; // default: 2
  trigger?: "auto" | "self" | "none"; // default: "auto" (see above)
  animate?: boolean;             // play while true, whatever the pointer does
  loop?: boolean;                // keep repeating while active
  speed?: number;                // 2 = twice as fast, default 1
  value?: number;                // 0..1 level on Wifi, Signal, Volume2, Battery, BatteryFull, Gauge
  playOnView?: boolean | "always"; // play when it scrolls into view
  className?: string;
}
```

`trigger="self"` listens to the icon only. `trigger="none"` never plays on its own, which suits icons you drive from state:

```tsx
<RefreshCw trigger="none" animate={isSyncing} loop />
```

## Playing from code

A ref gives you `start()` and `stop()`:

```tsx
import { useRef } from "react";
import { Check, type MoticonHandle } from "@moticon/react";

export function SaveButton({ onSave }: { onSave: () => Promise<void> }) {
  const check = useRef<MoticonHandle>(null);
  return (
    <button
      onClick={async () => {
        await onSave();
        check.current?.start();
        check.current?.stop();
      }}
    >
      <Check ref={check} trigger="none" /> Save
    </button>
  );
}
```

`stop()` lets a one-shot motion finish; a held pose settles back to rest.

Icons are hidden from screen readers (`aria-hidden`) unless you give them an `aria-label`, `aria-labelledby` or `role`.

## Toggle icons

Thirty icons, all named `…Toggle`, switch between two states and follow your
state rather than the pointer: `MenuToggle`, `PlayToggle`, `ThemeToggle`,
`SidebarToggle`, `FullscreenToggle`, `ViewToggle`, `HeartToggle` and the rest.
`animate` moves one into its second state and keeps it there.

```tsx
<button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
  <MenuToggle animate={open} />
</button>
```

## Scenes

Animated illustrations for empty, success and error states, built from the
icons, in their own entry:

```tsx
import { SceneEmptyInbox } from "@moticon/react/scenes";

<SceneEmptyInbox size={160} accent="#18c37a" />
```

`SceneEmptyInbox`, `SceneNoResults`, `SceneSuccess`, `SceneError`,
`SceneOffline`, `SceneUploading`, `SceneEmptyCart`, `SceneNoNotifications`,
`SceneEmptyFolder`, `SceneNoMessages`, `SceneSent`, `SceneLocked` and
`SceneWelcome`. Props: `size`, `color`, `accent`, `autoPlay`,
`replayOnHover`; a ref gives you `play()`.

## Loaders and reactions

Loaders (the `Loaders` category: spinners, typing dots, an equalizer, a
radar, sync and transfer arrows) repeat without a seam.

```tsx
<LoaderCircle animate={isLoading} loop trigger="none" />
```

Reactions (the `Reactions` category: `HeartBurst`, `PartyPopper`, `BellDot`,
faces, `Crown`, `CheckCheck` and more) play once.

## Showing a level

Wifi, Signal, Volume2, BatteryFull, Battery and Gauge take a `value` from 0 to 1, the way a phone shows signal and charge. Unlit parts dim and changes glide into place:

```tsx
<Wifi value={0.4} />           // one of three arcs lit
<Battery value={charge / 100} /> // fills from the left
<Gauge value={0.75} />         // turns the needle
```

## Playing on scroll

`playOnView` plays an icon once when 60% of it is on screen; `playOnView="always"` plays it every time it comes back.

```tsx
<Sparkles playOnView />
```

## 3D icons

Every icon also comes as a glossy, lit 3D shape with the same motion, from `@moticon/react/3d`. The 3D set draws with [three.js](https://threejs.org), so install it too:

```bash
npm install @moticon/react motion three
```

Import a 3D icon by the same name as the flat one:

```tsx
import { Bell } from "@moticon/react/3d";

export function EmptyInbox() {
  return (
    <button>
      <Bell size={120} /> Turn on notifications
    </button>
  );
}
```

A 3D icon plays from the control around it, like the flat ones, and turns toward the pointer while it is hovered. The flat icons never load three.js; only code that imports from `@moticon/react/3d` does, and every 3D icon on a page shares one WebGL renderer.

```ts
interface Moticon3DProps {
  size?: number | string;             // default: 96
  color?: string;                     // main color, default: the icon's own
  accent?: string;                    // its smallest part, like a bell's clapper
  speed?: number;                     // 2 = twice as fast, default: 1
  trigger?: "auto" | "self" | "none"; // default: "auto"
  animate?: boolean;                  // play and hold a pose while true
  playOnView?: boolean | "always";    // play when scrolled into view
  poster?: string;                    // image shown until the shape is drawn
  onReady?: () => void;               // the shape has been drawn
}
```

A ref gives you `start()`, `stop()`, `snapshot(size)` and `glb()`. To export without rendering a component:

```ts
import { Bell, render3DImage, export3DModel } from "@moticon/react/3d";

const png = render3DImage(Bell, { size: 1024 });     // transparent PNG data URL
const glb = await export3DModel(Bell, { color: "#ffb21f" }); // binary glTF, about one unit tall
```

## Next.js

Every icon already ships with its own `"use client"` directive, so they work as-is inside Next.js App Router server components — no extra client boundary needed:

```tsx
import { Bell } from "@moticon/react";

export function Notification() {
  return <Bell size={24} />;
}
```

## Metadata

Each icon has a matching JSON file in `src/icons/` (e.g. `Bell.tsx` + `Bell.json`) describing its categories, tags, aliases, and animation spec — and that metadata is importable at runtime, safely from a React Server Component, via a separate entry point:

```ts
import { iconRegistry } from "@moticon/react/registry";

iconRegistry.find((icon) => icon.name === "Bell");
// {
//   name: "Bell",
//   category: "Communication",
//   tags: ["bell", "ring", "communication"],
//   aliases: [],
//   mechanic: "ring", trigger: "hover", duration: 0.6, ease: "easeInOut",
//   capabilities: { stateful: true, states: ["idle", "active"], controllable: true },
//   ...
// }
```

### Capabilities

`capabilities` describes what an icon can do beyond its default hover/tap
animation:

| Field | Meaning |
|---|---|
| `stateful` | Accepts a `state` prop that drives distinct named animations |
| `states` | The named states it understands (first is the default) |
| `controllable` | Can be driven imperatively (roadmap) |
| `cssCompatible` | Has a verified pure-CSS equivalent (roadmap) |
| `reactNativeCompatible` | Has a verified Reanimated renderer (roadmap) |

Optional fields are only present once **verified** — an absent field means
"not yet audited", never "not capable".

The raw per-icon JSON looks like this:

```json
{
  "$schema": "../icon.schema.json",
  "contributors": ["ferhadsultan"],
  "tags": ["bell", "ring", "communication"],
  "categories": ["Communication"],
  "aliases": [],
  "deprecated": false,
  "motion": {
    "trigger": "hover",
    "mechanic": "ring",
    "duration": 0.6,
    "ease": "easeInOut",
    "stiffness": null
  }
}
```

## Other ways to use these icons (roadmap)

You won't have to take `@moticon/react` as a dependency:

- a **`moticon` CLI** to copy component source into your repo (shadcn-style) —
  built in [`packages/cli`](https://github.com/ferhadsultan98/moticon/tree/main/packages/cli),
  not yet published
- a **shadcn registry** — every icon as a
  [shadcn registry item](https://ui.shadcn.com/docs/registry), generated in the
  repo and deploying with the site

Both ship after the site deployment that serves the registry.

## AI agents / MCP

[`@moticon/mcp`](https://www.npmjs.com/package/@moticon/mcp) lets AI coding
agents (Claude Code, Cursor, etc.) search this catalog and drop icons
straight into a project:

```bash
claude mcp add moticon -- npx -y @moticon/mcp
```

## Development

```bash
npm install
npm run build   # regenerates src/index.ts, src/registry.ts and the 3D set, then compiles with tsc
npm run dev     # same
```

Each icon is one file in `src/icons/`: its SVG nodes and the motion parts that
move them, passed to `createIcon` from `src/core/`, which plays them from the
control around the icon. `<Name>.json` next to it holds its metadata.

`src/index.ts` (the component barrel), `src/registry.ts` (the metadata
registry, with `src/capabilities.json` merged in) and `src/three/icons.ts` (the
3D set) are generated, not hand-maintained — `build` and `dev` regenerate them
from `src/icons/*.tsx`, `src/icons/*.json` and `src/capabilities.json` first.
Adding a new icon means adding both per-icon files; the generator fails the
build if:

- either file is missing its counterpart
- a `.json` is missing a required field from `icon.schema.json`
- an icon name isn't PascalCase
- a `.tsx` is missing its leading `"use client";` directive (every icon uses
  `motion/react`, so a missing directive silently breaks any consumer
  importing the package into a React Server Component)

Run `npm run fix:use-client` after adding new icon files to patch in the
missing directive automatically — it only touches files that need it.

`npm run size` checks bundle size against budgets (all icons, a single
tree-shaken icon, a single 3D icon and the registry) via
[size-limit](https://github.com/ai/size-limit). It runs automatically before
every `npm publish`.

Icon shapes come from [Lucide](https://lucide.dev); every motion is written by
hand in the icon's own file.

## Author

[Farhad Sultanov](https://www.linkedin.com/in/farhadsultan/) · [GitHub](https://github.com/ferhadsultan98)

## License

MIT
