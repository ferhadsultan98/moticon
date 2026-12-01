"use client";

import { createIcon } from "../core/createIcon";

export const Flame = /* @__PURE__ */ createIcon(
  "Flame",
  [
    [
      "path",
      {
        d: "M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",
      },
    ],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 22],
        to: { scaleY: [1, 1.144, 0.928, 1.072, 1], scaleX: [1, 0.928, 1.054, 0.964, 1] },
        duration: 1,
      },
    ],
  }
);
