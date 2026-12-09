"use client";

import { useEffect, useRef } from "react";

type SandboxNode = { id: string; label: string; x: number; y: number };
type Edge = { from: string; to: string };

const NODE_W = 120;
const NODE_H = 44;

const COLORS = {
  bg: "#0f0d1a",
  node: "#161326",
  border: "#2a2540",
  accent: "#7c3aed",
  accentLight: "#8b5cf6",
  text: "#e8e6f2",
};

export default function Sandbox() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let nodes: SandboxNode[] = [];
    const edges: Edge[] = [
      { from: "frontend", to: "api" },
      { from: "api", to: "db" },
      { from: "api", to: "cache" },
    ];

    let hoveredId: string | null = null;
    let drag: { id: string; dx: number; dy: number } | null = null;
    let frameId = 0;

    const findNode = (id: string) => nodes.find((n) => n.id === id);

    const hitTest = (x: number, y: number) => {
      for (let i = nodes.length - 1; i >= 0; i--) {
        const n = nodes[i];
        if (
          x >= n.x - NODE_W / 2 &&
          x <= n.x + NODE_W / 2 &&
          y >= n.y - NODE_H / 2 &&
          y <= n.y + NODE_H / 2
        ) {
          return n;
        }
      }
      return null;
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (nodes.length === 0) {
        nodes = [
          { id: "frontend", label: "Frontend", x: width * 0.15, y: height * 0.5 },
          { id: "api", label: "API", x: width * 0.45, y: height * 0.5 },
          { id: "db", label: "Database", x: width * 0.8, y: height * 0.28 },
          { id: "cache", label: "Cache", x: width * 0.8, y: height * 0.72 },
        ];
      } else {
        for (const n of nodes) {
          n.x = Math.min(Math.max(n.x, NODE_W / 2), width - NODE_W / 2);
          n.y = Math.min(Math.max(n.y, NODE_H / 2), height - NODE_H / 2);
        }
      }
    };

    const getPoint = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const onPointerDown = (e: PointerEvent) => {
      const { x, y } = getPoint(e);
      const hit = hitTest(x, y);
      if (!hit) return;
      drag = { id: hit.id, dx: x - hit.x, dy: y - hit.y };
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = "grabbing";
    };

    const onPointerMove = (e: PointerEvent) => {
      const { x, y } = getPoint(e);
      if (drag) {
        const n = findNode(drag.id);
        if (n) {
          n.x = Math.min(Math.max(x - drag.dx, NODE_W / 2), width - NODE_W / 2);
          n.y = Math.min(Math.max(y - drag.dy, NODE_H / 2), height - NODE_H / 2);
        }
        return;
      }
      const hit = hitTest(x, y);
      hoveredId = hit ? hit.id : null;
      canvas.style.cursor = hit ? "grab" : "default";
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!drag) return;
      drag = null;
      canvas.releasePointerCapture(e.pointerId);
      canvas.style.cursor = hoveredId ? "grab" : "default";
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = COLORS.bg;
      ctx.fillRect(0, 0, width, height);

      // Edges
      ctx.lineWidth = 2;
      ctx.strokeStyle = COLORS.border;
      for (const edge of edges) {
        const a = findNode(edge.from);
        const b = findNode(edge.to);
        if (!a || !b) continue;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Nodes
      ctx.font = "500 14px ui-monospace, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const n of nodes) {
        const active = n.id === hoveredId || drag?.id === n.id;
        ctx.fillStyle = COLORS.node;
        ctx.strokeStyle = active ? COLORS.accentLight : COLORS.accent;
        ctx.lineWidth = active ? 2.5 : 1.5;
        ctx.beginPath();
        ctx.roundRect(n.x - NODE_W / 2, n.y - NODE_H / 2, NODE_W, NODE_H, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = COLORS.text;
        ctx.fillText(n.label, n.x, n.y);
      }

      frameId = requestAnimationFrame(draw);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    frameId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
    };
  }, []);

  return (
    <div className="mt-16 overflow-hidden rounded-xl border border-border bg-surface">
      <div className="flex items-center justify-between border-b border-border px-4 py-2 font-mono text-xs text-muted">
        <span>interactive-sandbox</span>
        <span>drag the nodes</span>
      </div>
      <canvas
        ref={canvasRef}
        aria-label="Interactive system diagram. Drag the nodes to rearrange them."
        className="block h-72 w-full touch-none"
      />
    </div>
  );
}