"use client";

import { createIcon } from "../core/createIcon";

export const Layers = /* @__PURE__ */ createIcon(
  "Layers",
  [
    [
      "path",
      {
        d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      },
    ],
    [
      "path",
      { d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" },
    ],
    [
      "path",
      { d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" },
    ],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [0], to: { y: [0, 0.704, -3.2, 0.896, -0.32, 0] }, duration: 0.6 },
      { nodes: [1], to: { y: [0, 0.352, -1.6, 0.448, -0.16, 0] }, duration: 0.6 },
    ],
  }
);
