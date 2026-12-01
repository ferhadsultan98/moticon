"use client";

import { createIcon } from "../core/createIcon";

export const BellRing = /* @__PURE__ */ createIcon(
  "BellRing",
  [
    ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0" }],
    [
      "path",
      {
        d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
      },
    ],
    ["path", { d: "M22 8c0-2.3-.8-4.3-2-6" }],
    ["path", { d: "M4 2C2.8 3.7 2 5.7 2 8" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0, 1],
        origin: [12, 2.5],
        to: { rotate: [0, -3.6, 16.8, -10.2, 5.4, -1.8, 0] },
        duration: 0.95,
        times: [0, 0.12, 0.32, 0.55, 0.74, 0.88, 1],
      },
      { nodes: [2], to: { x: [0, 1, 0], opacity: [1, 0.3, 1] }, duration: 0.6 },
      { nodes: [3], to: { x: [0, -1, 0], opacity: [1, 0.3, 1] }, duration: 0.6 },
    ],
  }
);
