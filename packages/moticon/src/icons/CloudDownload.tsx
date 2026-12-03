"use client";

import { createIcon } from "../core/createIcon";

export const CloudDownload = /* @__PURE__ */ createIcon(
  "CloudDownload",
  [
    ["path", { d: "M12 13v8l-4-4" }],
    ["path", { d: "m12 21 4-4" }],
    ["path", { d: "M4.393 15.269A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.436 8.284" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [0, 1],
        to: { y: [0, 3.5, 3.5, -2.5, 0], opacity: [1, 0, 0, 0, 1] },
        duration: 1,
        times: [0, 0.4, 0.45, 0.5, 1],
      },
      { nodes: [2], origin: [12, 12], to: { scale: [1, 1.04, 1] }, duration: 0.5 },
    ],
  }
);
