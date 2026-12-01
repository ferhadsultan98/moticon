"use client";

import { createIcon } from "../core/createIcon";

export const PhoneOutgoing = /* @__PURE__ */ createIcon(
  "PhoneOutgoing",
  [
    [
      "path",
      {
        d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
      },
    ],
    ["path", { d: "m16 8 6-6" }],
    ["path", { d: "M22 8V2h-6" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1, 2],
        to: { x: [0, -0.528, 2.4, -0.672, 0.24, 0], y: [0, 0.528, -2.4, 0.672, -0.24, 0] },
        duration: 0.6,
      },
    ],
  }
);
