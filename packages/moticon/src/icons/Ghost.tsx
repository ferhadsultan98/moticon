"use client";

import { createIcon } from "../core/createIcon";

export const Ghost = /* @__PURE__ */ createIcon(
  "Ghost",
  [
    ["path", { d: "M9 10h.01" }],
    ["path", { d: "M15 10h.01" }],
    [
      "path",
      { d: "M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z" },
    ],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { y: [0, -1.8, 0.4, -0.8, 0], rotate: [0, -5, 4, -2, 0] },
        duration: 1,
      },
      {
        nodes: [0, 1],
        origin: [12, 10],
        to: { scaleY: [1, 1, 0.1, 1, 1] },
        duration: 0.6,
        delay: 0.3,
        times: [0, 0.4, 0.5, 0.6, 1],
      },
    ],
  }
);
