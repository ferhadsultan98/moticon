"use client";

import { createIcon } from "../core/createIcon";

export const Kanban = /* @__PURE__ */ createIcon(
  "Kanban",
  [["path", { d: "M5 3v14" }], ["path", { d: "M12 3v8" }], ["path", { d: "M19 3v18" }]],
  {
    mode: "once",
    parts: [
      {
        nodes: [0],
        origin: [12, 3],
        to: { scaleY: [1, 1.11, 0.5, 1.14, 0.95, 1] },
        duration: 0.6,
        delay: 0,
      },
      {
        nodes: [1],
        origin: [12, 3],
        to: { scaleY: [1, 1.11, 0.5, 1.14, 0.95, 1] },
        duration: 0.6,
        delay: 0.1,
      },
      {
        nodes: [2],
        origin: [12, 3],
        to: { scaleY: [1, 1.11, 0.5, 1.14, 0.95, 1] },
        duration: 0.6,
        delay: 0.2,
      },
    ],
  }
);
