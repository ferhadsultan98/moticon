"use client";

import { createIcon } from "../core/createIcon";

export const Terminal = /* @__PURE__ */ createIcon(
  "Terminal",
  [["path", { d: "m4 17 6-6-6-6" }], ["path", { d: "M12 19h8" }]],
  {
    mode: "once",
    parts: [
      { nodes: [1], to: { opacity: [1, 0, 1, 0, 1] }, duration: 1 },
      { nodes: [0], to: { x: [0, -0.352, 1.6, -0.448, 0.16, 0] }, duration: 0.5 },
    ],
  }
);
