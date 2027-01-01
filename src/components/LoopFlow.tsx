import { useEffect, useState } from "react";
import type { LoopStep } from "../content";

interface LoopFlowProps {
  steps: LoopStep[];
  loopBackLabel: string;
}

export default function LoopFlow({ steps, loopBackLabel }: LoopFlowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || steps.length === 0) return;
    if (
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % steps.length);
    }, 1600);

    return () => window.clearInterval(timer);
  }, [isPaused, steps.length]);

  const isLoopReturnPhase = activeIndex >= 2;

  return (
    <div
      className="space-y-2.5"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <ol
        aria-label="Loop engineering stages"
        className="grid grid-cols-1 gap-2.5 md:grid-cols-4 md:gap-3"
      >
        {steps.map((step, index) => {
          const isActive = index === activeIndex;
          return (
            <li key={step.num} className="min-w-0 flex flex-col md:flex-row md:items-stretch">
              <div
                onMouseEnter={() => setActiveIndex(index)}
                className={`w-full min-w-0 rounded-[8px] border px-3.5 py-3 flex items-center gap-3 md:block interactive-control ${
                  isActive
                    ? "border-accent bg-surface"
                    : "border-border bg-surface-2/75"
                }`}
              >
                <span
                  className={`font-mono text-[13px] font-medium shrink-0 md:block ${
                    isActive ? "text-ok" : "text-accent"
                  }`}
                >
                  {step.num}
                </span>
                <span className="font-mono text-[14px] font-medium text-text truncate md:mt-0.5 md:block">
                  {step.label}
                </span>
              </div>

              {index < steps.length - 1 && (
                <>
                  <div className="flex justify-center py-0.5 md:hidden" aria-hidden="true">
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className={`w-3.5 h-3.5 interactive-control ${
                        index === activeIndex ? "text-accent" : "text-faint"
                      }`}
                    >
                      <path d="M8 2v11" />
                      <path d="M4.5 9.5L8 13l3.5-3.5" />
                    </svg>
                  </div>
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                    className={`hidden md:block w-3.5 h-3.5 shrink-0 self-center -mr-2.5 ml-1 interactive-control ${
                      index === activeIndex ? "text-accent" : "text-faint"
                    }`}
                  >
                    <path d="M2 8h11" />
                    <path d="M9.5 4.5L13 8l-3.5 3.5" />
                  </svg>
                </>
              )}
            </li>
          );
        })}
      </ol>

      {/* Return loop from 04 SELF-HEAL back to 03 BUILD & VERIFY */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 pt-1">
        <div className="md:col-start-3 md:col-span-2 flex flex-col items-start md:items-center gap-1.5 rounded-[8px] border border-border bg-surface-2 px-3 py-2 md:border-0 md:bg-transparent md:p-0">
          <svg
            viewBox="0 0 280 34"
            fill="none"
            aria-hidden="true"
            className="hidden md:block w-full max-w-[300px] h-8 text-accent"
          >
            <path
              d="M210 2 V18 C210 23 206 26 200 26 H80 C74 26 70 23 70 18 V6"
              stroke="currentColor"
              strokeWidth={isLoopReturnPhase ? "1.75" : "1.5"}
              strokeDasharray="4 3"
              className="dash-flow"
            />
            <path
              d="M65 11 L70 5 L75 11"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="flex items-center gap-2 font-mono text-[13px] text-faint">
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
              className="md:hidden w-3.5 h-3.5 shrink-0 text-accent"
            >
              <path d="M12 11V7a3 3 0 00-3-3H4" />
              <path d="M6.5 1.5L4 4l2.5 2.5" />
            </svg>
            <span className="min-w-0">{loopBackLabel}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
