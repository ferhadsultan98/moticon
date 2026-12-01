"use client";

import { createIcon } from "../core/createIcon";

export const Menu = /* @__PURE__ */ createIcon(
  "Menu",
  [["path", { d: "M4 5h16" }], ["path", { d: "M4 12h16" }], ["path", { d: "M4 19h16" }]],
  {
    mode: "once",
    parts: [
      { nodes: [0], to: { x: [0, -0.528, 2.4, -0.672, 0.24, 0] }, duration: 0.5, delay: 0 },
      { nodes: [1], to: { x: [0, -0.528, 2.4, -0.672, 0.24, 0] }, duration: 0.5, delay: 0.08 },
      { nodes: [2], to: { x: [0, -0.528, 2.4, -0.672, 0.24, 0] }, duration: 0.5, delay: 0.16 },
    ],
  }
);
