"use client";

import { createIcon } from "../core/createIcon";

export const MicToggle = /* @__PURE__ */ createIcon(
  "MicToggle",
  [
    ["path", { d: "M12 19v3" }],
    ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2" }],
    ["rect", { x: "9", y: "2", width: "6", height: "13", rx: "3" }],
    ["path", { d: "m2 2 20 20" }],
  ],
  {
    mode: "hold",
    toggle: true,
    parts: [
      { nodes: [0, 1, 2], origin: [12, 12], to: { scale: 0.9 } },
      {
        nodes: [3],
        from: { pathLength: 0, opacity: 0 },
        to: { pathLength: 1, opacity: 1 },
        delay: 0.04,
      },
    ],
  }
);
