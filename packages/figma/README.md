# moticon for Figma

A Figma plugin with every [moticon](https://moticon-web.vercel.app) icon and scene. Search, pick a color, stroke and size, then click an icon to add it at the center of the view, or drag it onto the canvas or into a frame. Tick **Component** to add it as a Figma component. Icons you used last show at the top. Icons go in at rest; Figma has no motion of its own, so the animation stays in the code.

Everything is inside the plugin: it works offline and asks for no network access.

## Try it

1. Build it: `npm run build --workspace=@moticon/figma` (from the repo root).
2. In the Figma desktop app, open a file and choose **Plugins → Development → Import plugin from manifest…**
3. Pick `packages/figma/dist/manifest.json`.

The plugin then shows up under **Plugins → Development → moticon**. After a rebuild, close and reopen the plugin to load the new version.

## Publishing

Publishing to the Figma Community happens from the desktop app with a Figma account. Figma gives the published plugin its own `id`; put that `id` in `scripts/build.mjs` so later builds update the same plugin.
