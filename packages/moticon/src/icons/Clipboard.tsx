"use client";

import { createIcon } from "../core/createIcon";

export const Clipboard = /* @__PURE__ */ createIcon(
  "Clipboard",
  [
    [
      "path",
      { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" },
    ],
    ["rect", { rx: "1", ry: "1", x: "8", y: "2", width: "8", height: "4" }],
  ],
  {
    mode: "once",
    parts: [{ nodes: [1], to: { y: [0, 0.352, -1.6, 0.448, -0.16, 0] }, duration: 0.5 }],
  }
);
