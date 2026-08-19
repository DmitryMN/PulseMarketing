"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";

interface AnimatedCounterProps {
  value: number;
  duration?: number;
  className?: string;
  prefix?: string;
  suffix?: string;
}

export function AnimatedCounter({
  value,
  duration = 2,
  className,
  prefix = "",
  suffix = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const startTime = Date.now();
    const startValue = 0;
    
    const animateValue = () => {
      const now = Date.now();
      const elapsed = (now - startTime) / (duration * 1000);
      
      if (elapsed < 1) {
        const easedValue = 1 - Math.pow(1 - elapsed, 3); // easeOutCubic
        setDisplayValue(Math.round(startValue + (value - startValue) * easedValue));
        requestAnimationFrame(animateValue);
      } else {
        setDisplayValue(value);
      }
    };

    requestAnimationFrame(animateValue);
  }, [inView, value, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {displayValue.toLocaleString("ru-RU")}
      {suffix}
    </span>
  );
}