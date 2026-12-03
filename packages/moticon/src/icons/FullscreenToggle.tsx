"use client";

import { createIcon } from "../core/createIcon";

export const FullscreenToggle = /* @__PURE__ */ createIcon(
  "FullscreenToggle",
  [
    ["path", { d: "M8 3H5a2 2 0 0 0-2 2v3" }],
    ["path", { d: "M21 8V5a2 2 0 0 0-2-2h-3" }],
    ["path", { d: "M3 16v3a2 2 0 0 0 2 2h3" }],
    ["path", { d: "M16 21h3a2 2 0 0 0 2-2v-3" }],
  ],
  {
    mode: "hold",
    toggle: true,
    parts: [
      { nodes: [0], origin: [5.5, 5.5], to: { rotate: 180 } },
      { nodes: [1], origin: [18.5, 5.5], to: { rotate: 180 } },
      { nodes: [2], origin: [5.5, 18.5], to: { rotate: 180 } },
      { nodes: [3], origin: [18.5, 18.5], to: { rotate: 180 } },
    ],
  }
);
