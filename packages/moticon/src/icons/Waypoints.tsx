"use client";

import { createIcon } from "../core/createIcon";

export const Waypoints = /* @__PURE__ */ createIcon(
  "Waypoints",
  [
    ["path", { d: "m10.586 5.414-5.172 5.172" }],
    ["path", { d: "m18.586 13.414-5.172 5.172" }],
    ["path", { d: "M6 12h12" }],
    ["circle", { cx: "12", cy: "20", r: "2" }],
    ["circle", { cx: "20", cy: "12", r: "2" }],
    ["circle", { cx: "12", cy: "4", r: "2" }],
    ["circle", { cx: "4", cy: "12", r: "2" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [5],
        origin: [12, 4],
        to: { scale: [1, 0.784, 1.48, 0.914, 1.029, 1] },
        duration: 0.4,
        delay: 0,
      },
      {
        nodes: [4],
        origin: [20, 12],
        to: { scale: [1, 0.784, 1.48, 0.914, 1.029, 1] },
        duration: 0.4,
        delay: 0.1,
      },
      {
        nodes: [3],
        origin: [12, 20],
        to: { scale: [1, 0.784, 1.48, 0.914, 1.029, 1] },
        duration: 0.4,
        delay: 0.2,
      },
      {
        nodes: [6],
        origin: [4, 12],
        to: { scale: [1, 0.784, 1.48, 0.914, 1.029, 1] },
        duration: 0.4,
        delay: 0.3,
      },
    ],
  }
);
