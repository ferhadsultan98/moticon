"use client";

import { createIcon } from "../core/createIcon";

export const Sunset = /* @__PURE__ */ createIcon(
  "Sunset",
  [
    ["path", { d: "m4.93 10.93 1.41 1.41" }],
    ["path", { d: "M2 18h2" }],
    ["path", { d: "M20 18h2" }],
    ["path", { d: "m19.07 10.93-1.41 1.41" }],
    ["path", { d: "M22 22H2" }],
    ["path", { d: "m16 6-4 4-4-4" }],
    ["path", { d: "M16 18a4 4 0 0 0-8 0" }],
    ["path", { d: "M12 10V2" }],
  ],
  {
    mode: "once",
    parts: [{ nodes: [5, 7], to: { y: [0, -0.528, 2.4, -0.672, 0.24, 0] }, duration: 0.7 }],
  }
);
