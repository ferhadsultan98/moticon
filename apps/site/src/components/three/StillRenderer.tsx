"use client";

import { useState } from "react";
import { iconMeta } from "@/lib/icons";

export const STILL_SIZE = 320;

export function StillRenderer() {
  const [done, setDone] = useState(0);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run() {
    setRunning(true);
    setError(null);
    const { render3DImage, ...shapes } = await import("@moticon/react/3d");
    let count = 0;
    for (const meta of iconMeta) {
      const Shape = (shapes as unknown as Record<string, Parameters<typeof render3DImage>[0]>)[meta.name];
      // Each 3D icon's own colors, at the camera distance the live shapes use.
      const dataUrl = Shape ? render3DImage(Shape, { size: STILL_SIZE, type: "image/webp", quality: 0.9 }) : null;
      if (!dataUrl) {
        setError(`Could not render ${meta.name}. Is WebGL available in this browser?`);
        break;
      }
      const res = await fetch("/api/dev/3d-still", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: meta.name, dataUrl }),
      });
      if (!res.ok) {
        setError(`Saving ${meta.name} failed: ${res.status}`);
        break;
      }
      count++;
      setDone(count);
    }
    setRunning(false);
  }

  return (
    <main className="mx-auto max-w-xl px-4 py-16">
      <h1 className="font-display text-3xl font-bold">Render 3D stills</h1>
      <p className="mt-3 text-sm text-muted">
        Saves a {STILL_SIZE} px transparent WebP of every icon to public/3d. Development only.
      </p>
      <button type="button" className="btn btn-primary mt-6" onClick={run} disabled={running}>
        {running ? "Rendering…" : "Render all icons"}
      </button>
      <p id="render-status" className="num mt-4 text-sm">
        {done} / {iconMeta.length}
      </p>
      {error && <p className="mt-2 text-sm text-[#d92d20]">{error}</p>}
    </main>
  );
}
