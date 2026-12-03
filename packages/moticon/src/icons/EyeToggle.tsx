"use client";

import { createIcon } from "../core/createIcon";

export const EyeToggle = /* @__PURE__ */ createIcon(
  "EyeToggle",
  [
    [
      "path",
      {
        d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      },
    ],
    ["circle", { cx: "12", cy: "12", r: "3" }],
    ["path", { d: "m2 2 20 20" }],
  ],
  {
    mode: "hold",
    toggle: true,
    parts: [
      { nodes: [0], origin: [12, 12], to: { scaleY: 0.82 } },
      { nodes: [1], origin: [12, 12], to: { scale: 0.55 } },
      { nodes: [2], from: { pathLength: 0, opacity: 0 }, to: { pathLength: 1, opacity: 1 } },
    ],
  }
);
