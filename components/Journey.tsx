"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { startEdges, stops } from "@/lib/journey-data";

type RuntimeNode = {
  id: string;
  label: string;
  period: string;
  x: number;
  y: number;
  w: number;
  h: number;
  hub: boolean;
};
type Edge = { from: string; to: string };
type Packet = { from: string; to: string; start: number; dur: number };

const PORT_R = 5;
const PORT_HIT = 13;

const COLORS = {
  bg: "#0e0d12",
  node: "#1c1a22",
  border: "#3a3744",
  edge: "#3a3744",
  accent: "#8f3fe0",
  accentLight: "#b58af2",
  text: "#ece9f1",
  muted: "#8e8a99",
};

export default function Journey() {
  const [selectedId, setSelectedId] = useState(stops[0].id);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const traceRef = useRef<(() => void) | null>(null);
  const selectedRef = useRef(selectedId);

  useEffect(() => {
    selectedRef.current = selectedId;
  }, [selectedId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let family = "sans-serif";
    let nodes: RuntimeNode[] = [];
    const edges: Edge[] = startEdges.map(([from, to]) => ({ from, to }));

    let hoveredId: string | null = null;
    let hoveredPortId: string | null = null;
    let drag: { id: string; dx: number; dy: number; sx: number; sy: number } | null =
      null;
    let link: { from: string; x: number; y: number } | null = null;
    let frameId = 0;

    // Trace state
    let packets: Packet[] = [];
    let lit = new Set<string>();
    let queued = new Set<string>();
    let tracing = false;
    let finishedAt = 0;

    const readFont = () => {
      family = getComputedStyle(canvas).fontFamily || "sans-serif";
    };

    const find = (id: string) => nodes.find((n) => n.id === id);
    const portPos = (n: RuntimeNode) => ({ x: n.x + n.w / 2, y: n.y });

    const hitNode = (x: number, y: number) => {
      for (let i = nodes.length - 1; i >= 0; i--) {
        const n = nodes[i];
        if (
          x >= n.x - n.w / 2 &&
          x <= n.x + n.w / 2 &&
          y >= n.y - n.h / 2 &&
          y <= n.y + n.h / 2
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

    const clamp = (n: RuntimeNode) => {
      n.x = Math.min(Math.max(n.x, n.w / 2 + 4), width - n.w / 2 - 12);
      n.y = Math.min(Math.max(n.y, n.h / 2 + 4), height - n.h / 2 - 4);
    };

    const spawnFrom = (id: string, now: number) => {
      const a = find(id);
      if (!a) return;
      for (const e of edges) {
        const otherId = e.from === id ? e.to : e.to === id ? e.from : null;
        if (!otherId || queued.has(otherId)) continue;
        const b = find(otherId);
        if (!b) continue;
        queued.add(otherId);
        packets.push({
          from: id,
          to: otherId,
          start: now,
          dur: Math.max(380, Math.hypot(a.x - b.x, a.y - b.y) * 2.4),
        });
      }
    };

    const runTrace = () => {
      const now = performance.now();
      packets = [];
      lit = new Set(["repair"]);
      queued = new Set(["repair"]);
      tracing = true;
      finishedAt = 0;
      spawnFrom("repair", now);
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (nodes.length === 0) {
        const mobile = width < 640;
        nodes = stops.map((s) => {
          const p = mobile ? s.mobile : s.desktop;
          const hub = !!s.hub;
          return {
            id: s.id,
            label: s.label,
            period: s.period,
            x: p.x * width,
            y: p.y * height,
            w: hub ? (mobile ? 128 : 150) : mobile ? 112 : 124,
            h: hub ? 64 : 54,
            hub,
          };
        });
      }
      nodes.forEach(clamp);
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
      drag = { id: hit.id, dx: x - hit.x, dy: y - hit.y, sx: x, sy: y };
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = "grabbing";
    };

    // Only block page scrolling when the finger lands on a stop or its dot
    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      const rect = canvas.getBoundingClientRect();
      const x = t.clientX - rect.left;
      const y = t.clientY - rect.top;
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
        const n = find(drag.id);
        if (n) {
          n.x = x - drag.dx;
          n.y = y - drag.dy;
          clamp(n);
        }
        return;
      }

      const port = hitPort(x, y);
      const hit = hitNode(x, y);
      hoveredPortId = port ? port.id : null;
      hoveredId = hit ? hit.id : null;
      canvas.style.cursor = port ? "crosshair" : hit ? "pointer" : "default";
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
        const { x, y } = getPoint(e);
        // A click without real movement selects the stop
        if (Math.hypot(x - drag.sx, y - drag.sy) < 6) setSelectedId(drag.id);
        drag = null;
        canvas.releasePointerCapture(e.pointerId);
        canvas.style.cursor = hoveredId ? "pointer" : "default";
      }
    };

    const draw = () => {
      const now = performance.now();

      if (tracing) {
        const current = packets;
        packets = [];
        for (const p of current) {
          if (now - p.start >= p.dur) {
            lit.add(p.to);
            spawnFrom(p.to, now);
          } else {
            packets.push(p);
          }
        }
        if (packets.length === 0) {
          if (!finishedAt) finishedAt = now;
          else if (now - finishedAt > 2500) {
            lit.clear();
            tracing = false;
            finishedAt = 0;
          }
        }
      }

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = COLORS.bg;
      ctx.fillRect(0, 0, width, height);

      // Edges
      ctx.lineWidth = 2;
      ctx.strokeStyle = COLORS.edge;
      for (const edge of edges) {
        const a = find(edge.from);
        const b = find(edge.to);
        if (!a || !b) continue;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Temporary line while connecting
      let linkTargetId: string | null = null;
      if (link) {
        const from = find(link.from);
        if (from) {
          const p = portPos(from);
          const target = hitNode(link.x, link.y);
          if (target && target.id !== link.from && !hasEdge(link.from, target.id)) {
            linkTargetId = target.id;
          }
          ctx.strokeStyle = COLORS.accentLight;
          ctx.setLineDash([6, 6]);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(link.x, link.y);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }

      // Trace packets
      for (const p of packets) {
        const a = find(p.from);
        const b = find(p.to);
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

      // Stops
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const n of nodes) {
        const selected = n.id === selectedRef.current;
        const active =
          n.id === hoveredId || drag?.id === n.id || n.id === linkTargetId;
        const isLit = lit.has(n.id);

        ctx.fillStyle = selected || n.id === linkTargetId ? COLORS.accent : COLORS.node;
        ctx.strokeStyle =
          selected || active || isLit
            ? COLORS.accentLight
            : n.hub
            ? COLORS.accent
            : COLORS.border;
        ctx.lineWidth = selected || active || isLit || n.hub ? 2 : 1.5;
        if (isLit) {
          ctx.shadowColor = COLORS.accentLight;
          ctx.shadowBlur = 16;
        }
        ctx.beginPath();
        ctx.roundRect(n.x - n.w / 2, n.y - n.h / 2, n.w, n.h, 4);
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;

        ctx.fillStyle = COLORS.text;
        ctx.font = `700 ${n.hub ? 17 : 15}px ${family}`;
        ctx.fillText(n.label, n.x, n.y - 7);
        ctx.fillStyle = selected ? "#e6d6ff" : COLORS.muted;
        ctx.font = `400 11px ${family}`;
        ctx.fillText(n.period, n.x, n.y + 13);

        const p = portPos(n);
        const portActive = n.id === hoveredPortId || link?.from === n.id;
        ctx.fillStyle = portActive ? COLORS.accentLight : COLORS.accent;
        ctx.beginPath();
        ctx.arc(p.x, p.y, portActive ? PORT_R + 1.5 : PORT_R, 0, Math.PI * 2);
        ctx.fill();
      }

      frameId = requestAnimationFrame(draw);
    };

    traceRef.current = runTrace;
    readFont();
    void document.fonts?.ready.then(readFont);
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
      traceRef.current = null;
      cancelAnimationFrame(frameId);
      observer.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      canvas.removeEventListener("touchstart", onTouchStart);
    };
  }, []);

  const stop = stops.find((s) => s.id === selectedId) ?? stops[0];

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <h2 className="display text-4xl sm:text-5xl">How I got here</h2>

      <div className="mt-6 border border-border bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3 text-sm text-muted">
          <span>Drag the stops around, or click one to read that chapter.</span>
          <button
            type="button"
            onClick={() => traceRef.current?.()}
            className="bg-primary px-4 py-1.5 font-medium text-white transition hover:bg-primary-deep"
          >
            Trace the path
          </button>
        </div>

        <canvas
          ref={canvasRef}
          aria-label="Diagram of my path from the repair bench to web development. Use the buttons below the diagram to read each chapter."
          className="block h-[34rem] w-full touch-pan-y font-sans sm:h-[22rem]"
        />

        <ul className="flex flex-wrap gap-2 border-t border-border p-3">
          {stops.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                aria-pressed={s.id === selectedId}
                onClick={() => setSelectedId(s.id)}
                className={`border px-3 py-1 text-sm transition ${
                  s.id === selectedId
                    ? "border-primary bg-primary text-white"
                    : "border-border text-muted hover:border-primary-light hover:text-text"
                }`}
              >
                {s.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence mode="wait">
        <motion.article
          key={stop.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className={`mt-10 grid gap-10 ${
            stop.photos ? "md:grid-cols-[1.1fr_1fr]" : "max-w-2xl"
          }`}
        >
          <div>
            <p className="text-sm text-primary-light">
              {stop.period === "now" ? "Now" : stop.period}
            </p>
            <h3 className="display mt-2 text-3xl sm:text-4xl">{stop.title}</h3>
            <div className="mt-5 space-y-4 font-serif text-lg leading-relaxed text-text/85">
              {stop.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {stop.link && (
              <Link
                href={stop.link.href}
                className="mt-6 inline-block border-b border-primary-light pb-1 text-primary-light transition hover:text-text"
              >
                {stop.link.text} →
              </Link>
            )}
          </div>

          {stop.photos && (
            <div className="space-y-6">
              {stop.photos.map((p) => (
                <figure key={p.src}>
                  <Image
                    src={p.src}
                    alt={p.alt}
                    width={p.width}
                    height={p.height}
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="h-auto w-full border border-border"
                  />
                  <figcaption className="mt-2 text-xs text-muted">
                    {p.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </motion.article>
      </AnimatePresence>
    </section>
  );
}