"use client";

import { createIcon } from "../core/createIcon";

export const Thermometer = /* @__PURE__ */ createIcon(
  "Thermometer",
  [["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" }]],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 18],
        to: { rotate: [0, -7.5, 6.5, -4.5, 2.25, -0.75, 0] },
        duration: 0.7,
      },
    ],
  }
);
