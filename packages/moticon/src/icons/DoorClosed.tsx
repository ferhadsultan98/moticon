"use client";

import { createIcon } from "../core/createIcon";

export const DoorClosed = /* @__PURE__ */ createIcon(
  "DoorClosed",
  [
    ["path", { d: "M10 12h.01" }],
    ["path", { d: "M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14" }],
    ["path", { d: "M2 20h20" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1, 0],
        origin: [6, 12],
        to: { scaleX: [1, 1.059, 0.73, 1.076, 0.973, 1] },
        duration: 0.7,
      },
    ],
  }
);
