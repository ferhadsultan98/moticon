"use client";

import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import * as Icons3D from "@moticon/react/3d";
import type { Moticon3DHandle, MoticonIcon3D } from "@moticon/react/3d";
import { iconComponents } from "@/lib/icons";

export interface Icon3DHandle {
  play(): void;
  /** Hold or release a pose (for icons that lean into a pose while active). */
  setActive(active: boolean): void;
  snapshot(size?: number): string | null;
  /** The icon at rest as a .glb file, in its current colors. */
  glb(): Promise<ArrayBuffer | null>;
}

const shapes = Icons3D as unknown as Record<string, MoticonIcon3D | undefined>;

/**
 * The site's 3D icon: @moticon/react/3d's own component, filling its box, with
 * a placeholder until the shape is drawn — the pre-rendered image of the icon
 * in its own colors (like a 3D viewer's poster), or the flat icon for other colors.
 */
export const Icon3D = forwardRef<
  Icon3DHandle,
  {
    name: string;
    className?: string;
    color?: string;
    accent?: string;
    speed?: number;
    /** "auto": the link or button around it; "none": only through the ref. */
    trigger?: "auto" | "none";
    /** Size of the flat icon shown until 3D is ready, or when WebGL is missing. */
    fallbackSize?: number;
    /** Show a placeholder until 3D is ready. Turn off when an image sits underneath. */
    fallback?: boolean;
    /** Play (and hold a pose) as soon as the 3D shape exists. */
    playOnMount?: boolean;
    /** Called once the 3D shape has been built and drawn. */
    onBuilt?: () => void;
  }
>(function Icon3D(
  {
    name,
    className = "",
    color,
    accent,
    speed = 1,
    trigger = "auto",
    fallbackSize = 48,
    fallback = true,
    playOnMount = false,
    onBuilt,
  },
  ref
) {
  const shape = useRef<Moticon3DHandle>(null);
  const [built, setBuilt] = useState(false);
  const Shape = shapes[name];
  const Flat = iconComponents[name];
  const defaults = Shape?.colors;
  // The pre-rendered images use each icon's own colors, so other colors get the flat icon.
  const [ownColors] = useState(
    () => !color || !defaults || (color === defaults.color && (!accent || accent === defaults.accent))
  );
  const poster = fallback && ownColors ? `/3d/${name}.webp` : undefined;

  useImperativeHandle(ref, () => ({
    play: () => shape.current?.start(),
    setActive: (active: boolean) => (active ? shape.current?.start() : shape.current?.stop()),
    snapshot: (size = 1024) => shape.current?.snapshot(size) ?? null,
    glb: async () => (shape.current ? shape.current.glb() : null),
  }));

  if (!Shape) return null;

  return (
    <div className={`relative ${className}`} data-3d-view>
      {Flat && fallback && !poster && (
        <span
          className={`pointer-events-none absolute inset-0 flex items-center justify-center text-foreground transition-opacity duration-300 ${
            built ? "opacity-0" : "opacity-40"
          }`}
          aria-hidden="true"
        >
          <Flat size={fallbackSize} strokeWidth={1.75} trigger="none" />
        </span>
      )}
      <Shape
        ref={shape}
        size="100%"
        color={color}
        accent={accent}
        speed={speed}
        trigger={trigger}
        poster={poster}
        onReady={() => {
          setBuilt(true);
          if (playOnMount) shape.current?.start();
          onBuilt?.();
        }}
        style={{ position: "absolute", inset: 0, display: "block" }}
      />
    </div>
  );
});
