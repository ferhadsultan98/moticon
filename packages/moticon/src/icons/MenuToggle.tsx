"use client";

import { createIcon } from "../core/createIcon";

export const MenuToggle = /* @__PURE__ */ createIcon(
  "MenuToggle",
  [["path", { d: "M4 5h16" }], ["path", { d: "M4 12h16" }], ["path", { d: "M4 19h16" }]],
  {
    mode: "hold",
    toggle: true,
    parts: [
      { nodes: [0], origin: [12, 5], to: { y: 7, rotate: 45 } },
      { nodes: [1], origin: [12, 12], to: { scaleX: 0, opacity: 0 } },
      { nodes: [2], origin: [12, 19], to: { y: -7, rotate: -45 } },
    ],
  }
);
