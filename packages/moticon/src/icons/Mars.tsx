"use client";

import { createIcon } from "../core/createIcon";

export const Mars = /* @__PURE__ */ createIcon(
  "Mars",
  [
    ["path", { d: "M16 3h5v5" }],
    ["path", { d: "m21 3-6.75 6.75" }],
    ["circle", { cx: "10", cy: "14", r: "6" }],
  ],
  { mode: "hold", parts: [{ nodes: [0, 1], to: { x: 2.4, y: -2.4 } }] }
);
