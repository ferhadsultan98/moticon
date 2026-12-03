"use client";

import { createIcon } from "../core/createIcon";

export const CopyToggle = /* @__PURE__ */ createIcon(
  "CopyToggle",
  [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }],
    ["path", { d: "M20 6 9 17l-5-5" }],
  ],
  {
    mode: "hold",
    toggle: true,
    parts: [
      { nodes: [0, 1], origin: [12, 12], to: { scale: 0.5, opacity: 0 } },
      {
        nodes: [2],
        from: { pathLength: 0, opacity: 0 },
        to: { pathLength: 1, opacity: 1 },
        delay: 0.08,
      },
    ],
  }
);
