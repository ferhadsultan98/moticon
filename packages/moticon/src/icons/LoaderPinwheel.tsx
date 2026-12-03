"use client";

import { createIcon } from "../core/createIcon";

export const LoaderPinwheel = /* @__PURE__ */ createIcon(
  "LoaderPinwheel",
  [
    ["path", { d: "M22 12a1 1 0 0 1-10 0 1 1 0 0 0-10 0" }],
    ["path", { d: "M7 20.7a1 1 0 1 1 5-8.7 1 1 0 1 0 5-8.6" }],
    ["path", { d: "M7 3.3a1 1 0 1 1 5 8.6 1 1 0 1 0 5 8.6" }],
    ["circle", { cx: "12", cy: "12", r: "10" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0, 1, 2],
        origin: [12, 12],
        to: { rotate: [0, 360] },
        duration: 1,
        ease: [0.65, 0, 0.35, 1],
      },
    ],
  }
);
