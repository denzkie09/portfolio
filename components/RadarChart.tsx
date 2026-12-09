"use client";

import { useState } from "react";

export type Axis = { label: string; value: number; detail: string }; // value is 0 to 1

const CX = 150;
const CY = 150;
const R = 100;
const RINGS = [0.2, 0.4, 0.6, 0.8, 1];

const point = (i: number, n: number, r: number) => {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
  return { x: CX + r * Math.cos(a), y: CY + r * Math.sin(a), cos: Math.cos(a), sin: Math.sin(a) };
};

export default function RadarChart({ axes }: { axes: Axis[] }) {
  const [active, setActive] = useState<number | null>(null);
  const n = axes.length;

  const ring = (f: number) =>
    axes
      .map((_, i) => {
        const p = point(i, n, R * f);
        return `${p.x},${p.y}`;
      })
      .join(" ");

  const shape = axes
    .map((a, i) => {
      const p = point(i, n, R * a.value);
      return `${p.x},${p.y}`;
    })
    .join(" ");

  return (
    <div>
      <svg
        viewBox="-50 -10 400 320"
        role="img"
        aria-label={`Skill radar chart. ${axes
          .map((a) => `${a.label}: ${(a.value * 5).toFixed(1)} out of 5`)
          .join(", ")}.`}
        className="mx-auto w-full max-w-md"
      >
        {/* Rings */}
        {RINGS.map((f) => (
          <polygon
            key={f}
            points={ring(f)}
            fill="none"
            stroke="#2a2540"
            strokeWidth={1}
          />
        ))}

        {/* Axis lines */}
        {axes.map((a, i) => {
          const p = point(i, n, R);
          return (
            <line
              key={a.label}
              x1={CX}
              y1={CY}
              x2={p.x}
              y2={p.y}
              stroke={active === i ? "#8b5cf6" : "#2a2540"}
              strokeWidth={active === i ? 2 : 1}
            />
          );
        })}

        {/* Value shape */}
        <polygon
          points={shape}
          fill="#7c3aed"
          fillOpacity={0.3}
          stroke="#8b5cf6"
          strokeWidth={2}
          strokeLinejoin="round"
        />

        {/* Vertices and labels */}
        {axes.map((a, i) => {
          const v = point(i, n, R * a.value);
          const l = point(i, n, R + 22);
          const anchor = l.cos > 0.3 ? "start" : l.cos < -0.3 ? "end" : "middle";
          const dy = l.sin < -0.5 ? -2 : l.sin > 0.5 ? 12 : 4;
          const isActive = active === i;
          return (
            <g
              key={a.label}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              className="cursor-pointer"
            >
              <circle
                cx={v.x}
                cy={v.y}
                r={isActive ? 7 : 5}
                fill={isActive ? "#a78bfa" : "#8b5cf6"}
              />
              <circle cx={v.x} cy={v.y} r={16} fill="transparent" />
              <text
                x={l.x}
                y={l.y}
                dy={dy}
                textAnchor={anchor}
                fontSize={12}
                fontFamily="ui-monospace, monospace"
                fill={isActive ? "#a78bfa" : "#8b87a3"}
              >
                {a.label}
              </text>
            </g>
          );
        })}
      </svg>

      <p className="mt-2 min-h-12 text-center font-mono text-xs text-muted">
        {active !== null
          ? axes[active].detail
          : "Hover a point to see what is in each area."}
      </p>
    </div>
  );
}