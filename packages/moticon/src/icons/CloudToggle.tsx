"use client";

import { createIcon } from "../core/createIcon";

export const CloudToggle = /* @__PURE__ */ createIcon(
  "CloudToggle",
  [
    ["path", { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" }],
    ["path", { d: "m2 2 20 20" }],
  ],
  {
    mode: "hold",
    toggle: true,
    parts: [
      { nodes: [0], origin: [12, 12], to: { scale: 0.92 } },
      {
        nodes: [1],
        from: { pathLength: 0, opacity: 0 },
        to: { pathLength: 1, opacity: 1 },
        delay: 0.04,
      },
    ],
  }
);
