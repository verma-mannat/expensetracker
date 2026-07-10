import { useEffect, useRef, useState } from "react";

const prefersReduced =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Tweens 0 → `target` once on mount (and again whenever `target` changes).
 * Honors prefers-reduced-motion by snapping straight to the value.
 */
export function useCountUp(target: number, durationMs = 1100): number {
  const [value, setValue] = useState(prefersReduced ? target : 0);
  const frame = useRef<number>(0);

  useEffect(() => {
    if (prefersReduced) {
      setValue(target);
      return;
    }

    let start: number | null = null;
    const from = 0;

    const step = (ts: number) => {
      if (start === null) start = ts;
      const t = Math.min(1, (ts - start) / durationMs);
      setValue(from + (target - from) * easeOutCubic(t));
      if (t < 1) frame.current = requestAnimationFrame(step);
      else setValue(target);
    };

    frame.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame.current);
  }, [target, durationMs]);

  return value;
}
