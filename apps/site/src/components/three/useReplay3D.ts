"use client";

import { useCallback, useEffect, useRef, type RefObject } from "react";
import type { Icon3DHandle } from "@/components/three/Icon3D";

/**
 * Plays a 3D icon through its ref: on demand, and every `interval` ms while
 * `target` is on screen, starting once the shape has been drawn (`ready`).
 * Pose icons lean in and settle back after a beat.
 */
export function useReplay3D(
  ref: RefObject<Icon3DHandle | null>,
  target: RefObject<HTMLElement | null>,
  { hold, ready, interval = 2600, key = null }: { hold: boolean; ready: boolean; interval?: number; key?: unknown }
) {
  const holdTimer = useRef<number | undefined>(undefined);

  const replay = useCallback(() => {
    const handle = ref.current;
    if (!handle) return;
    handle.play();
    if (hold) {
      window.clearTimeout(holdTimer.current);
      holdTimer.current = window.setTimeout(() => ref.current?.setActive(false), 1100);
    }
  }, [hold, ref]);

  useEffect(() => {
    if (!ready) return;
    replay();
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    if (target.current) observer.observe(target.current);
    const timer = window.setInterval(() => {
      if (visible && document.visibilityState === "visible") replay();
    }, interval);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(holdTimer.current);
      observer.disconnect();
    };
  }, [ready, replay, interval, target, key]);

  return replay;
}
