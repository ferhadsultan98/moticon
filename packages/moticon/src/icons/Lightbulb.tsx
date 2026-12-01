"use client";

import { createIcon } from "../core/createIcon";

export const Lightbulb = /* @__PURE__ */ createIcon(
  "Lightbulb",
  [
    [
      "path",
      {
        d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
      },
    ],
    ["path", { d: "M9 18h6" }],
    ["path", { d: "M10 22h4" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0],
        origin: [12, 9],
        to: { scale: [1, 1.102, 0.969, 1.071, 0.99, 1] },
        duration: 0.85,
      },
      { nodes: [1, 2], to: { opacity: [1, 0.05, 1] }, duration: 0.5 },
    ],
  }
);
