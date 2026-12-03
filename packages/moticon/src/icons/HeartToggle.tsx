"use client";

import { createIcon } from "../core/createIcon";

export const HeartToggle = /* @__PURE__ */ createIcon(
  "HeartToggle",
  [
    [
      "path",
      {
        d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
      },
    ],
    [
      "path",
      {
        d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
        fill: "currentColor",
      },
    ],
  ],
  {
    mode: "hold",
    toggle: true,
    parts: [
      {
        nodes: [0],
        origin: [12, 13],
        to: { scale: [1, 0.86, 1.08, 1] },
        duration: 0.42,
        times: [0, 0.3, 0.7, 1],
      },
      {
        nodes: [1],
        origin: [12, 13],
        from: { scale: 0, opacity: 0 },
        to: { scale: 1, opacity: 1 },
      },
    ],
  }
);
