"use client";

import { createIcon } from "../core/createIcon";

export const PlayToggle = /* @__PURE__ */ createIcon(
  "PlayToggle",
  [
    [
      "path",
      {
        d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
      },
    ],
    ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1" }],
    ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1" }],
  ],
  {
    mode: "hold",
    toggle: true,
    parts: [
      { nodes: [0], origin: [12, 12], to: { scale: 0.4, opacity: 0 } },
      {
        nodes: [1, 2],
        origin: [12, 12],
        from: { scale: 0.4, opacity: 0 },
        to: { scale: 1, opacity: 1 },
      },
    ],
  }
);
