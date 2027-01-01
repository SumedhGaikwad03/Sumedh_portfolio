import { useEffect, useRef, useState } from "react";

interface ScrollProgressOptions {
  startFactor?: number;
  endFactor?: number;
}

/**
 * Tracks a normalized 0..1 scroll progress value as the referenced element enters
 * and traverses the viewport. Falls back to 1 under reduced motion or SSR/tests.
 */
export function useScrollProgress<T extends HTMLElement>(
  options: ScrollProgressOptions = {}
) {
  const { startFactor = 0.94, endFactor = 0.2 } = options;
  const ref = useRef<T>(null);
  const [progress, setProgress] = useState<number>(() => {
    if (typeof window === "undefined") return 1;
    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return 1;
    }
    return 0.15;
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setProgress(1);
      return;
    }

    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * startFactor;
      const end = vh * endFactor;
      const raw = (start - rect.top) / Math.max(1, start - end);
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [startFactor, endFactor]);

  return { ref, progress };
}
