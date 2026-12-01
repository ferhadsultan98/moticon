"use client";

import { createIcon } from "../core/createIcon";

export const Truck = /* @__PURE__ */ createIcon(
  "Truck",
  [
    ["path", { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" }],
    ["path", { d: "M15 18H9" }],
    [
      "path",
      { d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" },
    ],
    ["circle", { cx: "17", cy: "18", r: "2" }],
    ["circle", { cx: "7", cy: "18", r: "2" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: "all", to: { x: [0, -0.528, 2.4, -0.672, 0.24, 0] }, duration: 0.8 },
      { nodes: [0, 1, 2], to: { y: [0, 0.211, -0.96, 0.269, -0.096, 0] }, duration: 0.4 },
    ],
  }
);
