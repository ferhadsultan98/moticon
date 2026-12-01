"use client";

import { createIcon } from "../core/createIcon";

export const Egg = /* @__PURE__ */ createIcon(
  "Egg",
  [["path", { d: "M12 2C8 2 4 8 4 14a8 8 0 0 0 16 0c0-6-4-12-8-12" }]],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 22],
        to: { rotate: [0, -12, 10.4, -7.2, 3.6, -1.2, 0] },
        duration: 0.7,
      },
    ],
  }
);
