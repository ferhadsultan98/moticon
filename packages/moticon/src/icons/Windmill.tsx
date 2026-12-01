"use client";

import { createIcon } from "../core/createIcon";

export const Windmill = /* @__PURE__ */ createIcon(
  "Windmill",
  [
    ["path", {d: "M12 11v10"}],
    ["path", {d: "M9 21h6"}],
    ["path", {d: "M12 9 5 6c-.6 3 .3 5.4 2.4 6.3z"}],
    ["path", {d: "m12 9 3 7c2.7-1.4 3.6-3.9 2.6-6.9z"}],
    ["path", {d: "M12 9 16 3c-2.9-1-5.4-.3-6.7 1.9z"}],
    ["circle", {cx: "12", cy: "9", r: "1.5"}],
  ],
  {
    mode: "once",
    parts: [
      {nodes: [2, 3, 4, 5], origin: [12, 9], to: {rotate: [0, -20, 370, 355, 360]}, duration: 1.4, times: [0, 0.15, 0.7, 0.86, 1]},
    ],
  }
);
