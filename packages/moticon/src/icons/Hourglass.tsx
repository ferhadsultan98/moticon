"use client";

import { createIcon } from "../core/createIcon";

export const Hourglass = /* @__PURE__ */ createIcon(
  "Hourglass",
  [
    ["path", { d: "M5 22h14" }],
    ["path", { d: "M5 2h14" }],
    [
      "path",
      { d: "M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" },
    ],
    ["path", { d: "M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" }],
    ["path", { stroke: "none", d: "M8.5 3h7l-3.5 4z", fill: "currentColor" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0, 1, 2, 3],
        origin: [12, 12],
        to: { rotate: [0, -14.4, 190.8, 176.4, 180] },
        duration: 1,
        times: [0, 0.18, 0.7, 0.86, 1],
      },
      { nodes: [4], to: { opacity: [1, 0, 0, 1] }, duration: 1, times: [0, 0.2, 0.8, 1] },
    ],
  }
);
