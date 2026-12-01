"use client";

import { createIcon } from "../core/createIcon";

export const Briefcase = /* @__PURE__ */ createIcon(
  "Briefcase",
  [
    ["rect", { rx: "2", x: "2", y: "6", width: "20", height: "14" }],
    ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 2],
        to: { rotate: [0, -1.8, 8.4, -5.1, 2.7, -0.9, 0] },
        duration: 0.95,
        times: [0, 0.12, 0.32, 0.55, 0.74, 0.88, 1],
      },
    ],
  }
);
