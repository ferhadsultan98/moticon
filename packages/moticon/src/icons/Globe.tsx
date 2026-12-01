"use client";

import { createIcon } from "../core/createIcon";

export const Globe = /* @__PURE__ */ createIcon(
  "Globe",
  [
    ["circle", { cx: "12", cy: "12", r: "10" }],
    ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" }],
    ["path", { d: "M2 12h20" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1],
        origin: [12, 12],
        to: { scaleX: [1, 1.44, -1, 1.56, 0.8, 1] },
        duration: 1.1,
      },
    ],
  }
);
