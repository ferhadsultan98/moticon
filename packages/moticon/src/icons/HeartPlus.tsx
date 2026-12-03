"use client";

import { createIcon } from "../core/createIcon";

export const HeartPlus = /* @__PURE__ */ createIcon(
  "HeartPlus",
  [
    [
      "path",
      {
        d: "m14.479 19.374-.971.939a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5a5.2 5.2 0 0 1-.219 1.49",
      },
    ],
    ["path", { d: "M15 15h6" }],
    ["path", { d: "M18 12v6" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [0], origin: [12, 13], to: { scale: [1, 0.86, 1.14, 0.97, 1] }, duration: 0.6 },
      {
        nodes: [1, 2],
        origin: [18, 15],
        to: { scale: [1, 0, 1.4, 0.9, 1] },
        duration: 0.5,
        delay: 0.12,
        times: [0, 0.15, 0.5, 0.75, 1],
      },
    ],
  }
);
