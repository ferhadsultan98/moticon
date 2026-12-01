"use client";

import { createIcon } from "../core/createIcon";

export const Move = /* @__PURE__ */ createIcon(
  "Move",
  [
    ["path", { d: "M12 2v20" }],
    ["path", { d: "M2 12h20" }],
    ["path", { d: "m9 5 3-3 3 3" }],
    ["path", { d: "m15 19-3 3-3-3" }],
    ["path", { d: "m19 9 3 3-3 3" }],
    ["path", { d: "m5 9-3 3 3 3" }],
  ],
  {
    mode: "hold",
    parts: [
      { nodes: [2], to: { y: -2.4 } },
      { nodes: [3], to: { y: 2.4 } },
      { nodes: [4], to: { x: 2.4 } },
      { nodes: [5], to: { x: -2.4 } },
    ],
  }
);
