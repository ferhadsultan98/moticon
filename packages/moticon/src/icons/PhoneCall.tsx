"use client";

import { createIcon } from "../core/createIcon";

export const PhoneCall = /* @__PURE__ */ createIcon(
  "PhoneCall",
  [
    [
      "path",
      {
        d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
      },
    ],
    ["path", { d: "M13 6a5 5 0 0 1 5 5" }],
    ["path", { d: "M13 2a9 9 0 0 1 9 9" }],
  ],
  {
    mode: "once",
    parts: [
      { nodes: [0], origin: [12, 12], to: { rotate: [0, -9, 9, -6, 6, 0] }, duration: 0.6 },
      {
        nodes: [1],
        origin: [13, 11],
        to: { opacity: [1, 0.1, 1], scale: [1, 1.079, 0.64, 1.101, 0.964, 1] },
        duration: 0.55,
        delay: 0,
      },
      {
        nodes: [2],
        origin: [13, 11],
        to: { opacity: [1, 0.1, 1], scale: [1, 1.079, 0.64, 1.101, 0.964, 1] },
        duration: 0.55,
        delay: 0.09,
      },
    ],
  }
);
