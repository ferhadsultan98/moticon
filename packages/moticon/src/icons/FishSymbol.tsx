"use client";

import { createIcon } from "../core/createIcon";

export const FishSymbol = /* @__PURE__ */ createIcon(
  "FishSymbol",
  [["path", { d: "M2 16s9-15 20-4C11 23 2 8 2 8" }]],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { x: [0, -0.422, 1.92, -0.538, 0.192, 0], rotate: [0, -6, 6, 0] },
        duration: 0.9,
      },
    ],
  }
);
