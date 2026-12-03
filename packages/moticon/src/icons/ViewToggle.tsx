"use client";

import { createIcon } from "../core/createIcon";

export const ViewToggle = /* @__PURE__ */ createIcon(
  "ViewToggle",
  [
    ["path", { d: "M3 5h.01" }],
    ["path", { d: "M3 12h.01" }],
    ["path", { d: "M3 19h.01" }],
    ["path", { d: "M8 5h13" }],
    ["path", { d: "M8 12h13" }],
    ["path", { d: "M8 19h13" }],
    ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1" }],
    ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1" }],
    ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1" }],
    ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1" }],
  ],
  {
    mode: "hold",
    toggle: true,
    parts: [
      { nodes: [0, 1, 2, 3, 4, 5], origin: [12, 12], to: { scale: 0.5, opacity: 0 } },
      {
        nodes: [6, 7, 8, 9],
        origin: [12, 12],
        from: { scale: 0.5, opacity: 0 },
        to: { scale: 1, opacity: 1 },
      },
    ],
  }
);
