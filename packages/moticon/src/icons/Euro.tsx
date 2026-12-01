"use client";

import { createIcon } from "../core/createIcon";

export const Euro = /* @__PURE__ */ createIcon(
  "Euro",
  [
    ["path", { d: "M4 10h12" }],
    ["path", { d: "M4 14h9" }],
    [
      "path",
      { d: "M19 6a7.7 7.7 0 0 0-5.2-2A7.9 7.9 0 0 0 6 12c0 4.4 3.5 8 7.8 8 2 0 3.8-.8 5.2-2" },
    ],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [0], to: { x: [0, 0.528, -2.4, 0.672, -0.24, 0] }, duration: 0.5 },
      { nodes: [1], to: { x: [0, 0.528, -2.4, 0.672, -0.24, 0] }, duration: 0.5, delay: 0.08 },
    ],
  }
);
