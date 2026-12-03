"use client";

import { createIcon } from "../core/createIcon";

export const SidebarToggle = /* @__PURE__ */ createIcon(
  "SidebarToggle",
  [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }],
    ["path", { d: "M9 3v18" }],
    ["path", { d: "m14 9 3 3-3 3" }],
  ],
  {
    mode: "hold",
    toggle: true,
    parts: [
      { nodes: [1], to: { x: 2 } },
      { nodes: [2], origin: [15, 12], to: { rotate: 180, x: 1 } },
    ],
  }
);
