"use client";

import { createIcon } from "../core/createIcon";

export const VideoToggle = /* @__PURE__ */ createIcon(
  "VideoToggle",
  [
    [
      "path",
      { d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" },
    ],
    ["rect", { x: "2", y: "6", width: "14", height: "12", rx: "2" }],
    ["path", { d: "m2 2 20 20" }],
  ],
  {
    mode: "hold",
    toggle: true,
    parts: [
      { nodes: [0, 1], origin: [12, 12], to: { scale: 0.92 } },
      {
        nodes: [2],
        from: { pathLength: 0, opacity: 0 },
        to: { pathLength: 1, opacity: 1 },
        delay: 0.04,
      },
    ],
  }
);
