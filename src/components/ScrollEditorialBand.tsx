import { useState } from "react";
import { useScrollProgress } from "../hooks/useScrollProgress";

interface PrincipleStage {
  title: string;
  detail: string;
  principle: string;
  evidence: string;
}

const STAGES: PrincipleStage[] = [
  {
    title: "Reason",
    detail:
      "Start from actual requirements, invariants, and failure modes rather than boilerplate.",
    principle: "Correctness > Cleverness",
    evidence: "Perps integer/margin boundaries · Virtual2Reality BigInt paise",
  },
  {
    title: "Architect",
    detail:
      "Decouple hot paths, Redis queues, and durable relational writes only where the system demands it.",
    principle: "Explicit State > Hidden Magic",
    evidence: "REST -> Redis Streams -> Bun engine · Atrio dual-channel sync",
  },
  {
    title: "Build",
    detail:
      "Ship tested TypeScript, Docker Compose, Linux VMs, and self-verifying AI coding loops.",
    principle: "Evidence > Claims",
    evidence: "AWS EC2 + PM2 + Caddy · 04 -> 03 build verification loops",
  },
];

export default function ScrollEditorialBand() {
  const arcScroll = useScrollProgress<HTMLDivElement>({
    startFactor: 0.96,
    endFactor: 0.16,
  });
  const pillarsScroll = useScrollProgress<HTMLDivElement>({
    startFactor: 0.92,
    endFactor: 0.18,
  });
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const arcOffsetPct = 52.5 - arcScroll.progress * 5;
  const arcTranslateY = (1 - arcScroll.progress) * 10;

  return (
    <section
      aria-label="First principles workflow"
      className="rounded-[14px] border border-border bg-surface/55 px-5 py-8 sm:px-8 sm:py-10 space-y-10 min-w-0"
    >
      {/* 1. Curved SVG <textPath> First-Principles Statement */}
      <div
        ref={arcScroll.ref}
        style={{ transform: `translate3d(0, ${arcTranslateY.toFixed(2)}px, 0)` }}
        className="overflow-hidden py-1 transition-transform duration-150"
      >
        <p className="sr-only">First principles in, reliable systems out.</p>
        <svg
          viewBox="0 0 920 176"
          aria-hidden="true"
          className="w-full h-auto block select-none overflow-visible"
        >
          <defs>
            <path
              id="editorial-arc-path"
              d="M 10 148 Q 460 12 910 148"
              fill="none"
            />
          </defs>
          <path
            d="M 48 162 Q 460 36 872 162"
            fill="none"
            stroke="var(--color-border-hover)"
            strokeWidth="1.25"
            strokeDasharray="6 6"
          />
          <text
            fill="var(--color-text)"
            className="font-sans"
            style={{ fontSize: "35px", fontWeight: 600, letterSpacing: "-0.025em" }}
          >
            <textPath
              href="#editorial-arc-path"
              startOffset={`${arcOffsetPct.toFixed(2)}%`}
              textAnchor="middle"
            >
              First principles in,{" "}
              <tspan
                fill="var(--color-accent)"
                className="font-sketch"
                style={{ fontSize: "38px", fontWeight: 400 }}
              >
                reliable systems out.
              </tspan>
            </textPath>
          </text>
        </svg>
      </div>

      {/* 2. Unified Interactive Scroll-Moving Flow: Reason -> Architect -> Build */}
      <div
        ref={pillarsScroll.ref}
        className="divide-y divide-border border-y border-border"
      >
        {STAGES.map((item, idx) => {
          const rowStart = idx * 0.2;
          const rawProgress = Math.max(
            0,
            Math.min(1, (pillarsScroll.progress - rowStart) / 0.48)
          );
          const isFocused = selectedIdx === idx;
          const rowProgress = isFocused ? 1 : rawProgress;
          const fillPct = Math.round(rowProgress * 100);
          const solidStop = Math.max(0, fillPct - 14);
          const softStop = Math.min(100, fillPct + 14);
          const fullyFilled = fillPct >= 97;
          const shiftX = (1 - rowProgress) * 10;

          return (
            <button
              key={item.title}
              type="button"
              onClick={() => setSelectedIdx(isFocused ? null : idx)}
              onMouseEnter={() => setSelectedIdx(idx)}
              onMouseLeave={() => setSelectedIdx(null)}
              onFocus={() => setSelectedIdx(idx)}
              onBlur={() => setSelectedIdx(null)}
              aria-expanded={isFocused}
              className={`group relative w-full text-left grid grid-cols-1 gap-4 py-7 md:py-8 px-2 md:grid-cols-12 md:items-center md:gap-8 transition-colors duration-150 cursor-pointer ${
                isFocused ? "bg-surface-2/60" : "hover:bg-surface-2/35"
              }`}
            >
              {/* Progressive emerald scroll hairline */}
              <div
                aria-hidden="true"
                style={{ width: `${fillPct}%` }}
                className="pointer-events-none absolute top-0 left-0 h-[1.5px] bg-accent transition-[width] duration-100"
              />

              <div
                style={{ transform: `translate3d(${shiftX.toFixed(2)}px, 0, 0)` }}
                className="md:col-span-5 min-w-0 transition-transform duration-150"
              >
                <span
                  style={
                    fullyFilled
                      ? undefined
                      : {
                          backgroundImage: `linear-gradient(90deg, var(--color-text) ${solidStop}%, var(--color-border-hover) ${softStop}%)`,
                          WebkitBackgroundClip: "text",
                          backgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          color: "transparent",
                        }
                  }
                  className="font-sketch block text-[44px] sm:text-[52px] md:text-[58px] font-normal leading-[1.05] text-text"
                >
                  {item.title}
                </span>
              </div>

              <div className="md:col-span-7 space-y-2 min-w-0">
                <p className="text-[16px] md:text-[17px] text-muted leading-relaxed">
                  {item.detail}
                </p>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[12px]">
                  <span className="text-accent font-medium">{item.principle}</span>
                  <span aria-hidden="true" className="text-faint">·</span>
                  <span className="text-faint">{item.evidence}</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
