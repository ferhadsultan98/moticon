"use client";

import { createIcon } from "../core/createIcon";

export const Clock = /* @__PURE__ */ createIcon(
  "Clock",
  [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "M12 6v6l4 2" }]],
  {
    mode: "once",
    parts: [
      {
        nodes: [1],
        origin: [12, 12],
        to: { rotate: [0, -28.8, 381.6, 352.8, 360] },
        duration: 1.1,
        times: [0, 0.18, 0.7, 0.86, 1],
      },
    ],
  }
);
