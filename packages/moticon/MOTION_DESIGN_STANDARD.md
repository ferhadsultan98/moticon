# Moticon Motion Design Standard

This document is the quality gate for every new or revised Moticon icon. All 343 public icons are written the same way: the icon's SVG nodes plus a list of motion parts, played by `createIcon` (`src/core/createIcon.tsx`). The same parts drive the 3D set in `@moticon/react/3d`, so a motion written once plays in both.

## 1. Motion must explain the object

Choose one physical verb before writing keyframes: ring, launch, pour, scan, fold, connect, cut, or another mechanic users can recognize without a label. If the motion could be pasted onto an unrelated icon unchanged, it is not specific enough.

Avoid generic scale-and-fade animation as the complete idea. Scale and opacity may support the mechanic, but a meaningful part of the icon must perform the primary action.

## 2. Use a four-beat motion arc

Every animation should contain as many of these beats as the mechanic needs:

1. **Anticipation** — a small movement opposite the main action or a brief compression.
2. **Action** — the clearest, fastest statement of the mechanic.
3. **Reaction** — clapper lag, tray impact, recoil, trail, ripple, echo, spark, or another consequence.
4. **Settle** — one or two diminishing corrections that return exactly to rest.

Do not add beats only to make an animation longer. Simple actions may combine anticipation and action.

## 3. Preserve the resting icon

- Resting geometry must match the source icon exactly.
- Supporting effects must be invisible at rest and must not alter the icon's bounding box.
- `createIcon` renders with `overflow: visible`, so overshoot may leave the 24×24 viewBox.
- In `mode: "once"`, every keyframe list must end on its resting value (a full turn may end on `360`). In `mode: "hold"`, give plain target values; the pose bounces in and eases back out.

## 4. Animate parts, not the whole drawing by default

Split the SVG into semantic groups where the object has joints or independent pieces. Examples:

- Bell shell rotates around the hanger; the clapper follows with delayed inertia.
- Download arrow falls; the tray reacts after contact.
- Rocket body launches; exhaust and trails react separately.
- Heart has a primary double beat and a lower-contrast pressure wave.

Whole-icon movement is acceptable for rigid objects, but it should still have a secondary reaction layer.

## 5. Timing and easing

- Micro confirmation: **180–320 ms**.
- Direct action: **320–560 ms**.
- Expressive physical action: **560–1,100 ms**.
- Avoid exceeding **1,500 ms** unless the mechanic is inherently cyclic (a swing, a metronome).
- Use explicit `times` when choreography depends on contact or follow-through.
- Wind up a little against the main action, overshoot, then settle in one or two smaller corrections.
- Pose icons (`hold`) use Material 3's expressive fast spatial spring: `cubic-bezier(0.42, 1.67, 0.21, 0.9)` over 0.35 s in, `cubic-bezier(0.27, 1.06, 0.18, 1)` out. `createIcon` applies these.
- Secondary parts normally begin **60–180 ms** after the primary action (`delay`), like a clapper lagging behind its bell.

## 6. Transform origins are physical pivots

Set each part's `origin` in viewBox coordinates and place it at the real hinge, axle, base, grip, or center of mass. Never accept the default center when the object visibly pivots elsewhere.

## 7. Visual hierarchy

Each animation has:

- One dominant action.
- At most two supporting effects.
- Supporting effects at lower opacity or shorter duration than the main action.

Particles, glows, and echoes should clarify force, direction, or completion. Decorative noise is a failure.

## 8. Interaction and accessibility

- `createIcon` plays every icon from the control around it (pointer, keyboard focus, tap) and keeps it still under reduced motion; don't add your own listeners.
- The resting icon must stay fully legible when animation is disabled.
- Never communicate a state only through motion. Stateful icons must also change persistent geometry or another non-motion signal.

## 9. Required metadata

Every icon JSON must declare:

- `motion.trigger`
- `motion.mechanic`
- `motion.duration`
- `motion.ease` or spring stiffness
- searchable tags and category

The mechanic must match the implementation—not merely describe the icon noun.

## 10. Implementation pattern

```tsx
"use client";

import { createIcon } from "../core/createIcon";

export const Bell = /* @__PURE__ */ createIcon(
  "Bell",
  [
    ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0" }],
    ["path", { d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" }],
  ],
  {
    mode: "once",
    parts: [
      // the bell winds up, swings from its hanger, overshoots and settles
      { nodes: [1], origin: [12, 2.5], to: { rotate: [0, -3.6, 16.8, -10.2, 5.4, -1.8, 0] }, duration: 0.95, times: [0, 0.12, 0.32, 0.55, 0.74, 0.88, 1] },
      // the clapper lags a beat behind
      { nodes: [0], to: { x: [0, -1.92, 1.92, -0.96, 0] }, duration: 0.9, delay: 0.05 },
    ],
  }
);
```

A part moves one or more nodes (or `"all"`) around its `origin`. Parts nest in order, so a whole-icon part and a part for one piece combine. Keep the node list identical to the Lucide geometry so the resting icon never changes.

## 11. Review checklist

An icon is ready only when every answer is yes:

- Can a reviewer name the physical verb by watching it once?
- Is there a clear action and a believable reaction or settle?
- Does the animation preserve the original resting geometry?
- Are pivots and transform origins physically correct?
- Does it replay cleanly without a jump?
- Does hover remain stable across the full 24×24 area?
- Does tap work?
- Does reduced-motion mode remain usable?
- Is the animation smooth at 24 px and 64 px?
- Does it add meaning without competing decorative effects?
- Do metadata duration, easing, trigger, and mechanic match the code?
- Are browser console and React warnings clean?

## 12. Playground acceptance

Before merging, open the icon in the site's playground and on its own icon page, flat and in 3D, and compare it with nearby icons from different motion families. Test hover, keyboard focus and tap on the control around it, 24 px and 64 px, a slower `speed`, and reduced motion. A new icon should feel like part of one motion language while keeping its own physical behavior.

Review is not complete after a build-only check. Every icon must be replayed visibly at least once, inspected during its action frame, and then replayed alone to confirm it lands exactly at rest.

After adding or changing an icon, rebuild the package (this also regenerates the barrel, the registry and the 3D set):

```bash
npm run build --workspace=@moticon/react
```
