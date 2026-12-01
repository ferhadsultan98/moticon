"use client";

import { createIcon } from "../core/createIcon";

export const Anchor = /* @__PURE__ */ createIcon(
  "Anchor",
  [
    ["path", { d: "M12 6v16" }],
    ["path", { d: "m19 13 2-1a9 9 0 0 1-18 0l2 1" }],
    ["path", { d: "M9 11h6" }],
    ["circle", { cx: "12", cy: "4", r: "2" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 4],
        to: { rotate: [0, -2.4, 11.2, -6.8, 3.6, -1.2, 0] },
        duration: 0.95,
        times: [0, 0.12, 0.32, 0.55, 0.74, 0.88, 1],
      },
    ],
  }
);
