"use client";

import { createIcon } from "../core/createIcon";

export const Coffee = /* @__PURE__ */ createIcon(
  "Coffee",
  [
    [
      "path",
      {
        d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",
      },
    ],
    ["path", { d: "M6 2v2" }],
    ["path", { d: "M10 2v2" }],
    ["path", { d: "M14 2v2" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1],
        to: { y: [0, -2.1, 1.35, 0], opacity: [1, 0, 0, 1] },
        duration: 0.85,
        times: [0, 0.45, 0.5, 1],
        delay: 0,
      },
      {
        nodes: [2],
        to: { y: [0, -2.1, 1.35, 0], opacity: [1, 0, 0, 1] },
        duration: 0.85,
        times: [0, 0.45, 0.5, 1],
        delay: 0.12,
      },
      {
        nodes: [3],
        to: { y: [0, -2.1, 1.35, 0], opacity: [1, 0, 0, 1] },
        duration: 0.85,
        times: [0, 0.45, 0.5, 1],
        delay: 0.24,
      },
    ],
  }
);
