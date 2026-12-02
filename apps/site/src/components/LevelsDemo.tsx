"use client";

import { useState } from "react";
import { Battery, BatteryFull, Gauge, Signal, Volume2, Wifi } from "@moticon/react";

const ICONS = [
  { name: "Wifi", Icon: Wifi },
  { name: "Signal", Icon: Signal },
  { name: "Volume2", Icon: Volume2 },
  { name: "BatteryFull", Icon: BatteryFull },
  { name: "Battery", Icon: Battery },
  { name: "Gauge", Icon: Gauge },
];

/** Every level-aware icon driven by one slider. */
export function LevelsDemo() {
  const [value, setValue] = useState(0.6);
  return (
    <div className="motion-preview-surface rounded-2xl border border-border p-5 sm:p-6">
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
        {ICONS.map(({ name, Icon }) => (
          <div key={name} className="flex flex-col items-center gap-2 rounded-xl bg-surface/80 px-2 py-4">
            <Icon size={36} strokeWidth={1.75} value={value} trigger="none" />
            <span className="text-xs text-muted">{name}</span>
          </div>
        ))}
      </div>
      <label className="mt-5 block">
        <span className="mb-2 flex justify-between text-sm">
          <span className="text-muted">value</span>
          <span className="num font-mono">{value.toFixed(2)}</span>
        </span>
        <input
          id="levels-demo"
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="w-full"
        />
      </label>
    </div>
  );
}
