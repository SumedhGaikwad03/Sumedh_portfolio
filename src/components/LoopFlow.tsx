import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../hooks/useScrollProgress";

interface LoopFlowProps {
  subline: string;
  onShipLit?: (rect: DOMRect) => void;
}

export default function LoopFlow({ subline, onShipLit }: LoopFlowProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shipWordRef = useRef<HTMLSpanElement>(null);
  const onShipLitRef = useRef(onShipLit);
  onShipLitRef.current = onShipLit;

  const reduced = prefersReducedMotion();
  const [stage, setStage] = useState<number>(() =>
    reduced || typeof IntersectionObserver === "undefined" ? 5 : 0
  );

  useEffect(() => {
    if (reduced || typeof IntersectionObserver === "undefined") {
      setStage(5);
      return;
    }

    const node = containerRef.current;
    if (!node) return;

    const timeouts: number[] = [];
    let hasTriggered = false;

    const startSequence = () => {
      if (hasTriggered) return;
      hasTriggered = true;
      setStage(1);
      timeouts.push(window.setTimeout(() => setStage(2), 500));
      timeouts.push(window.setTimeout(() => setStage(3), 1000));
      timeouts.push(window.setTimeout(() => setStage(4), 1500));
      timeouts.push(
        window.setTimeout(() => {
          setStage(5);
          if (shipWordRef.current && onShipLitRef.current) {
            onShipLitRef.current(shipWordRef.current.getBoundingClientRect());
          }
        }, 2000)
      );
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startSequence();
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      timeouts.forEach((id) => window.clearTimeout(id));
    };
  }, [reduced]);

  const transitionClass = reduced
    ? ""
    : "transition-[opacity,color] duration-500 ease-out";

  return (
    <div ref={containerRef} className="py-4 md:py-6 text-center space-y-3">
      <p
        aria-label="Prompt it. Generate it. Break it. Fix it. Ship it."
        className="font-serif text-[26px] sm:text-[32px] md:text-[36px] font-normal leading-[1.3] tracking-[-0.02em] flex flex-wrap items-baseline justify-center gap-x-2.5 gap-y-1 px-2"
      >
        <span
          className={`${transitionClass} ${
            stage >= 1 ? "text-text opacity-100" : "text-muted opacity-25"
          }`}
        >
          Prompt it.
        </span>

        <span
          className={`${transitionClass} ${
            stage >= 2 ? "text-text opacity-100" : "text-muted opacity-25"
          }`}
        >
          Generate it.
        </span>

        <span
          style={stage === 3 ? { color: "var(--loop-break-color)" } : undefined}
          className={`${transitionClass} ${
            stage < 3
              ? "text-muted opacity-25"
              : stage === 3
                ? "opacity-100"
                : "text-faint opacity-75"
          }`}
        >
          Break it.
        </span>

        <span
          style={stage >= 4 ? { color: "var(--loop-fix-color)" } : undefined}
          className={`${transitionClass} ${
            stage >= 4 ? "opacity-100" : "text-muted opacity-25"
          }`}
        >
          Fix it.
        </span>

        <span
          ref={shipWordRef}
          className={`${transitionClass} ${
            stage >= 5 ? "text-text opacity-100" : "text-muted opacity-25"
          }`}
        >
          Ship it.
        </span>
      </p>

      <p className="mx-auto max-w-[54ch] text-[14px] font-sans text-muted leading-relaxed">
        {subline}
      </p>
    </div>
  );
}
