"use client";

import { createIcon } from "../core/createIcon";

export const Crown = /* @__PURE__ */ createIcon(
  "Crown",
  [
    [
      "path",
      {
        d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",
      },
    ],
    ["path", { d: "M5 21h14" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0],
        origin: [12, 17],
        to: { y: [0, -3, -3, 0.5, 0], rotate: [0, -5, 4, 0, 0] },
        duration: 0.8,
        times: [0, 0.3, 0.5, 0.75, 1],
      },
      {
        nodes: [1],
        origin: [12, 21],
        to: { scaleX: [1, 1, 1, 1.12, 1] },
        duration: 0.8,
        times: [0, 0.3, 0.5, 0.75, 1],
      },
    ],
  }
);
