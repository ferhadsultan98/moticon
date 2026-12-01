"use client";

import { createIcon } from "../core/createIcon";

export const Flashlight = /* @__PURE__ */ createIcon(
  "Flashlight",
  [
    [
      "path",
      {
        d: "M17 2a1 1 0 0 1 1 1v4a3 3 0 0 1-.6 1.8l-.6.8A4 4 0 0 0 16 12v8a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-8a4 4 0 0 0-.8-2.4l-.6-.8A3 3 0 0 1 6 7V3a1 1 0 0 1 1-1z",
      },
    ],
    ["path", { d: "M6 6h12" }],
    ["path", { d: "M12 13v1" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 22],
        to: { rotate: [0, -6, 5.2, -3.6, 1.8, -0.6, 0] },
        duration: 0.7,
      },
      {
        nodes: [2],
        origin: [12, 13.5],
        to: { scale: [1, 0.568, 1.96, 0.827, 1.058, 1] },
        duration: 0.45,
      },
    ],
  }
);
