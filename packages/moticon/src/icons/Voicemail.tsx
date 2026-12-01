"use client";

import { createIcon } from "../core/createIcon";

export const Voicemail = /* @__PURE__ */ createIcon(
  "Voicemail",
  [
    ["line", { x1: "6", y1: "16", x2: "18", y2: "16" }],
    ["circle", { cx: "6", cy: "12", r: "4" }],
    ["circle", { cx: "18", cy: "12", r: "4" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1],
        origin: [6, 12],
        to: { scale: [1, 0.906, 1.27, 0.933, 1.027, 1] },
        duration: 0.5,
      },
      {
        nodes: [2],
        origin: [18, 12],
        to: { scale: [1, 0.906, 1.27, 0.933, 1.027, 1] },
        duration: 0.5,
        delay: 0.12,
      },
    ],
  }
);
