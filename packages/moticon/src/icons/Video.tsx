"use client";

import { createIcon } from "../core/createIcon";

export const Video = /* @__PURE__ */ createIcon(
  "Video",
  [
    ["rect", { rx: "2", x: "2", y: "6", width: "14", height: "12" }],
    [
      "path",
      { d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" },
    ],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: [1],
        origin: [16, 12],
        to: { scaleX: [1, 0.921, 1.36, 0.899, 1.036, 1] },
        duration: 0.6,
      },
    ],
  }
);
