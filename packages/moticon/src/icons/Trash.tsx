"use client";

import { createIcon } from "../core/createIcon";

export const Trash = /* @__PURE__ */ createIcon(
  "Trash",
  [
    ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" }],
    ["path", { d: "M3 6h18" }],
    ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1, 2],
        origin: [21, 6],
        to: { rotate: [0, -3.3, 15, -4.2, 1.5, 0], y: [0, 0.352, -1.6, 0.448, -0.16, 0] },
        duration: 0.7,
      },
    ],
  }
);
