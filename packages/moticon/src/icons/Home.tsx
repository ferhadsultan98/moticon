"use client";

import { createIcon } from "../core/createIcon";

export const Home = /* @__PURE__ */ createIcon(
  "Home",
  [
    [
      "path",
      {
        d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
      },
    ],
    ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1],
        origin: [12, 21],
        to: { scaleY: [1, 1.059, 0.73, 1.076, 0.973, 1] },
        duration: 0.6,
      },
    ],
  }
);
