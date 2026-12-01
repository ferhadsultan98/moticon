"use client";

import { createIcon } from "../core/createIcon";

export const HelpCircle = /* @__PURE__ */ createIcon(
  "HelpCircle",
  [
    ["circle", { cx: "12", cy: "12", r: "10" }],
    ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" }],
    ["path", { d: "M12 17h.01" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1, 2],
        origin: [12, 12],
        to: { rotate: [0, -15, 13, -9, 4.5, -1.5, 0] },
        duration: 0.7,
      },
    ],
  }
);
