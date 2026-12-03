"use client";

import { createIcon } from "../core/createIcon";

export const SearchToggle = /* @__PURE__ */ createIcon(
  "SearchToggle",
  [
    ["path", { d: "m21 21-4.34-4.34" }],
    ["circle", { cx: "11", cy: "11", r: "8" }],
    ["path", { d: "M18 6 6 18" }],
    ["path", { d: "m6 6 12 12" }],
  ],
  {
    mode: "hold",
    toggle: true,
    parts: [
      { nodes: [0, 1], origin: [12, 12], to: { scale: 0.4, opacity: 0, rotate: 45 } },
      {
        nodes: [2],
        from: { pathLength: 0, opacity: 0 },
        to: { pathLength: 1, opacity: 1 },
        delay: 0.06,
      },
      {
        nodes: [3],
        from: { pathLength: 0, opacity: 0 },
        to: { pathLength: 1, opacity: 1 },
        delay: 0.12,
      },
    ],
  }
);
