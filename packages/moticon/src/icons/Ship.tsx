"use client";

import { createIcon } from "../core/createIcon";

export const Ship = /* @__PURE__ */ createIcon(
  "Ship",
  [
    ["path", {d: "M12 10.189V14"}],
    ["path", {d: "M12 2v3"}],
    ["path", {d: "M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"}],
    ["path", {d: "M19.38 20A11.6 11.6 0 0 0 21 14l-8.188-3.639a2 2 0 0 0-1.624 0L3 14a11.6 11.6 0 0 0 2.81 7.76"}],
    ["path", {d: "M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}],
  ],
  {
    mode: "once",
    parts: [
      {nodes: [0, 1, 2, 3], origin: [12, 16], to: {rotate: [0, -4, 6, -4, 2, 0], y: [0, 0.6, -0.8, 0.5, -0.2, 0]}, duration: 1.2},
      {nodes: [4], to: {x: [0, -1.2, 1.2, -0.6, 0]}, duration: 1.2, delay: 0.05},
    ],
  }
);
