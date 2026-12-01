"use client";

import { createIcon } from "../core/createIcon";

export const Webcam = /* @__PURE__ */ createIcon(
  "Webcam",
  [
    ["circle", { cx: "12", cy: "10", r: "8" }],
    ["circle", { cx: "12", cy: "10", r: "3" }],
    ["path", { d: "M7 22h10" }],
    ["path", { d: "M12 22v-4" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1],
        origin: [12, 10],
        to: { scale: [1, 0.874, 1.36, 0.91, 1.036, 1] },
        duration: 0.5,
      },
    ],
  }
);
