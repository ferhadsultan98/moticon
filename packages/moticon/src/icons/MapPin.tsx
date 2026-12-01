"use client";

import { createIcon } from "../core/createIcon";

export const MapPin = /* @__PURE__ */ createIcon(
  "MapPin",
  [
    [
      "path",
      {
        d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      },
    ],
    ["circle", { cx: "12", cy: "10", r: "3" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 22],
        to: {
          y: [0, 0.6, -4.25, 0, -0.75, 0],
          scaleY: [1, 0.86, 1.08, 0.9, 1.03, 1],
          scaleX: [1, 1.1, 0.95, 1.08, 0.99, 1],
        },
        duration: 0.75,
        times: [0, 0.14, 0.42, 0.66, 0.82, 1],
      },
      {
        nodes: [1],
        origin: [12, 10],
        to: { scale: [1, 0.856, 1.32, 0.942, 1.019, 1] },
        duration: 0.55,
        delay: 0.1,
      },
    ],
  }
);
