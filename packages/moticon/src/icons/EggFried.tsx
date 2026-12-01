"use client";

import { createIcon } from "../core/createIcon";

export const EggFried = /* @__PURE__ */ createIcon(
  "EggFried",
  [
    [
      "path",
      {
        d: "M3 8c0-3.5 2.5-6 6.5-6 5 0 4.83 3 7.5 5s5 2 5 6c0 4.5-2.5 6.5-7 6.5-2.5 0-2.5 2.5-6 2.5s-7-2-7-5.5c0-3 1.5-3 1.5-5C3.5 10 3 9 3 8Z",
      },
    ],
    ["circle", { cx: "11.5", cy: "12.5", r: "3.5" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { rotate: [0, -7.5, 6.5, -4.5, 2.25, -0.75, 0] },
        duration: 0.7,
      },
      {
        nodes: [1],
        origin: [11.5, 12.5],
        to: { scale: [1, 0.924, 1.216, 0.946, 1.022, 1] },
        duration: 0.6,
      },
    ],
  }
);
