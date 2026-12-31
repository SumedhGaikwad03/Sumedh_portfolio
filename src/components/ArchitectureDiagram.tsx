import { useState } from "react";
import type { ProjectDiagram } from "../content";

interface ArchitectureDiagramProps {
  diagram: ProjectDiagram;
}

export default function ArchitectureDiagram({ diagram }: ArchitectureDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>(diagram.nodes[0]?.id ?? "");
  const selectedNode =
    diagram.nodes.find((node) => node.id === selectedId) ?? diagram.nodes[0];

  const desktopGridClass =
    diagram.columns === 4
      ? "md:grid-cols-4"
      : diagram.columns === 3
      ? "md:grid-cols-3"
      : "md:grid-cols-2";

  return (
    <div className="rounded-[10px] border border-border bg-surface p-5 md:p-6 space-y-5 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <h3 className="text-[18px] font-medium text-text">{diagram.title}</h3>
        <span className="font-mono text-[12px] text-faint">
          Click or focus a node
        </span>
      </div>

      {/* Hand-built SVG flow overview (decorative on desktop; text equivalent below) */}
      <div
        aria-hidden="true"
        className="hidden md:block rounded-[10px] border border-border bg-bg p-4"
      >
        <div className="space-y-2.5">
          {diagram.flows.map((flow) => {
            const segments = flow.split(/\s*(?:<->|->)\s*/);
            const isBidirectional = flow.includes("<->");
            return (
              <div key={flow} className="flex flex-wrap items-center gap-2 font-mono text-[12px]">
                {segments.map((seg, i) => (
                  <span key={`${flow}-${i}`} className="inline-flex items-center gap-2">
                    <span className="rounded-[6px] border border-border bg-surface-2 px-2.5 py-1 text-text">
                      {seg}
                    </span>
                    {i < segments.length - 1 && (
                      <svg
                        viewBox="0 0 24 12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        className="w-5 h-3 shrink-0 text-accent"
                      >
                        <path d="M2 6h20" />
                        <path d="M18 2l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                        {isBidirectional && (
                          <path d="M6 2L2 6l4 4" strokeLinecap="round" strokeLinejoin="round" />
                        )}
                      </svg>
                    )}
                  </span>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive nodes: vertical stack below 768px, multi-column grid on md+ */}
      <div
        role="region"
        aria-label={`${diagram.title} nodes`}
        className={`grid grid-cols-1 ${desktopGridClass} gap-3 min-w-0`}
      >
        {diagram.nodes.map((node) => {
          const isSelected = selectedNode?.id === node.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              onFocus={() => setSelectedId(node.id)}
              aria-pressed={isSelected}
              className={`min-w-0 w-full rounded-[10px] border p-3.5 text-left interactive-control ${
                isSelected
                  ? "border-accent bg-surface-2"
                  : "border-border bg-bg hover:border-border-hover hover:bg-surface-2"
              }`}
            >
              <span className="block font-mono text-[12px] font-medium text-accent break-words">
                {node.role}
              </span>
              <span className="mt-1 block text-[15px] font-medium text-text break-words">
                {node.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected node details */}
      {selectedNode && (
        <div
          aria-live="polite"
          className="rounded-[10px] border border-border bg-surface-2 p-4 space-y-1.5 min-w-0"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-[15px] font-medium text-text">
              {selectedNode.label}
            </span>
            <span className="font-mono text-[12px] text-accent">
              {selectedNode.role}
            </span>
          </div>
          <p className="text-[15px] text-muted leading-relaxed">
            {selectedNode.description}
          </p>
        </div>
      )}

      {/* Text equivalent for screen readers & linear inspection */}
      <div className="rounded-[10px] border border-border bg-bg p-4 space-y-2.5 min-w-0">
        <div className="font-mono text-[12px] font-medium text-faint">
          Text equivalent
        </div>
        <ul className="space-y-1 font-mono text-[12px] text-muted md:hidden">
          {diagram.flows.map((flow) => (
            <li key={flow} className="break-words">
              {flow}
            </li>
          ))}
        </ul>
        <p className="text-[13px] text-faint leading-relaxed">
          {diagram.textEquivalent}
        </p>
      </div>
    </div>
  );
}
