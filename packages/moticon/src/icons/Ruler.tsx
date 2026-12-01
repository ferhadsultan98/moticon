"use client";

import { createIcon } from "../core/createIcon";

export const Ruler = /* @__PURE__ */ createIcon(
  "Ruler",
  [
    [
      "path",
      {
        d: "M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",
      },
    ],
    ["path", { d: "m8.5 6.5 2-2" }],
    ["path", { d: "m11.5 9.5 2-2" }],
    ["path", { d: "m14.5 12.5 2-2" }],
    ["path", { d: "m17.5 15.5 2-2" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { rotate: [0, -6, 5.2, -3.6, 1.8, -0.6, 0] },
        duration: 0.7,
      },
      { nodes: [1], to: { opacity: [1, 0.15, 1] }, duration: 0.4, delay: 0 },
      { nodes: [2], to: { opacity: [1, 0.15, 1] }, duration: 0.4, delay: 0.07 },
      { nodes: [3], to: { opacity: [1, 0.15, 1] }, duration: 0.4, delay: 0.14 },
      { nodes: [4], to: { opacity: [1, 0.15, 1] }, duration: 0.4, delay: 0.21 },
    ],
  }
);
