import { useState } from "react";
import { ArrowRightIcon } from "./Icons";

const HOW_I_WORK = [
  {
    step: "Step 01",
    title: "Reason",
    detail: "Start with requirements, invariants and failure modes.",
  },
  {
    step: "Step 02",
    title: "Architect",
    detail: "Add queues and boundaries only where the system needs them.",
  },
  {
    step: "Step 03",
    title: "Build",
    detail: "Ship it, test it, and prove it runs.",
  },
];

export default function ScrollEditorialBand() {
  const [activeIdx, setActiveIdx] = useState<number>(0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {HOW_I_WORK.map((card, idx) => {
        const isActive = idx === activeIdx;
        return (
          <div
            key={card.title}
            onMouseEnter={() => setActiveIdx(idx)}
            onFocus={() => setActiveIdx(idx)}
            tabIndex={0}
            className={`glass-card p-5 space-y-2.5 min-w-0 interactive-control cursor-default ${
              isActive
                ? "border-border-hover bg-surface-2/85"
                : "hover:border-border-hover"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[14px] text-faint">
                {card.step}
              </span>
              {idx < HOW_I_WORK.length - 1 && (
                <ArrowRightIcon
                  className={`hidden md:block w-4 h-4 interactive-control ${
                    isActive ? "text-text translate-x-0.5" : "text-faint/50"
                  }`}
                />
              )}
            </div>

            <h3 className="font-serif text-[25px] font-normal leading-tight text-text">
              {card.title}
            </h3>

            <p className="text-[15.5px] text-muted leading-relaxed">
              {card.detail}
            </p>
          </div>
        );
      })}
    </div>
  );
}
