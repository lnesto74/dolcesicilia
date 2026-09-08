"use client";

import { useEffect, useRef, useState } from "react";
import { formatMoney } from "./format";

type CountUpProps = {
  value: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  className?: string;
  money?: boolean;
};

export function CountUp({
  value,
  duration = 1600,
  decimals = 0,
  prefix = "",
  className,
  money = false,
}: CountUpProps) {
  const [display, setDisplay] = useState(0);
  const frame = useRef<number | null>(null);
  const started = useRef(false);

  useEffect(() => {
    const from = started.current ? display : 0;
    started.current = true;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(from + (value - from) * eased);
      if (progress < 1) frame.current = requestAnimationFrame(tick);
    };

    frame.current = requestAnimationFrame(tick);
    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration]);

  const text = money
    ? formatMoney(display, decimals)
    : `${prefix}${display.toLocaleString("en-SG", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}`;

  return <span className={className}>{text}</span>;
}
