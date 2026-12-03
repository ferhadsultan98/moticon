"use client";

import { createIcon } from "../core/createIcon";

export const Megaphone = /* @__PURE__ */ createIcon(
  "Megaphone",
  [
    [
      "path",
      {
        d: "M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z",
      },
    ],
    ["path", { d: "M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" }],
    ["path", { d: "M8 6v8" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [8, 14],
        to: { rotate: [0, 4, -8, -6, -8, 0] },
        duration: 0.8,
        times: [0, 0.15, 0.35, 0.55, 0.75, 1],
      },
      {
        nodes: [0],
        origin: [11, 10],
        to: { scale: [1, 1, 1.1, 0.98, 1.08, 1] },
        duration: 0.8,
        times: [0, 0.15, 0.35, 0.55, 0.75, 1],
      },
    ],
  }
);
