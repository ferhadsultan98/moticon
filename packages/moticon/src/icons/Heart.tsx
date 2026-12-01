"use client";

import { createIcon } from "../core/createIcon";

export const Heart = /* @__PURE__ */ createIcon(
  "Heart",
  [
    [
      "path",
      {
        d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
      },
    ],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { scale: [1, 1.204, 0.939, 1.143, 0.98, 1] },
        duration: 0.85,
      },
    ],
  }
);
