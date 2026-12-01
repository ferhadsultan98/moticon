"use client";

import { createIcon } from "../core/createIcon";

export const SendHorizontal = /* @__PURE__ */ createIcon(
  "SendHorizontal",
  [
    [
      "path",
      {
        d: "M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z",
      },
    ],
    ["path", { d: "M6 12h16" }],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        to: { x: [0, 6.4, -6.4, 0], opacity: [1, 0, 0, 1] },
        duration: 0.9,
        times: [0, 0.4, 0.6, 1],
      },
    ],
  }
);
