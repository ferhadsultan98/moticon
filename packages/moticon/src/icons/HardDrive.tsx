"use client";

import { createIcon } from "../core/createIcon";

export const HardDrive = /* @__PURE__ */ createIcon(
  "HardDrive",
  [
    [
      "path",
      {
        d: "M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
      },
    ],
    ["path", { d: "M21.946 12.013H2.054" }],
    ["path", { d: "M6 16h.01" }],
    ["path", { d: "M10 16h.01" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: "all", to: { x: [0, -0.8, 0.8, -0.55, 0.3, -0.1, 0] }, duration: 0.5 },
      { nodes: [2], to: { opacity: [1, 0.1, 1, 0.1, 1] }, duration: 0.8, delay: 0 },
      { nodes: [3], to: { opacity: [1, 0.1, 1, 0.1, 1] }, duration: 0.8, delay: 0.1 },
    ],
  }
);
