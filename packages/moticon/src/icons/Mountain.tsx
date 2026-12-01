"use client";

import { createIcon } from "../core/createIcon";

export const Mountain = /* @__PURE__ */ createIcon(
  "Mountain",
  [["path", { d: "m8 3 4 8 5-5 5 15H2L8 3z" }]],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 21],
        to: { scaleY: [1, 0.976, 1.108, 0.97, 1.011, 1] },
        duration: 0.7,
      },
    ],
  }
);
