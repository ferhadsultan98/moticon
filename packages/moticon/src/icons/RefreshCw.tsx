"use client";

import { createIcon } from "../core/createIcon";

export const RefreshCw = /* @__PURE__ */ createIcon(
  "RefreshCw",
  [
    ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" }],
    ["path", { d: "M21 3v5h-5" }],
    ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" }],
    ["path", { d: "M8 16H3v5" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { rotate: [0, -14.4, 190.8, 176.4, 180] },
        duration: 0.85,
        times: [0, 0.18, 0.7, 0.86, 1],
      },
    ],
  }
);
