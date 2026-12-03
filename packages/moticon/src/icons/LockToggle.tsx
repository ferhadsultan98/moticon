"use client";

import { createIcon } from "../core/createIcon";

export const LockToggle = /* @__PURE__ */ createIcon(
  "LockToggle",
  [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4" }],
  ],
  {
    mode: "hold",
    toggle: true,
    parts: [{ nodes: [1], origin: [7, 11], to: { y: -2.6, rotate: -14 } }],
  }
);
