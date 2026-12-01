"use client";

import { createIcon } from "../core/createIcon";

export const Sliders = /* @__PURE__ */ createIcon(
  "Sliders",
  [
    ["path", { d: "M10 5H3" }],
    ["path", { d: "M12 19H3" }],
    ["path", { d: "M21 12h-9" }],
    ["path", { d: "M21 19h-5" }],
    ["path", { d: "M21 5h-7" }],
    ["path", { d: "M8 12H3" }],
    ["path", { d: "M14 3v4" }],
    ["path", { d: "M16 17v4" }],
    ["path", { d: "M8 10v4" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [6], to: { x: [0, 0.704, -3.2, 0.896, -0.32, 0] }, duration: 0.7 },
      { nodes: [8], to: { x: [0, -0.704, 3.2, -0.896, 0.32, 0] }, duration: 0.7, delay: 0.08 },
      { nodes: [7], to: { x: [0, 0.704, -3.2, 0.896, -0.32, 0] }, duration: 0.7, delay: 0.16 },
    ],
  }
);
