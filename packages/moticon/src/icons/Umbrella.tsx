"use client";

import { createIcon } from "../core/createIcon";

export const Umbrella = /* @__PURE__ */ createIcon(
  "Umbrella",
  [
    ["path", { d: "M12 13v7a2 2 0 0 0 4 0" }],
    ["path", { d: "M12 2v2" }],
    [
      "path",
      { d: "M20.992 13a1 1 0 0 0 .97-1.274 10.284 10.284 0 0 0-19.923 0A1 1 0 0 0 3 13z" },
    ],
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
        origin: [12, 13],
        to: { scaleX: [1, 0.968, 1.144, 0.96, 1.014, 1], scaleY: [1, 1.032, 0.856, 1.04, 0.986, 1] },
        duration: 0.6,
      },
    ],
  }
);
