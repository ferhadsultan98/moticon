"use client";

import { createIcon } from "../core/createIcon";

export const Bell = /* @__PURE__ */ createIcon(
  "Bell",
  [
    ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0" }],
    [
      "path",
      {
        d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
      },
    ],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1],
        origin: [12, 2.5],
        to: { rotate: [0, -3.6, 16.8, -10.2, 5.4, -1.8, 0] },
        duration: 0.95,
        times: [0, 0.12, 0.32, 0.55, 0.74, 0.88, 1],
      },
      { nodes: [0], to: { x: [0, -1.92, 1.92, -0.96, 0] }, duration: 0.9, delay: 0.05 },
    ],
  }
);
