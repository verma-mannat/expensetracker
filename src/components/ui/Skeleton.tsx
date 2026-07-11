import React from "react";

interface SkeletonProps {
  className?: string;
  /** Render as a circle (equal width/height expected via className). */
  circle?: boolean;
  style?: React.CSSProperties;
}

/**
 * Reusable shimmer skeleton block. Uses theme tokens so it reads correctly in
 * both light and dark mode. Compose it for any loading state.
 */
export default function Skeleton({ className = "", circle = false, style }: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      className={[
        "block animate-[skeletonShimmer_1.6s_ease-in-out_infinite] bg-[length:200%_100%]",
        circle ? "rounded-full" : "rounded-md",
        className,
      ].join(" ")}
      style={{
        backgroundImage:
          "linear-gradient(90deg, color-mix(in srgb, var(--color-muted) 18%, transparent) 25%, color-mix(in srgb, var(--color-muted) 32%, transparent) 37%, color-mix(in srgb, var(--color-muted) 18%, transparent) 63%)",
        ...style,
      }}
    />
  );
}

export { Skeleton };
