import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../hooks/useScrollProgress";

export interface RippleTrigger {
  id: number;
  clientX: number;
  clientY: number;
}

interface FlickeringGridProps {
  className?: string;
  maxAlpha?: number;
  mintRatio?: number;
  fadeBottom?: boolean;
  rippleTrigger?: RippleTrigger | null;
}

const SQUARE_SIZE = 3;
const GAP = 6;
const STEP = SQUARE_SIZE + GAP;
const TARGET_FPS = 30;
const FRAME_MS = 1000 / TARGET_FPS;
const RIPPLE_DURATION_MS = 900;

interface CellState {
  alpha: number;
  targetAlpha: number;
  isMint: boolean;
}

function readIsLightTheme(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.classList.contains("light");
}

export default function FlickeringGrid({
  className = "",
  maxAlpha = 0.34,
  mintRatio = 0.05,
  fadeBottom = true,
  rippleTrigger = null,
}: FlickeringGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rippleStateRef = useRef<{
    startMs: number;
    x: number;
    y: number;
    maxRadius: number;
  } | null>(null);

  useEffect(() => {
    if (!rippleTrigger || prefersReducedMotion()) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const x = rippleTrigger.clientX - rect.left;
    const y = rippleTrigger.clientY - rect.top;
    const corners = [
      Math.hypot(x, y),
      Math.hypot(rect.width - x, y),
      Math.hypot(x, rect.height - y),
      Math.hypot(rect.width - x, rect.height - y),
    ];
    rippleStateRef.current = {
      startMs: performance.now(),
      x,
      y,
      maxRadius: Math.max(...corners, 180),
    };
  }, [rippleTrigger]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    let cols = 0;
    let rows = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let cells: CellState[] = [];
    let rafId: number | null = null;
    let lastDrawMs = 0;
    let isVisible = true;
    let isTabVisible = typeof document !== "undefined" ? !document.hidden : true;
    let isLight = readIsLightTheme();

    const buildGrid = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / STEP);
      rows = Math.ceil(height / STEP);
      const total = cols * rows;

      cells = Array.from({ length: total }, () => {
        const init = Math.random() * maxAlpha;
        return {
          alpha: init,
          targetAlpha: Math.random() * maxAlpha,
          isMint: Math.random() < mintRatio,
        };
      });
    };

    const drawFrame = (now: number, updateCells: boolean) => {
      ctx.clearRect(0, 0, width, height);

      const greyRgb = isLight ? "72, 72, 82" : "212, 212, 220";
      const mintRgb = isLight ? "5, 150, 105" : "74, 222, 128";

      const ripple = rippleStateRef.current;
      let rippleRadius = -1;
      let rippleFade = 0;
      const bandWidth = 56;

      if (ripple) {
        const elapsed = now - ripple.startMs;
        if (elapsed >= RIPPLE_DURATION_MS) {
          rippleStateRef.current = null;
        } else {
          const progress = elapsed / RIPPLE_DURATION_MS;
          // Smooth outward ease
          const eased = 1 - Math.pow(1 - progress, 2);
          rippleRadius = eased * ripple.maxRadius;
          rippleFade = 1 - progress;
        }
      }

      for (let r = 0; r < rows; r++) {
        const py = r * STEP;
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const cell = cells[idx];
          if (!cell) continue;

          if (updateCells) {
            if (Math.random() < 0.08) {
              cell.targetAlpha = Math.random() * maxAlpha;
            }
            cell.alpha += (cell.targetAlpha - cell.alpha) * 0.22;
          }

          let drawRgb = cell.isMint ? mintRgb : greyRgb;
          let drawAlpha = cell.isMint ? Math.min(cell.alpha * 1.35, maxAlpha + 0.14) : cell.alpha;

          if (ripple && rippleRadius >= 0) {
            const px = c * STEP + SQUARE_SIZE / 2;
            const cy = py + SQUARE_SIZE / 2;
            const dist = Math.hypot(px - ripple.x, cy - ripple.y);
            const ringDist = Math.abs(dist - rippleRadius);
            if (ringDist < bandWidth) {
              const strength = (1 - ringDist / bandWidth) * rippleFade;
              drawRgb = mintRgb;
              drawAlpha = Math.max(drawAlpha, Math.min(0.68, maxAlpha + strength * 0.5));
            }
          }

          if (drawAlpha <= 0.008) continue;
          ctx.fillStyle = `rgba(${drawRgb}, ${drawAlpha.toFixed(3)})`;
          ctx.fillRect(c * STEP, py, SQUARE_SIZE, SQUARE_SIZE);
        }
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = (now: number) => {
      if (!isVisible || !isTabVisible || reduced) {
        rafId = null;
        return;
      }

      if (now - lastDrawMs >= FRAME_MS) {
        lastDrawMs = now;
        drawFrame(now, true);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reduced) {
        drawFrame(performance.now(), false);
        return;
      }
      if (isVisible && isTabVisible && rafId === null) {
        lastDrawMs = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    buildGrid();
    drawFrame(performance.now(), false);
    startLoop();

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        buildGrid();
        drawFrame(performance.now(), false);
      });
      resizeObserver.observe(canvas);
    }

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          isVisible = entries.some((e) => e.isIntersecting);
          if (isVisible) startLoop();
          else stopLoop();
        },
        { threshold: 0.02 }
      );
      io.observe(canvas);
    }

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) startLoop();
      else stopLoop();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const themeObserver = new MutationObserver(() => {
      const nextLight = readIsLightTheme();
      if (nextLight !== isLight) {
        isLight = nextLight;
        drawFrame(performance.now(), false);
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      stopLoop();
      resizeObserver?.disconnect();
      io?.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      themeObserver.disconnect();
    };
  }, [maxAlpha, mintRatio]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={
        fadeBottom
          ? {
              maskImage:
                "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 56%, rgba(0,0,0,0) 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 56%, rgba(0,0,0,0) 100%)",
            }
          : undefined
      }
      className={`pointer-events-none select-none block w-full h-full ${className}`}
    />
  );
}
