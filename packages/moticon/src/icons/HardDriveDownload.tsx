"use client";

import { createIcon } from "../core/createIcon";

export const HardDriveDownload = /* @__PURE__ */ createIcon(
  "HardDriveDownload",
  [
    ["path", { d: "M12 2v8" }],
    ["path", { d: "m16 6-4 4-4-4" }],
    ["rect", { width: "20", height: "8", x: "2", y: "14", rx: "2" }],
    ["path", { d: "M6 18h.01" }],
    ["path", { d: "M10 18h.01" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0, 1],
        to: { y: [0, 3, 3, -3, 0], opacity: [1, 0, 0, 0, 1] },
        duration: 1,
        times: [0, 0.4, 0.45, 0.5, 1],
      },
      { nodes: [3, 4], to: { opacity: [1, 0.15, 1, 0.15, 1] }, duration: 0.5, delay: 0.35 },
    ],
  }
);
