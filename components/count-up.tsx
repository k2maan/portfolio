"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

// A figure like "500M", "12 min" or "~90%" counts up from zero the first time it scrolls into view.
// The server renders the final figure, so it reads right without script, and anything already on
// screen when the page loads is left alone.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function CountUp({ value }: { value: string }) {
  const match = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  const target = match ? Number(match[2]) : 0;
  const [shown, setShown] = useState(value);
  const el = useRef<HTMLSpanElement>(null);

  useIsoLayoutEffect(() => {
    const node = el.current;
    if (!match || !node || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (node.getBoundingClientRect().top < innerHeight) return;
    const [, before, , after] = match;
    setShown(`${before}0${after}`);

    let frame = 0;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        watch.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / 1100);
          const eased = 1 - Math.pow(1 - t, 4);
          setShown(`${before}${Math.round(target * eased)}${after}`);
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    watch.observe(node);
    return () => {
      watch.disconnect();
      cancelAnimationFrame(frame);
    };
    // The figure is fixed for the life of the page
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <span ref={el} className="count-up">
      {/* The settled figure for screen readers; the counting one is only for the eye */}
      <span className="sr-only">{value}</span>
      {/* The final figure, invisible, holds the width, so text after it never moves while it counts */}
      <span className="count-stack" aria-hidden="true">
        <span className="count-final">{value}</span>
        <span className="count-live">{shown}</span>
      </span>
    </span>
  );
}
