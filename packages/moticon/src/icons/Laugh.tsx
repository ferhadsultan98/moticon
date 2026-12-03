"use client";

import { createIcon } from "../core/createIcon";

export const Laugh = /* @__PURE__ */ createIcon(
  "Laugh",
  [
    ["path", { d: "M15 10V9" }],
    [
      "path",
      {
        d: "M7.084 14.302a5.12 5.12 0 009.833 0 .24.24 0 00-.235-.302H7.32a.24.24 0 00-.235.302",
      },
    ],
    ["path", { d: "M9 10V9" }],
    ["circle", { cx: "12", cy: "12", r: "10" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 21],
        to: { rotate: [0, -5, 5, -4, 4, -2, 0] },
        duration: 0.9,
      },
      {
        nodes: [1],
        origin: [12, 15],
        to: { scaleY: [1, 1.3, 0.85, 1.25, 0.9, 1] },
        duration: 0.9,
      },
      { nodes: [0, 2], origin: [12, 9.5], to: { scaleY: [1, 0.2, 1, 0.2, 1] }, duration: 0.9 },
    ],
  }
);
