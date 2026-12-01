"use client";

import { createIcon } from "../core/createIcon";

export const Lock = /* @__PURE__ */ createIcon(
  "Lock",
  [
    ["rect", { rx: "2", ry: "2", x: "3", y: "11", width: "18", height: "11" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4" }],
  ],
  {
    mode: "once",
    parts: [{ nodes: [1], to: { y: [0, 0.634, -2.88, 0.806, -0.288, 0] }, duration: 0.6 }],
  }
);
