"use client";

import { createIcon } from "../core/createIcon";

export const Compass = /* @__PURE__ */ createIcon(
  "Compass",
  [
    ["circle", { cx: "12", cy: "12", r: "10" }],
    [
      "path",
      {
        d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
      },
    ],
  ],
  {
    mode: "once",
    parts: [{ nodes: [1], origin: [12, 12], to: { rotate: [0, 52.5, -27, 12, 0] }, duration: 1.1 }],
  }
);
