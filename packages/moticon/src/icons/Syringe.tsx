"use client";

import { createIcon } from "../core/createIcon";

export const Syringe = /* @__PURE__ */ createIcon(
  "Syringe",
  [
    ["path", { d: "m18 2 4 4" }],
    ["path", { d: "m17 7 3-3" }],
    ["path", { d: "M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5" }],
    ["path", { d: "m9 11 4 4" }],
    ["path", { d: "m5 19-3 3" }],
    ["path", { d: "m14 4 6 6" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0, 1],
        to: { x: [0, 0.422, -1.92, 0.538, -0.192, 0], y: [0, -0.422, 1.92, -0.538, 0.192, 0] },
        duration: 0.6,
      },
    ],
  }
);
