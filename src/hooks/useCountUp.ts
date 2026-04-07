import { useEffect, useRef, useState, type RefObject } from "react";

interface CountUpOptions {
  end: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  easing?: (t: number) => number;
}

const easeOutExpo = (t: number): number =>
  t === 1 ? 1 : 1 - Math.pow(2, -10 * t);

export function useCountUp({
  end,
  duration = 2000,
  decimals = 0,
  prefix = "",
  suffix = "",
  easing = easeOutExpo,
}: CountUpOptions): [string, RefObject<HTMLSpanElement>] {
  const [displayValue, setDisplayValue] = useState(`${prefix}0${suffix}`);
  const spanRef = useRef<HTMLSpanElement>(null);
  const hasRun = useRef(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasRun.current) {
          hasRun.current = true;
          obs.disconnect();

          const startTime = performance.now();

          const tick = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easing(progress);
            const current = easedProgress * end;
            setDisplayValue(`${prefix}${current.toFixed(decimals)}${suffix}`);

            if (progress < 1) {
              rafRef.current = requestAnimationFrame(tick);
            }
          };

          rafRef.current = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );

    obs.observe(el);

    return () => {
      obs.disconnect();
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [end, duration, decimals, prefix, suffix, easing]);

  return [displayValue, spanRef];
}
