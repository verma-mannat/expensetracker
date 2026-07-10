import React from "react";
import { useCountUp } from "../hooks/useCountUp";

interface AnimatedNumberProps {
  value: number;
  /** render the tweened value — e.g. formatUSD */
  format?: (n: number) => string;
  /** animation length in ms */
  durationMs?: number;
}

/**
 * Count-up number. Tweens 0 → value on mount and formats every frame, so
 * currency/percent strings animate too. Respects prefers-reduced-motion.
 */
const AnimatedNumber = React.memo(function AnimatedNumber({
  value,
  format,
  durationMs,
}: AnimatedNumberProps) {
  const current = useCountUp(value, durationMs);
  return <>{format ? format(current) : Math.round(current).toLocaleString()}</>;
});

export default AnimatedNumber;
