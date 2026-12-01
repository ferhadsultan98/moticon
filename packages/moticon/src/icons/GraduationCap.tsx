"use client";

import { createIcon } from "../core/createIcon";

export const GraduationCap = /* @__PURE__ */ createIcon(
  "GraduationCap",
  [
    ["path", { d: "M22 10v6" }],
    ["path", { d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5" }],
    [
      "path",
      {
        d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",
      },
    ],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 22],
        to: {
          y: [0, 0.6, -2.55, 0, -0.45, 0],
          scaleY: [1, 0.86, 1.08, 0.9, 1.03, 1],
          scaleX: [1, 1.1, 0.95, 1.08, 0.99, 1],
        },
        duration: 0.75,
        times: [0, 0.14, 0.42, 0.66, 0.82, 1],
      },
      {
        nodes: [0],
        origin: [22, 10],
        to: { rotate: [0, -3.6, 16.8, -10.2, 5.4, -1.8, 0] },
        duration: 0.95,
        times: [0, 0.12, 0.32, 0.55, 0.74, 0.88, 1],
      },
    ],
  }
);
