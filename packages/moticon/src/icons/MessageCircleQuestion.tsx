"use client";

import { createIcon } from "../core/createIcon";

export const MessageCircleQuestion = /* @__PURE__ */ createIcon(
  "MessageCircleQuestion",
  [
    [
      "path",
      {
        d: "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",
      },
    ],
    ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" }],
    ["path", { d: "M12 17h.01" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [1], origin: [12, 13], to: { rotate: [0, -14, 10, -6, 0] }, duration: 0.7 },
      {
        nodes: [2],
        to: { y: [0, -1.5, 0.3, 0] },
        duration: 0.4,
        delay: 0.15,
        times: [0, 0.4, 0.75, 1],
      },
    ],
  }
);
