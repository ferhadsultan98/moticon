"use client";

import { createIcon } from "../core/createIcon";

export const ThumbsUp = /* @__PURE__ */ createIcon(
  "ThumbsUp",
  [
    [
      "path",
      {
        d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z",
      },
    ],
    ["path", { d: "M7 10v12" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [7, 21],
        to: { rotate: [0, 3.3, -15, 4.2, -1.5, 0], y: [0, 0.528, -2.4, 0.672, -0.24, 0] },
        duration: 0.6,
      },
    ],
  }
);
