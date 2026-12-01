"use client";

import { createIcon } from "../core/createIcon";

export const Leaf = /* @__PURE__ */ createIcon(
  "Leaf",
  [
    [
      "path",
      { d: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" },
    ],
    ["path", { d: "M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [3, 21],
        to: { rotate: [0, -2.4, 11.2, -6.8, 3.6, -1.2, 0] },
        duration: 0.95,
        times: [0, 0.12, 0.32, 0.55, 0.74, 0.88, 1],
      },
    ],
  }
);
