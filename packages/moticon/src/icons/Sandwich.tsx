"use client";

import { createIcon } from "../core/createIcon";

export const Sandwich = /* @__PURE__ */ createIcon(
  "Sandwich",
  [
    ["path", { d: "M3 15a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h9" }],
    ["path", { d: "m6.67 15 6.13 4.6a2 2 0 0 0 2.8-.4l3.15-4.2" }],
    ["path", { d: "M21 15a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-5.25" }],
    ["rect", { rx: "1", x: "2", y: "11", width: "20", height: "4" }],
    ["path", { d: "m2.37 11.223 8.372-6.777a2 2 0 0 1 2.516 0l8.371 6.777" }],
  ],
  {
    mode: "once",
    parts: [{ nodes: [4], to: { y: [0, 0.528, -2.4, 0.672, -0.24, 0] }, duration: 0.6 }],
  }
);
