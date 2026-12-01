"use client";

import { createIcon } from "../core/createIcon";

export const Battery = /* @__PURE__ */ createIcon(
  "Battery",
  [
    ["path", { d: "M 22 14 L 22 10" }],
    ["rect", { rx: "2", x: "2", y: "6", width: "16", height: "12" }],
    [
      "rect",
      { stroke: "none", rx: "1", x: "4", y: "8", height: "8", fill: "currentColor", width: "4" },
    ],
  ],
  {
    mode: "hold",
    parts: [{ nodes: [2], to: { width: 12 }, duration: 0.6, ease: "easeInOut" }],
  },
  { kind: "fill", node: 2, max: 12, origin: [4, 12] }
);
