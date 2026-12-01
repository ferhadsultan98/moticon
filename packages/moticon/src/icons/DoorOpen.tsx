"use client";

import { createIcon } from "../core/createIcon";

export const DoorOpen = /* @__PURE__ */ createIcon(
  "DoorOpen",
  [
    ["path", { d: "M11 20H2" }],
    ["path", { d: "M11 4H8a2 2 0 0 0-2 2v14" }],
    ["path", { d: "M22 20h-3" }],
    [
      "path",
      {
        d: "M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z",
      },
    ],
    ["path", { d: "M14 12h.01" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [3, 4],
        origin: [11, 12],
        to: { scaleX: [1, 1.099, 0.55, 1.126, 0.955, 1] },
        duration: 0.8,
      },
    ],
  }
);
