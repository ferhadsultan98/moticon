import { SITE_URL, REPO_URL, NPM_URL } from "@/lib/site";
import { DOC_SECTIONS } from "@/lib/docs";

/**
 * /llms.txt — a short, plain-text map of the project for AI coding agents.
 * Not a Google ranking signal; it exists because moticon is a developer tool
 * and agents are a real audience. Deliberately small — no `llms-full.txt`
 * dump. The MCP server (@moticon/mcp) is the richer machine interface.
 */
export const dynamic = "force-static";

export function GET() {
  const body = `# moticon

> Open-source animated React icons. Each icon's animation models the real
> physical motion of the object (a bell rings, a heart beats), not a generic
> scale or rotate tween, and plays from the button or link it sits in. The
> same set also comes in 3D. TypeScript, tree-shakeable, respects
> prefers-reduced-motion, Next.js App Router compatible.

## Install

npm install @moticon/react motion

import { Bell } from "@moticon/react";
<Bell size={24} />

## Toggles, loaders and reactions

Icons ending in Toggle (MenuToggle, PlayToggle, ThemeToggle, HeartToggle and
more) switch between two states: <MenuToggle animate={open} />. They follow
state, not the pointer. Loaders loop without a seam:
<LoaderCircle animate={isLoading} loop trigger="none" />. Reactions
(HeartBurst, PartyPopper, BellDot, faces, Hand) play once.

## Scenes (empty, success and error states)

import { SceneEmptyInbox } from "@moticon/react/scenes";
<SceneEmptyInbox size={160} accent="#18c37a" />
Animated illustrations built from the icons: SceneEmptyInbox, SceneNoResults,
SceneSuccess, SceneError, SceneOffline, SceneUploading, SceneEmptyCart and more.

## 3D icons (need three)

npm install @moticon/react motion three

import { Bell } from "@moticon/react/3d";
<Bell size={120} />

## Vue, Svelte, Angular, plain HTML (web component)

npm install @moticon/web

import { register, Bell } from "@moticon/web"; register(Bell);
<moticon-icon name="Bell"></moticon-icon>
Same motion as the React icons. Attributes: size, color, stroke-width,
trigger, active, loop, speed, value, play-on-view.

## Mobile and other platforms (Lottie)

npm install @moticon/lottie

Every icon as Lottie JSON (lottie/<Name>.json, 24x24, 60 fps) for iOS,
Android, Flutter and React Native. Markers: "play" (once icons), "in" and
"out" (pose icons). One color slot: "color".

## Links

- Icon catalog: ${SITE_URL}/icons
- 3D icons: ${SITE_URL}/3d
- Scenes: ${SITE_URL}/scenes
- Documentation: ${SITE_URL}/docs
- npm package: ${NPM_URL}
- Source: ${REPO_URL}
- MCP server (for coding agents): https://www.npmjs.com/package/@moticon/mcp
- Lottie files: https://www.npmjs.com/package/@moticon/lottie
- Web component: https://www.npmjs.com/package/@moticon/web

## Docs

${DOC_SECTIONS.map((d) => `- ${d.title}: ${SITE_URL}/docs#${d.anchor}`).join("\n")}

## Per-icon pages

Every icon has a page at ${SITE_URL}/icons/<Name> (PascalCase, e.g.
${SITE_URL}/icons/Bell) with its metadata, animation spec, install snippet and
related icons, a Lottie download, and a 3D page at ${SITE_URL}/3d/<Name> with PNG and GLB
downloads.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
