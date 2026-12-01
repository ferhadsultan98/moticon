"use client";

import { createIcon } from "../core/createIcon";

export const Book = /* @__PURE__ */ createIcon(
  "Book",
  [
    [
      "path",
      {
        d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",
      },
    ],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 21],
        to: { y: [0, 0.528, -2.4, 0.672, -0.24, 0], rotate: [0, 1.65, -7.5, 2.1, -0.75, 0] },
        duration: 0.7,
      },
    ],
  }
);
