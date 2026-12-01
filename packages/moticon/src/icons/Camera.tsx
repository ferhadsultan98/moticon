"use client";

import { createIcon } from "../core/createIcon";

export const Camera = /* @__PURE__ */ createIcon(
  "Camera",
  [
    [
      "path",
      {
        d: "M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",
      },
    ],
    ["circle", { cx: "12", cy: "13", r: "3" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { scale: [1, 1.012, 0.946, 1.015, 0.995, 1] },
        duration: 0.45,
      },
      {
        nodes: [1],
        origin: [12, 13],
        to: { scale: [1, 1.11, 0.5, 1.14, 0.95, 1] },
        duration: 0.45,
      },
    ],
  }
);
