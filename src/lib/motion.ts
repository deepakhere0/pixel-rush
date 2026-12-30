"use client";

import { useEffect, useState } from "react";

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Counts from zero up to `target` once `run` turns true. Shows the final number until then. */
export function useCountUp(target: number, duration: number, run = true) {
  const [value, setValue] = useState(target);
  useEffect(() => {
    if (!run || prefersReducedMotion()) return;
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const progress = Math.max(0, Math.min(1, (now - start) / duration));
      const eased = Math.round((target * (1 - (1 - progress) ** 4)) / 100) * 100;
      setValue(progress === 1 ? target : eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    });
    return () => {
      cancelAnimationFrame(frame);
      setValue(target);
    };
  }, [target, duration, run]);
  return value;
}

/** Pointer position across an element, from -1 to 1 on both axes. */
export function pointerWithin(element: HTMLElement, event: { clientX: number; clientY: number }) {
  const box = element.getBoundingClientRect();
  return {
    x: ((event.clientX - box.left) / box.width - 0.5) * 2,
    y: ((event.clientY - box.top) / box.height - 0.5) * 2,
  };
}
