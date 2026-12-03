"use client";

import { createIcon } from "../core/createIcon";

export const AudioWaveform = /* @__PURE__ */ createIcon(
  "AudioWaveform",
  [
    [
      "path",
      {
        d: "M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2",
      },
    ],
  ],
  {
    mode: "once",
    parts: [
      {
        nodes: "all",
        origin: [12, 12],
        to: { scaleY: [1, 0.55, 1.12, 0.75, 1] },
        duration: 0.9,
      },
    ],
  }
);
