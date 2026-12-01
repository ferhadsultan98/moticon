"use client";

import { createIcon } from "../core/createIcon";

export const Key = /* @__PURE__ */ createIcon(
  "Key",
  [
    ["path", { d: "m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4" }],
    ["path", { d: "m21 2-9.6 9.6" }],
    ["circle", { cx: "7.5", cy: "15.5", r: "5.5" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [7.5, 15.5],
        to: { rotate: [0, -6.6, 30, -8.4, 3, 0] },
        duration: 0.7,
      },
    ],
  }
);
