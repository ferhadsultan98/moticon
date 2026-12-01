"use client";

import { createIcon } from "../core/createIcon";

export const Headphones = /* @__PURE__ */ createIcon(
  "Headphones",
  [
    [
      "path",
      {
        d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",
      },
    ],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { rotate: [0, -9, 7.8, -5.4, 2.7, -0.9, 0] },
        duration: 0.8,
      },
    ],
  }
);
