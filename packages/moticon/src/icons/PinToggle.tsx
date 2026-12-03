"use client";

import { createIcon } from "../core/createIcon";

export const PinToggle = /* @__PURE__ */ createIcon(
  "PinToggle",
  [
    ["path", { d: "M12 17v5" }],
    [
      "path",
      {
        d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z",
      },
    ],
    ["path", { d: "m2 2 20 20" }],
  ],
  {
    mode: "hold",
    toggle: true,
    parts: [
      { nodes: [0, 1], origin: [12, 22], to: { y: -1.5 } },
      {
        nodes: [2],
        from: { pathLength: 0, opacity: 0 },
        to: { pathLength: 1, opacity: 1 },
        delay: 0.04,
      },
    ],
  }
);
