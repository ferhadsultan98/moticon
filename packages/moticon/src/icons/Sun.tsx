"use client";

import { createIcon } from "../core/createIcon";

export const Sun = /* @__PURE__ */ createIcon(
  "Sun",
  [
    ["circle", { cx: "12", cy: "12", r: "4" }],
    ["path", { d: "M12 2v2" }],
    ["path", { d: "M12 20v2" }],
    ["path", { d: "m4.93 4.93 1.41 1.41" }],
    ["path", { d: "m17.66 17.66 1.41 1.41" }],
    ["path", { d: "M2 12h2" }],
    ["path", { d: "M20 12h2" }],
    ["path", { d: "m6.34 17.66-1.41 1.41" }],
    ["path", { d: "m19.07 4.93-1.41 1.41" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1, 2, 3, 4, 5, 6, 7, 8],
        origin: [12, 12],
        to: { rotate: [0, -3.6, 47.7, 44.1, 45] },
        duration: 0.85,
        times: [0, 0.18, 0.7, 0.86, 1],
      },
      {
        nodes: [0],
        origin: [12, 12],
        to: { scale: [1, 0.937, 1.18, 0.955, 1.018, 1] },
        duration: 0.6,
      },
    ],
  }
);
