"use client";

import { createIcon } from "../core/createIcon";

export const ClipboardCheck = /* @__PURE__ */ createIcon(
  "ClipboardCheck",
  [
    ["rect", { rx: "1", ry: "1", x: "8", y: "2", width: "8", height: "4" }],
    [
      "path",
      { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" },
    ],
    ["path", { d: "m9 14 2 2 4-4" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [0], to: { y: [0, 0.352, -1.6, 0.448, -0.16, 0] }, duration: 0.5 },
      {
        nodes: [2],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.45,
        ease: [0.65, 0, 0.35, 1],
        delay: 0.1,
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
    ],
  }
);
