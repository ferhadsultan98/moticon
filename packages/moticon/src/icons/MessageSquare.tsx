"use client";

import { createIcon } from "../core/createIcon";

export const MessageSquare = /* @__PURE__ */ createIcon(
  "MessageSquare",
  [
    [
      "path",
      {
        d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
      },
    ],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [3, 21],
        to: { scale: [1, 0.976, 1.108, 0.97, 1.011, 1], rotate: [0, 1.32, -6, 1.68, -0.6, 0] },
        duration: 0.6,
      },
    ],
  }
);
