"use client";

import { createIcon } from "../core/createIcon";

export const Utensils = /* @__PURE__ */ createIcon(
  "Utensils",
  [
    ["path", { d: "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" }],
    ["path", { d: "M7 2v20" }],
    ["path", { d: "M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [0, 1], to: { x: [0, 0.352, -1.6, 0.448, -0.16, 0] }, duration: 0.6 },
      { nodes: [2], to: { x: [0, -0.352, 1.6, -0.448, 0.16, 0] }, duration: 0.6 },
    ],
  }
);
