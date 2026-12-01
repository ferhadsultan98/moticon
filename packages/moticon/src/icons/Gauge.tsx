"use client";

import { createIcon } from "../core/createIcon";

export const Gauge = /* @__PURE__ */ createIcon(
  "Gauge",
  [["path", { d: "M3.34 19a10 10 0 1 1 17.32 0" }], ["path", { d: "m12 14 4-4" }]],
  {
    mode: "once",
    parts: [{ nodes: [1], origin: [12, 14], to: { rotate: [0, -82.5, 22.5, 0] }, duration: 1 }],
  },
  { kind: "turn", node: 1, origin: [12, 14], from: -120, to: 120, drawn: 45 }
);
