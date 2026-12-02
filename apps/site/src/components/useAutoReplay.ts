"use client";

import { useCallback, useEffect, useRef, type RefObject } from "react";
import type { MoticonHandle } from "@moticon/react";

/**
 * Plays an icon through its ref: once on demand, and every `interval` ms while
 * it is on screen (pass null to only play on demand).
 */
export function useAutoReplay(
  ref: RefObject<MoticonHandle | null>,
  mode: "once" | "hold",
  interval: number | null,
  key: unknown = null
) {
  const holdTimer = useRef<number | undefined>(undefined);

  const play = useCallback(() => {
    const handle = ref.current;
    if (!handle) return;
    handle.start();
    if (mode === "once") {
      handle.stop();
    } else {
      window.clearTimeout(holdTimer.current);
      holdTimer.current = window.setTimeout(() => ref.current?.stop(), 1100);
    }
  }, [mode, ref]);

  useEffect(() => {
    const first = window.setTimeout(play, 350);
    if (!interval) return () => window.clearTimeout(first);
    let visible = true;
    const element = ref.current?.element;
    const observer = element
      ? new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
        })
      : null;
    if (element) observer?.observe(element);
    const timer = window.setInterval(() => {
      if (visible && document.visibilityState === "visible") play();
    }, interval);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
      window.clearTimeout(holdTimer.current);
      observer?.disconnect();
    };
  }, [interval, play, ref, key]);

  return play;
}
