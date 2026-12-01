"use client";

import { createIcon } from "../core/createIcon";

export const Image = /* @__PURE__ */ createIcon(
  "Image",
  [
    ["rect", { rx: "2", ry: "2", x: "3", y: "3", width: "18", height: "18" }],
    ["circle", { cx: "9", cy: "9", r: "2" }],
    ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" }],
  ],
  {
    mode: "once",
    parts: [{ nodes: [1], to: { y: [0, 0.528, -2.4, 0.672, -0.24, 0] }, duration: 0.7 }],
  }
);
