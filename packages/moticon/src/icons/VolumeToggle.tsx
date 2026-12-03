"use client";

import { createIcon } from "../core/createIcon";

export const VolumeToggle = /* @__PURE__ */ createIcon(
  "VolumeToggle",
  [
    [
      "path",
      {
        d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      },
    ],
    ["path", { d: "M16 9a5 5 0 0 1 0 6" }],
    ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728" }],
    ["line", { x1: "22", x2: "16", y1: "9", y2: "15" }],
    ["line", { x1: "16", x2: "22", y1: "9", y2: "15" }],
  ],
  {
    mode: "hold",
    toggle: true,
    parts: [
      { nodes: [1, 2], origin: [11, 12], to: { scale: 0.5, opacity: 0 } },
      {
        nodes: [3],
        from: { pathLength: 0, opacity: 0 },
        to: { pathLength: 1, opacity: 1 },
        delay: 0.06,
      },
      {
        nodes: [4],
        from: { pathLength: 0, opacity: 0 },
        to: { pathLength: 1, opacity: 1 },
        delay: 0.12,
      },
    ],
  }
);
