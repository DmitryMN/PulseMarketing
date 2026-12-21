import React from "react";

import { cn } from "@/lib/utils";

interface LemonMarkProps {
  className?: string;
}

/** Знак бренда — долька лимона с листиком */
export function LemonMark({ className }: LemonMarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={cn("h-9 w-9 shrink-0", className)}
    >
      <circle cx="24" cy="26" r="18" fill="#F2C200" />
      <circle cx="24" cy="26" r="15" fill="#FFF8D6" />
      <g stroke="#FFD60A" strokeWidth="2.5" strokeLinecap="round">
        <line x1="24" y1="26" x2="24" y2="12" />
        <line x1="24" y1="26" x2="34" y2="16" />
        <line x1="24" y1="26" x2="38" y2="26" />
        <line x1="24" y1="26" x2="34" y2="36" />
        <line x1="24" y1="26" x2="24" y2="40" />
        <line x1="24" y1="26" x2="14" y2="36" />
        <line x1="24" y1="26" x2="10" y2="26" />
        <line x1="24" y1="26" x2="14" y2="16" />
      </g>
      <circle cx="24" cy="26" r="2.5" fill="#F2C200" />
      <path
        d="M26 8c4.5-4.5 11-4.5 15-2.5-2 5-7.5 8.5-12.5 7.5-2-.4-3-3-2.5-5Z"
        fill="#4E9F3D"
      />
    </svg>
  );
}

interface LemonLogoProps {
  className?: string;
  showText?: boolean;
  markClassName?: string;
}

export function LemonLogo({
  className,
  showText = true,
  markClassName,
}: LemonLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LemonMark className={markClassName} />
      {showText && (
        <span className="font-display text-lg font-bold tracking-tight text-foreground">
          Lemony <span className="text-leaf-600">Marketing</span>
        </span>
      )}
    </span>
  );
}
