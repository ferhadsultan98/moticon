"use client";

import { createIcon } from "../core/createIcon";

export const MousePointer = /* @__PURE__ */ createIcon(
  "MousePointer",
  [
    ["path", { d: "M12.586 12.586 19 19" }],
    [
      "path",
      {
        d: "M3.688 3.037a.497.497 0 0 0-.651.651l6.5 15.999a.501.501 0 0 0 .947-.062l1.569-6.083a2 2 0 0 1 1.448-1.479l6.124-1.579a.5.5 0 0 0 .063-.947z",
      },
    ],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [3, 3],
        to: { scale: [1, 1.059, 0.73, 1.076, 0.973, 1] },
        duration: 0.4,
      },
    ],
  }
);
