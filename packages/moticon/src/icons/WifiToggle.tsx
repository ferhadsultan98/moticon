"use client";

import { createIcon } from "../core/createIcon";

export const WifiToggle = /* @__PURE__ */ createIcon(
  "WifiToggle",
  [
    ["path", { d: "M12 20h.01" }],
    ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0" }],
    ["path", { d: "M5 12.859a10 10 0 0 1 14 0" }],
    ["path", { d: "M2 8.82a15 15 0 0 1 20 0" }],
    ["path", { d: "m2 2 20 20" }],
  ],
  {
    mode: "hold",
    toggle: true,
    parts: [
      { nodes: [2, 3], origin: [12, 20], to: { scale: 0.92, opacity: 0.35 } },
      {
        nodes: [4],
        from: { pathLength: 0, opacity: 0 },
        to: { pathLength: 1, opacity: 1 },
        delay: 0.04,
      },
    ],
  }
);
