"use client";

import { createIcon } from "../core/createIcon";

export const Pencil = /* @__PURE__ */ createIcon(
  "Pencil",
  [
    [
      "path",
      {
        d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      },
    ],
    ["path", { d: "m15 5 4 4" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [3, 21],
        to: { rotate: [0, -12, 6, 0], x: [0, 1.6, -1.6, 0] },
        duration: 0.8,
      },
    ],
  }
);
