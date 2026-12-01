"use client";

import { createIcon } from "../core/createIcon";

export const Search = /* @__PURE__ */ createIcon(
  "Search",
  [["circle", { cx: "11", cy: "11", r: "8" }], ["path", { d: "m21 21-4.34-4.34" }]],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        to: { x: [0, 1.6, 0, -1.6, 0], y: [0, -1.6, -3.2, -1.6, 0] },
        duration: 1,
      },
    ],
  }
);
