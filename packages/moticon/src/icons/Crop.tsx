"use client";

import { createIcon } from "../core/createIcon";

export const Crop = /* @__PURE__ */ createIcon(
  "Crop",
  [["path", { d: "M6 2v14a2 2 0 0 0 2 2h14" }], ["path", { d: "M18 22V8a2 2 0 0 0-2-2H2" }]],
  {
    mode: "hold",
    parts: [{ nodes: [0], to: { x: 1.6, y: -1.6 } }, { nodes: [1], to: { x: -1.6, y: 1.6 } }],
  }
);
