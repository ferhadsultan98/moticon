"use client";

import { createIcon } from "../core/createIcon";

export const ClipboardList = /* @__PURE__ */ createIcon(
  "ClipboardList",
  [
    ["rect", { rx: "1", ry: "1", x: "8", y: "2", width: "8", height: "4" }],
    [
      "path",
      { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" },
    ],
    ["path", { d: "M8 11h.01" }],
    ["path", { d: "M12 11h4" }],
    ["path", { d: "M8 16h.01" }],
    ["path", { d: "M12 16h4" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [3],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.35,
        ease: [0.65, 0, 0.35, 1],
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
      {
        nodes: [5],
        to: { pathLength: [0, 1], opacity: [0, 1] },
        duration: 0.35,
        ease: [0.65, 0, 0.35, 1],
        delay: 0.15,
        values: { opacity: { duration: 0.1, ease: "linear" } },
      },
      {
        nodes: [2],
        origin: [8, 11],
        to: { scale: [1, 0.5, 2.28, 0.77, 1.077, 1] },
        duration: 0.4,
      },
      {
        nodes: [4],
        origin: [8, 16],
        to: { scale: [1, 0.5, 2.28, 0.77, 1.077, 1] },
        duration: 0.4,
        delay: 0.15,
      },
    ],
  }
);
