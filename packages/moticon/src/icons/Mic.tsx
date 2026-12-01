"use client";

import { createIcon } from "../core/createIcon";

export const Mic = /* @__PURE__ */ createIcon(
  "Mic",
  [
    ["path", { d: "M12 19v3" }],
    ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2" }],
    ["rect", { rx: "3", x: "9", y: "2", width: "6", height: "13" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [2], to: { y: [0, 0.352, -1.6, 0.448, -0.16, 0] }, duration: 0.5 },
      { nodes: [1], to: { opacity: [1, 0.05, 1] }, duration: 0.55, delay: 0.1 },
    ],
  }
);
