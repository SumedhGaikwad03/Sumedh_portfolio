import { useEffect, useMemo, useState } from "react";
import type { DiagramEdge, DiagramNode, ProjectDiagram } from "../content";

interface ArchitectureDiagramProps {
  diagram: ProjectDiagram;
}

function computeCurve(fromNode: DiagramNode, toNode: DiagramNode, curveOffset = 0) {
  const x1 = (fromNode.x / 100) * 800;
  const y1 = (fromNode.y / 100) * 420;
  const x2 = (toNode.x / 100) * 800;
  const y2 = (toNode.y / 100) * 420;

  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const cx = mx + nx * curveOffset;
  const cy = my + ny * curveOffset;

  const labelX = 0.25 * x1 + 0.5 * cx + 0.25 * x2;
  const labelY = 0.25 * y1 + 0.5 * cy + 0.25 * y2;

  return {
    d: `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`,
    labelX,
    labelY,
  };
}

export default function ArchitectureDiagram({ diagram }: ArchitectureDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>(diagram.nodes[0]?.id ?? "");
  const [isAutoCycling, setIsAutoCycling] = useState<boolean>(true);
  const [cycleStep, setCycleStep] = useState<number>(0);

  const maxStep = useMemo(
    () => Math.max(0, ...diagram.edges.map((e) => e.step)),
    [diagram.edges]
  );

  useEffect(() => {
    setSelectedId(diagram.nodes[0]?.id ?? "");
    setCycleStep(0);
    setIsAutoCycling(true);
  }, [diagram]);

  useEffect(() => {
    if (!isAutoCycling || maxStep === 0) return;
    if (
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setCycleStep((prev) => (prev + 1) % (maxStep + 1));
    }, 1500);

    return () => window.clearInterval(timer);
  }, [isAutoCycling, maxStep]);

  const selectedNode =
    diagram.nodes.find((node) => node.id === selectedId) ?? diagram.nodes[0];

  const nodeMap = useMemo(() => {
    const map = new Map<string, DiagramNode>();
    for (const node of diagram.nodes) map.set(node.id, node);
    return map;
  }, [diagram.nodes]);

  const isEdgeActive = (edge: DiagramEdge) => {
    if (!isAutoCycling) {
      return edge.from === selectedId || edge.to === selectedId;
    }
    return edge.step === cycleStep;
  };

  const isNodeActive = (nodeId: string) => {
    if (!isAutoCycling) return nodeId === selectedId;
    return diagram.edges.some(
      (e) => e.step === cycleStep && (e.from === nodeId || e.to === nodeId)
    );
  };

  const handleSelect = (id: string) => {
    setIsAutoCycling(false);
    setSelectedId(id);
  };

  return (
    <div
      className="rounded-[10px] border border-border bg-bg p-5 md:p-6 space-y-5 min-w-0"
      onMouseLeave={() => setIsAutoCycling(true)}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <h3 className="font-sketch text-[21px] text-text">{diagram.title}</h3>
        <span className="font-mono text-[12.5px] text-faint">
          {isAutoCycling ? "Live flow · click or focus node" : "Node pinned · click another"}
        </span>
      </div>

      {/* Spatial SVG Bezier Graph on desktop (md+), stacked on mobile (<768px) */}
      <div
        role="region"
        aria-label={`${diagram.title} nodes`}
        className="relative flex flex-col gap-2.5 md:block md:h-[420px] rounded-[10px] border border-border bg-surface p-3 md:p-0 min-w-0 overflow-hidden"
      >
        <svg
          viewBox="0 0 800 420"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="hidden md:block absolute inset-0 w-full h-full pointer-events-none"
        >
          {diagram.edges.map((edge) => {
            const fromNode = nodeMap.get(edge.from);
            const toNode = nodeMap.get(edge.to);
            if (!fromNode || !toNode) return null;
            const { d, labelX, labelY } = computeCurve(fromNode, toNode, edge.curveOffset);
            const active = isEdgeActive(edge);
            const pillW = Math.max(58, edge.label.length * 6.8 + 18);

            return (
              <g key={edge.id}>
                <path
                  d={d}
                  fill="none"
                  stroke={active ? "var(--color-accent)" : "var(--color-border-hover)"}
                  strokeWidth={active ? 2 : 1.25}
                  strokeDasharray={active ? "6 4" : undefined}
                  className={active ? "dash-flow" : undefined}
                  style={{ transition: "stroke 160ms var(--ease-calm), stroke-width 160ms var(--ease-calm)" }}
                />
                <rect
                  x={labelX - pillW / 2}
                  y={labelY - 10}
                  width={pillW}
                  height="20"
                  rx="4"
                  fill="var(--color-surface)"
                  stroke={active ? "var(--color-accent)" : "var(--color-border)"}
                  strokeWidth="1"
                />
                <text
                  x={labelX}
                  y={labelY + 3.5}
                  textAnchor="middle"
                  fill={active ? "var(--color-accent)" : "var(--color-muted)"}
                  style={{ fontFamily: "var(--font-mono)", fontSize: "10.5px", fontWeight: active ? 600 : 400 }}
                >
                  {edge.label}
                </text>
              </g>
            );
          })}
        </svg>

        {diagram.nodes.map((node) => {
          const isSelected = selectedNode?.id === node.id;
          const isHighlighted = isNodeActive(node.id);

          return (
            <button
              key={node.id}
              type="button"
              onClick={() => handleSelect(node.id)}
              onFocus={() => handleSelect(node.id)}
              onMouseEnter={() => handleSelect(node.id)}
              aria-pressed={isSelected}
              style={{
                left: `${node.x}%`,
                top: `${node.y}%`,
              }}
              className={`min-w-0 w-full rounded-[10px] border px-3 py-2 text-left interactive-control md:absolute md:w-[152px] md:-translate-x-1/2 md:-translate-y-1/2 z-10 cursor-pointer ${
                isSelected
                  ? "border-accent bg-surface-2"
                  : isHighlighted
                  ? "border-accent/65 bg-surface"
                  : "border-border bg-surface hover:border-border-hover hover:bg-surface-2"
              }`}
            >
              <span className="block font-mono text-[10.5px] font-medium text-accent truncate">
                {node.role}
              </span>
              <span className="mt-0.5 block text-[13px] font-semibold text-text leading-tight truncate">
                {node.label}
              </span>
            </button>
          );
        })}
      </div>

      {selectedNode && (
        <div
          key={selectedNode.id}
          aria-live="polite"
          className="panel-enter rounded-[10px] border border-border bg-surface-2 p-4 space-y-1.5 min-w-0"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-[16px] font-semibold text-text">
              {selectedNode.label}
            </span>
            <span className="font-mono text-[12.5px] text-accent">
              {selectedNode.role}
            </span>
          </div>
          <p className="text-[16px] text-muted leading-relaxed">
            {selectedNode.description}
          </p>
        </div>
      )}

      <div className="rounded-[10px] border border-border bg-surface p-4 space-y-2 min-w-0">
        <div className="font-mono text-[12.5px] font-medium text-faint">
          Text equivalent
        </div>
        <ul className="space-y-1 font-mono text-[12.5px] text-muted md:hidden">
          {diagram.flows.map((flow) => (
            <li key={flow} className="break-words">
              {flow}
            </li>
          ))}
        </ul>
        <p className="text-[14.5px] text-faint leading-relaxed">
          {diagram.textEquivalent}
        </p>
      </div>
    </div>
  );
}
