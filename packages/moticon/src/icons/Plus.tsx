"use client";

import { createIcon } from "../core/createIcon";

export const Plus = /* @__PURE__ */ createIcon(
  "Plus",
  [["path", { d: "M5 12h14" }], ["path", { d: "M12 5v14" }]],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { rotate: [0, -7.2, 95.4, 88.2, 90] },
        duration: 0.6,
        times: [0, 0.18, 0.7, 0.86, 1],
      },
    ],
  }
);
