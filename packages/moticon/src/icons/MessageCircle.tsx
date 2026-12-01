"use client";

import { createIcon } from "../core/createIcon";

export const MessageCircle = /* @__PURE__ */ createIcon(
  "MessageCircle",
  [
    [
      "path",
      {
        d: "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",
      },
    ],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [4, 20],
        to: { scale: [1, 0.976, 1.108, 0.97, 1.011, 1], rotate: [0, 1.32, -6, 1.68, -0.6, 0] },
        duration: 0.6,
      },
    ],
  }
);
