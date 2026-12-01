"use client";

import { createIcon } from "../core/createIcon";

export const Play = /* @__PURE__ */ createIcon(
  "Play",
  [
    [
      "path",
      {
        d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
      },
    ],
  ],
  {
    mode: "once",
    parts: [{ nodes: "all", origin: [12, 12], to: { scale: [1, 0.784, 1.072, 1] }, duration: 0.5 }],
  }
);
