"use client";

import { createIcon } from "../core/createIcon";

export const Eye = /* @__PURE__ */ createIcon(
  "Eye",
  [
    [
      "path",
      {
        d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      },
    ],
    ["circle", { cx: "12", cy: "12", r: "3" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { scaleY: [1, 0.05, 1.1, 1] },
        duration: 0.4,
        times: [0, 0.4, 0.75, 1],
      },
    ],
  }
);
