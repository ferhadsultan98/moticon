"use client";

import { createIcon } from "../core/createIcon";

export const Bot = /* @__PURE__ */ createIcon(
  "Bot",
  [
    ["path", { d: "M12 8V4H8" }],
    ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2" }],
    ["path", { d: "M2 14h2" }],
    ["path", { d: "M20 14h2" }],
    ["path", { d: "M15 13v2" }],
    ["path", { d: "M9 13v2" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: "all", origin: [12, 20], to: { rotate: [0, -4, 3, -1, 0] }, duration: 0.8 },
      {
        nodes: [0],
        origin: [12, 8],
        to: { rotate: [0, -18, 12, -6, 0] },
        duration: 0.7,
        delay: 0.05,
      },
      {
        nodes: [4, 5],
        origin: [12, 14],
        to: { scaleY: [1, 1, 0.1, 1, 1] },
        duration: 0.5,
        delay: 0.25,
        times: [0, 0.4, 0.5, 0.6, 1],
      },
    ],
  }
);
