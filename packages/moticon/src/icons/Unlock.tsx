"use client";

import { createIcon } from "../core/createIcon";

export const Unlock = /* @__PURE__ */ createIcon(
  "Unlock",
  [
    ["rect", { rx: "2", ry: "2", x: "3", y: "11", width: "18", height: "11" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1" }],
  ],
  {
    mode: "once",
    parts: [{ nodes: [1], to: { y: [0, 0.528, -2.4, 0.672, -0.24, 0] }, duration: 0.6 }],
  }
);
