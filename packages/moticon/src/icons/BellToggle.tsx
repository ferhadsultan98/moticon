"use client";

import { createIcon } from "../core/createIcon";

export const BellToggle = /* @__PURE__ */ createIcon(
  "BellToggle",
  [
    ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0" }],
    [
      "path",
      {
        d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
      },
    ],
    ["path", { d: "m2 2 20 20" }],
  ],
  {
    mode: "hold",
    toggle: true,
    parts: [
      { nodes: [0, 1], origin: [12, 3], to: { rotate: -10 } },
      {
        nodes: [2],
        from: { pathLength: 0, opacity: 0 },
        to: { pathLength: 1, opacity: 1 },
        delay: 0.04,
      },
    ],
  }
);
