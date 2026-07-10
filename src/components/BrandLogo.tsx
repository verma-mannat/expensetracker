import type { BrandKey } from "../hooks/useDashboardStats";

/**
 * Lightweight, stylized brand marks (brand-colored rounded tiles with a simple
 * glyph) — enough to read at a glance without reproducing trademarked artwork.
 */

interface BrandLogoProps {
  brand: BrandKey;
  size?: number;
}

const BRAND: Record<BrandKey, { bg: string; glyph: React.ReactNode }> = {
  spotify: {
    bg: "#1DB954",
    glyph: (
      <g fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
        <path d="M6 9.5c4-1.4 8-1 11.5 1" />
        <path d="M7 13c3.2-1 6.4-.6 9.2 1.1" />
        <path d="M8 16.2c2.4-.7 4.8-.4 6.8.8" />
      </g>
    ),
  },
  netflix: {
    bg: "#E50914",
    glyph: (
      <g fill="#fff">
        <path d="M8.5 5h2.4l4.6 9.6V5H18v14h-2.4l-4.6-9.6V19H8.5z" />
      </g>
    ),
  },
  apple: {
    bg: "#111111",
    glyph: (
      <g fill="#fff">
        <path d="M16.3 12.5c0-2 1.6-2.9 1.7-3-1-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7-.6 0-1.6-.7-2.6-.7-1.3 0-2.6.8-3.2 2-1.4 2.4-.4 6 1 8 .6 1 1.4 2 2.4 2 .9 0 1.3-.6 2.4-.6s1.4.6 2.4.6 1.7-.9 2.3-1.9c.7-1 1-2 1-2.1-.1 0-2-.8-2-3.1zM14.4 6.4c.5-.6.9-1.5.8-2.4-.8 0-1.7.5-2.2 1.2-.5.6-.9 1.5-.8 2.3.9.1 1.8-.5 2.2-1.1z" />
      </g>
    ),
  },
  adobe: {
    bg: "#FA0F00",
    glyph: (
      <g fill="#fff">
        <path d="M12 6.5 16.8 18h-3l-1.1-2.9h-2.6L12 12.4l1 2.6h.3L12 9.8 8.4 18h-3z" />
      </g>
    ),
  },
};

export default function BrandLogo({ brand, size = 40 }: BrandLogoProps) {
  const b = BRAND[brand];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      role="img"
      aria-label={brand}
      className="shrink-0"
    >
      <rect width="24" height="24" rx="7" fill={b.bg} />
      {b.glyph}
    </svg>
  );
}
