"use client";

import { createIcon } from "../core/createIcon";

export const CheckboxToggle = /* @__PURE__ */ createIcon(
  "CheckboxToggle",
  [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }],
    ["path", { d: "m9 12 2 2 4-4" }],
  ],
  {
    mode: "hold",
    toggle: true,
    parts: [
      {
        nodes: [0],
        origin: [12, 12],
        to: { scale: [1, 0.88, 1.04, 1] },
        duration: 0.4,
        times: [0, 0.3, 0.7, 1],
      },
      {
        nodes: [1],
        from: { pathLength: 0, opacity: 0 },
        to: { pathLength: 1, opacity: 1 },
        delay: 0.08,
      },
    ],
  }
);
