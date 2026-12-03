"use client";

import { createIcon } from "../core/createIcon";

export const ThumbsUpToggle = /* @__PURE__ */ createIcon(
  "ThumbsUpToggle",
  [
    [
      "path",
      {
        d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z",
      },
    ],
    ["path", { d: "M7 10v12" }],
    [
      "path",
      {
        d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z",
        fill: "currentColor",
      },
    ],
  ],
  {
    mode: "hold",
    toggle: true,
    parts: [
      {
        nodes: [0, 1, 2],
        origin: [7, 22],
        to: { rotate: [0, -12, 4, 0] },
        duration: 0.45,
        times: [0, 0.35, 0.7, 1],
      },
      {
        nodes: [2],
        origin: [12, 13],
        from: { scale: 0, opacity: 0 },
        to: { scale: 1, opacity: 1 },
      },
    ],
  }
);
