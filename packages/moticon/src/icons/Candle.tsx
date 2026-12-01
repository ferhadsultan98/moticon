"use client";

import { createIcon } from "../core/createIcon";

export const Candle = /* @__PURE__ */ createIcon(
  "Candle",
  [
    ["rect", {x: "8", y: "9", width: "8", height: "12", rx: "1"}],
    ["path", {d: "M12 9V7"}],
    ["path", {d: "M12 7c1.5-1 2-2.2 0-4-2 1.8-1.5 3-0 4Z"}],
  ],
  {
    mode: "once",
    parts: [
      {nodes: [2], origin: [12, 7], to: {scaleY: [1, 0.8, 1.35, 0.9, 1.15, 1], scaleX: [1, 1.12, 0.85, 1.05, 0.95, 1], rotate: [0, -6, 8, -5, 2, 0]}, duration: 1},
    ],
  }
);
