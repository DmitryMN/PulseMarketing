import React from "react";

import { cn } from "@/lib/utils";

interface LemonPatternProps {
  className?: string;
  /** Уникальный id паттерна (если компонент используется несколько раз на странице) */
  patternId?: string;
}

/** Едва заметный тайловый паттерн из контуров лимонов и листьев */
export function LemonPattern({
  className,
  patternId = "lemon-pattern",
}: LemonPatternProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full text-lemon-300",
        className
      )}
    >
      <defs>
        <pattern
          id={patternId}
          width="120"
          height="120"
          patternUnits="userSpaceOnUse"
        >
          <circle
            cx="30"
            cy="30"
            r="14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="3 4"
          />
          <path
            d="M44 18c6-5 14-4 18-2-2 6-8 10-15 9"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="92" cy="82" r="18" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="92" cy="82" r="4" fill="currentColor" />
          <circle cx="76" cy="18" r="2" fill="currentColor" />
          <circle cx="20" cy="92" r="2" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}
