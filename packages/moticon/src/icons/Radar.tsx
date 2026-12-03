"use client";

import { createIcon } from "../core/createIcon";

export const Radar = /* @__PURE__ */ createIcon(
  "Radar",
  [
    ["path", { d: "M19.07 4.93A10 10 0 0 0 6.99 3.34" }],
    ["path", { d: "M4 6h.01" }],
    ["path", { d: "M2.29 9.62A10 10 0 1 0 21.31 8.35" }],
    ["path", { d: "M16.24 7.76A6 6 0 1 0 8.23 16.67" }],
    ["path", { d: "M12 18h.01" }],
    ["path", { d: "M17.99 11.66A6 6 0 0 1 15.77 16.67" }],
    ["circle", { cx: "12", cy: "12", r: "2" }],
    ["path", { d: "m13.41 10.59 5.66-5.66" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [7], origin: [12, 12], to: { rotate: [0, 360] }, duration: 1.2, ease: "linear" },
      { nodes: [4], origin: [12, 18], to: { scale: [1, 1.9, 1] }, duration: 0.4, delay: 0.42 },
      { nodes: [1], origin: [4, 6], to: { scale: [1, 1.9, 1] }, duration: 0.35, delay: 0.85 },
    ],
  }
);
