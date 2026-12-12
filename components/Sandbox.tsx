"use client";

import { useEffect, useRef } from "react";

type SandboxNode = { id: string; label: string; x: number; y: number };
type Edge = { from: string; to: string };
type Packet = {
  from: string;
  to: string;
  start: number;
  dur: number;
  cum: number;
};

const NODE_W = 120;
const NODE_H = 44;
const PORT_R = 6;
const PORT_HIT = 12;

const COLORS = {
  bg: "#0f0d1a",
  node: "#161326",
  border: "#2a2540",
  accent: "#7c3aed",
  accentLight: "#8b5cf6",
  text: "#e8e6f2",
  muted: "#8b87a3",
};

export default function Sandbox() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pingRef = useRef<(() => void) | null>(null);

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
    let hoveredPortId: string | null = null;
    let drag: { id: string; dx: number; dy: number } | null = null;
    let link: { from: string; x: number; y: number } | null = null;
    let frameId = 0;

    // Ping state
    let packets: Packet[] = [];
    let results = new Map<string, number>();
    let queued = new Set<string>();
    let pingActive = false;

    const findNode = (id: string) => nodes.find((n) => n.id === id);

    const portPos = (n: SandboxNode) => ({ x: n.x + NODE_W / 2, y: n.y });

    const hitNode = (x: number, y: number) => {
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

    const hitPort = (x: number, y: number) => {
      for (let i = nodes.length - 1; i >= 0; i--) {
        const p = portPos(nodes[i]);
        if (Math.hypot(x - p.x, y - p.y) <= PORT_HIT) return nodes[i];
      }
      return null;
    };

    const hasEdge = (a: string, b: string) =>
      edges.some(
        (e) => (e.from === a && e.to === b) || (e.from === b && e.to === a)
      );

    const spawnFrom = (id: string, cum: number, now: number) => {
      const a = findNode(id);
      if (!a) return;
      for (const e of edges) {
        const otherId = e.from === id ? e.to : e.to === id ? e.from : null;
        if (!otherId || queued.has(otherId)) continue;
        const b = findNode(otherId);
        if (!b) continue;
        const hop = Math.round(
          Math.hypot(a.x - b.x, a.y - b.y) * 0.1 + 4 + Math.random() * 8
        );
        queued.add(otherId);
        packets.push({
          from: id,
          to: otherId,
          start: now,
          dur: hop * 12,
          cum: cum + hop,
        });
      }
    };

    const runPing = () => {
      const now = performance.now();
      packets = [];
      results = new Map([["frontend", 0]]);
      queued = new Set(["frontend"]);
      pingActive = true;
      spawnFrom("frontend", 0, now);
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

      const port = hitPort(x, y);
      if (port) {
        link = { from: port.id, x, y };
        canvas.setPointerCapture(e.pointerId);
        canvas.style.cursor = "crosshair";
        return;
      }

      const hit = hitNode(x, y);
      if (!hit) return;
      drag = { id: hit.id, dx: x - hit.x, dy: y - hit.y };
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = "grabbing";
    };

    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      const rect = canvas.getBoundingClientRect();
      const x = t.clientX - rect.left;
      const y = t.clientY - rect.top;
      // Only block page scrolling when the finger lands on a node or a dot
      if (hitPort(x, y) || hitNode(x, y)) e.preventDefault();
    };

    const onPointerMove = (e: PointerEvent) => {
      const { x, y } = getPoint(e);

      if (link) {
        link.x = x;
        link.y = y;
        return;
      }

      if (drag) {
        const n = findNode(drag.id);
        if (n) {
          n.x = Math.min(Math.max(x - drag.dx, NODE_W / 2), width - NODE_W / 2);
          n.y = Math.min(Math.max(y - drag.dy, NODE_H / 2), height - NODE_H / 2);
        }
        return;
      }

      const port = hitPort(x, y);
      const hit = hitNode(x, y);
      hoveredPortId = port ? port.id : null;
      hoveredId = hit ? hit.id : null;
      canvas.style.cursor = port ? "crosshair" : hit ? "grab" : "default";
    };

    const onPointerUp = (e: PointerEvent) => {
      if (link) {
        const { x, y } = getPoint(e);
        const target = hitNode(x, y);
        if (target && target.id !== link.from && !hasEdge(link.from, target.id)) {
          edges.push({ from: link.from, to: target.id });
        }
        link = null;
        canvas.releasePointerCapture(e.pointerId);
        canvas.style.cursor = "default";
        return;
      }

      if (drag) {
        drag = null;
        canvas.releasePointerCapture(e.pointerId);
        canvas.style.cursor = hoveredId ? "grab" : "default";
      }
    };

    const draw = () => {
      const now = performance.now();

      // Advance the ping: packets that arrived reveal their node and spawn the next hop
      if (pingActive) {
        const current = packets;
        packets = [];
        for (const p of current) {
          if (now - p.start >= p.dur) {
            results.set(p.to, p.cum);
            spawnFrom(p.to, p.cum, now);
          } else {
            packets.push(p);
          }
        }
      }
      const finished = pingActive && packets.length === 0;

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

      // Temporary line while connecting
      let linkTargetId: string | null = null;
      if (link) {
        const from = findNode(link.from);
        if (from) {
          const p = portPos(from);
          const target = hitNode(link.x, link.y);
          if (target && target.id !== link.from && !hasEdge(link.from, target.id)) {
            linkTargetId = target.id;
          }

          ctx.strokeStyle = COLORS.accentLight;
          ctx.lineWidth = 2;
          ctx.setLineDash([6, 6]);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(link.x, link.y);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }

      // Ping packets
      for (const p of packets) {
        const a = findNode(p.from);
        const b = findNode(p.to);
        if (!a || !b) continue;
        const t = Math.min((now - p.start) / p.dur, 1);
        ctx.shadowColor = COLORS.accentLight;
        ctx.shadowBlur = 14;
        ctx.fillStyle = COLORS.text;
        ctx.beginPath();
        ctx.arc(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Nodes
      ctx.font = "500 14px ui-monospace, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const n of nodes) {
        const active =
          n.id === hoveredId || drag?.id === n.id || n.id === linkTargetId;
        ctx.fillStyle = n.id === linkTargetId ? COLORS.accent : COLORS.node;
        ctx.strokeStyle = active ? COLORS.accentLight : COLORS.accent;
        ctx.lineWidth = active ? 2.5 : 1.5;
        ctx.beginPath();
        ctx.roundRect(n.x - NODE_W / 2, n.y - NODE_H / 2, NODE_W, NODE_H, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = COLORS.text;
        ctx.fillText(n.label, n.x, n.y);

        // Port
        const p = portPos(n);
        const portActive = n.id === hoveredPortId || link?.from === n.id;
        ctx.fillStyle = portActive ? COLORS.accentLight : COLORS.accent;
        ctx.beginPath();
        ctx.arc(p.x, p.y, portActive ? PORT_R + 1.5 : PORT_R, 0, Math.PI * 2);
        ctx.fill();
      }

      // Ping results under each node
      if (pingActive) {
        ctx.font = "12px ui-monospace, monospace";
        for (const n of nodes) {
          let text: string | null = null;
          let color = COLORS.accentLight;
          if (results.has(n.id)) {
            text = n.id === "frontend" ? "origin" : `${results.get(n.id)} ms`;
          } else if (finished) {
            text = "no route";
            color = COLORS.muted;
          }
          if (!text) continue;
          const below = n.y + NODE_H / 2 + 18 <= height;
          const ly = below ? n.y + NODE_H / 2 + 12 : n.y - NODE_H / 2 - 12;
          ctx.fillStyle = color;
          ctx.fillText(text, n.x, ly);
        }
      }

      frameId = requestAnimationFrame(draw);
    };

    pingRef.current = runPing;
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    canvas.addEventListener("touchstart", onTouchStart, { passive: false });
    frameId = requestAnimationFrame(draw);

    return () => {
      pingRef.current = null;
      cancelAnimationFrame(frameId);
      observer.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      canvas.removeEventListener("touchstart", onTouchStart);
    };
  }, []);

  return (
    <div className="mt-16 overflow-hidden rounded-xl border border-border bg-surface">
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2 font-mono text-xs text-muted">
        <span>interactive-sandbox</span>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline">
            drag nodes · drag from the dot to connect
          </span>
          <button
            type="button"
            onClick={() => pingRef.current?.()}
            className="rounded-md bg-primary px-3 py-1 font-medium text-white transition hover:bg-primary-deep"
          >
            Run ping test
          </button>
        </div>
      </div>
      <canvas
        ref={canvasRef}
        aria-label="Interactive system diagram. Drag nodes to rearrange them, or drag from a node's dot to another node to connect them. Use the Run ping test button to send packets from the Frontend node."
        className="block h-72 w-full touch-pan-y"
      />
    </div>
  );
}