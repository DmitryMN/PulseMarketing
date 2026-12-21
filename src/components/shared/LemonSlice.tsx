import React from "react";

import { cn } from "@/lib/utils";

interface LemonSliceProps {
  className?: string;
  /** "slice" — круглая долька, "half" — половинка лимона */
  variant?: "slice" | "half";
}

const CENTER = 50;

function wedgePath(
  startDeg: number,
  endDeg: number,
  radius: number,
  gap = 5
): string {
  const start = ((startDeg + gap) * Math.PI) / 180;
  const end = ((endDeg - gap) * Math.PI) / 180;
  const x1 = CENTER + radius * Math.cos(start);
  const y1 = CENTER + radius * Math.sin(start);
  const x2 = CENTER + radius * Math.cos(end);
  const y2 = CENTER + radius * Math.sin(end);

  return [
    `M ${CENTER} ${CENTER}`,
    `L ${x1.toFixed(2)} ${y1.toFixed(2)}`,
    `A ${radius} ${radius} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`,
    "Z",
  ].join(" ");
}

const SLICE_WEDGES = Array.from({ length: 8 }, (_, index) =>
  wedgePath(index * 45 - 90, (index + 1) * 45 - 90, 38)
);

const HALF_WEDGES = Array.from({ length: 5 }, (_, index) =>
  wedgePath(180 + index * 36, 180 + (index + 1) * 36, 38)
);

/** Декоративная долька лимона (чистый SVG, без внешних ассетов) */
export function LemonSlice({ className, variant = "slice" }: LemonSliceProps) {
  if (variant === "half") {
    return (
      <svg
        viewBox="0 0 100 56"
        fill="none"
        aria-hidden="true"
        className={cn("pointer-events-none select-none", className)}
      >
        <path d="M2 52 A48 48 0 0 1 98 52 Z" fill="#F2C200" />
        <path d="M10 52 A40 40 0 0 1 90 52 Z" fill="#FFF8D6" />
        <g transform="translate(0 -4)">
          {HALF_WEDGES.map((path, index) => (
            <path key={index} d={path} fill="#FFD60A" />
          ))}
        </g>
        <circle cx="50" cy="52" r="3" fill="#F2C200" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      <circle cx="50" cy="50" r="48" fill="#F2C200" />
      <circle cx="50" cy="50" r="40" fill="#FFF8D6" />
      {SLICE_WEDGES.map((path, index) => (
        <path key={index} d={path} fill="#FFD60A" />
      ))}
      <circle cx="50" cy="50" r="3.5" fill="#F2C200" />
    </svg>
  );
}
