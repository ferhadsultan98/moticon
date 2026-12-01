"use client";

import { createIcon } from "../core/createIcon";

export const Music = /* @__PURE__ */ createIcon(
  "Music",
  [
    ["path", { d: "M9 18V5l12-2v13" }],
    ["circle", { cx: "6", cy: "18", r: "3" }],
    ["circle", { cx: "18", cy: "16", r: "3" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { rotate: [0, -12, 9, 0], y: [0, -1.6, 0, 0] },
        duration: 0.9,
      },
    ],
  }
);
