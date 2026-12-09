"use client";

import { useEffect, useRef, useState } from "react";

const GRID = 20;
const CELL = 20;
const SIZE = GRID * CELL;
const BASE_TICK = 120;
const MIN_TICK = 60;
const STORAGE_KEY = "snake-best";

type Dir = "up" | "down" | "left" | "right";
type Point = { x: number; y: number };

const VEC: Record<Dir, Point> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

const OPPOSITE: Record<Dir, Dir> = {
  up: "down",
  down: "up",
  left: "right",
  right: "left",
};

const KEYS: Record<string, Dir> = {
  arrowup: "up",
  w: "up",
  arrowdown: "down",
  s: "down",
  arrowleft: "left",
  a: "left",
  arrowright: "right",
  d: "right",
};

const COLORS = {
  bg: "#0f0d1a",
  checker: "#13111f",
  snake: "#7c3aed",
  head: "#a78bfa",
  food: "#8b5cf6",
};

function readBest() {
  if (typeof window === "undefined") return 0;
  try {
    return Number(window.localStorage.getItem(STORAGE_KEY)) || 0;
  } catch {
    return 0;
  }
}

export default function SnakeGame({
  onExit,
}: {
  onExit: (score: number) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(readBest);
  const [over, setOver] = useState(false);

  const scoreRef = useRef(0);
  const bestRef = useRef(best);
  const exitRef = useRef(onExit);
  const swipeRef = useRef<Point | null>(null);
  const controlRef = useRef<{
    turn: (d: Dir) => void;
    restart: () => void;
  } | null>(null);

  useEffect(() => {
    exitRef.current = onExit;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = SIZE * dpr;
    canvas.height = SIZE * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let snake: Point[] = [];
    let food: Point = { x: 0, y: 0 };
    let dir: Dir = "right";
    let queued: Dir[] = [];
    let dead = false;
    let acc = 0;
    let last = 0;
    let frameId = 0;

    const placeFood = () => {
      while (true) {
        const p = {
          x: Math.floor(Math.random() * GRID),
          y: Math.floor(Math.random() * GRID),
        };
        if (!snake.some((s) => s.x === p.x && s.y === p.y)) {
          food = p;
          return;
        }
      }
    };

    const initGame = () => {
      snake = [
        { x: 8, y: 10 },
        { x: 7, y: 10 },
        { x: 6, y: 10 },
      ];
      dir = "right";
      queued = [];
      dead = false;
      acc = 0;
      scoreRef.current = 0;
      placeFood();
    };

    const restart = () => {
      initGame();
      setScore(0);
      setOver(false);
    };

    const turn = (d: Dir) => {
      const ref = queued.length ? queued[queued.length - 1] : dir;
      if (d === ref || d === OPPOSITE[ref]) return;
      if (queued.length < 2) queued.push(d);
    };

    const end = () => {
      dead = true;
      if (scoreRef.current > bestRef.current) {
        bestRef.current = scoreRef.current;
        setBest(scoreRef.current);
        try {
          window.localStorage.setItem(STORAGE_KEY, String(scoreRef.current));
        } catch {
          // storage unavailable, the score just won't persist
        }
      }
      setOver(true);
    };

    const step = () => {
      const next = queued.shift();
      if (next) dir = next;

      const head = { x: snake[0].x + VEC[dir].x, y: snake[0].y + VEC[dir].y };
      const ate = head.x === food.x && head.y === food.y;
      const body = ate ? snake : snake.slice(0, -1);

      if (
        head.x < 0 ||
        head.y < 0 ||
        head.x >= GRID ||
        head.y >= GRID ||
        body.some((p) => p.x === head.x && p.y === head.y)
      ) {
        end();
        return;
      }

      snake.unshift(head);
      if (ate) {
        scoreRef.current += 1;
        setScore(scoreRef.current);
        placeFood();
      } else {
        snake.pop();
      }
    };

    const draw = () => {
      ctx.fillStyle = COLORS.bg;
      ctx.fillRect(0, 0, SIZE, SIZE);

      ctx.fillStyle = COLORS.checker;
      for (let x = 0; x < GRID; x++) {
        for (let y = 0; y < GRID; y++) {
          if ((x + y) % 2 === 0) ctx.fillRect(x * CELL, y * CELL, CELL, CELL);
        }
      }

      ctx.shadowColor = COLORS.food;
      ctx.shadowBlur = 12;
      ctx.fillStyle = COLORS.food;
      ctx.beginPath();
      ctx.arc(
        food.x * CELL + CELL / 2,
        food.y * CELL + CELL / 2,
        CELL / 2 - 3,
        0,
        Math.PI * 2
      );
      ctx.fill();
      ctx.shadowBlur = 0;

      snake.forEach((p, i) => {
        ctx.fillStyle = i === 0 ? COLORS.head : COLORS.snake;
        ctx.beginPath();
        ctx.roundRect(p.x * CELL + 1, p.y * CELL + 1, CELL - 2, CELL - 2, 5);
        ctx.fill();
      });
    };

    const loop = (t: number) => {
      if (!last) last = t;
      acc = Math.min(acc + (t - last), 250);
      last = t;

      const tick = Math.max(MIN_TICK, BASE_TICK - scoreRef.current * 2);
      while (acc >= tick && !dead) {
        step();
        acc -= tick;
      }
      if (dead) acc = 0;

      draw();
      frameId = requestAnimationFrame(loop);
    };

    const onKey = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();

      if (key === "escape" || key === "q") {
        e.preventDefault();
        exitRef.current(scoreRef.current);
        return;
      }

      const d = KEYS[key];
      if (d) {
        e.preventDefault();
        turn(d);
        return;
      }

      if (dead && (key === "enter" || key === "r" || key === " ")) {
        e.preventDefault();
        restart();
      }
    };

    initGame();
    controlRef.current = { turn, restart };
    window.addEventListener("keydown", onKey);
    frameId = requestAnimationFrame(loop);

    return () => {
      controlRef.current = null;
      cancelAnimationFrame(frameId);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const padButton =
    "flex h-12 w-12 items-center justify-center rounded-lg border border-border font-mono text-lg text-muted active:border-primary active:text-primary-light";

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <div className="flex w-full max-w-[22rem] items-center justify-between font-mono text-xs text-muted">
        <span>
          score <span className="text-primary-light">{score}</span>
        </span>
        <span>
          best <span className="text-primary-light">{best}</span>
        </span>
        <button
          type="button"
          onClick={() => exitRef.current(scoreRef.current)}
          className="rounded-md border border-border px-2 py-1 transition hover:border-primary hover:text-primary-light"
        >
          exit (esc)
        </button>
      </div>

      <div className="relative w-full max-w-[22rem]">
        <canvas
          ref={canvasRef}
          aria-label="Snake game. Use the arrow keys or W A S D to move, and Escape to exit."
          className="block aspect-square w-full touch-none rounded-lg border border-border"
          onPointerDown={(e) => {
            swipeRef.current = { x: e.clientX, y: e.clientY };
          }}
          onPointerUp={(e) => {
            const start = swipeRef.current;
            swipeRef.current = null;
            if (!start) return;
            const dx = e.clientX - start.x;
            const dy = e.clientY - start.y;
            if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
            if (Math.abs(dx) > Math.abs(dy)) {
              controlRef.current?.turn(dx > 0 ? "right" : "left");
            } else {
              controlRef.current?.turn(dy > 0 ? "down" : "up");
            }
          }}
        />

        {over && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-lg bg-base/80 text-center font-mono">
            <p className="text-lg text-primary-light">Game over</p>
            <p className="text-sm text-muted">Score: {score}</p>
            <button
              type="button"
              onClick={() => controlRef.current?.restart()}
              className="rounded-md bg-primary px-4 py-2 text-sm text-white transition hover:bg-primary-deep"
            >
              Play again (Enter)
            </button>
          </div>
        )}
      </div>

      {/* On-screen d-pad for small screens */}
      <div className="grid grid-cols-3 gap-2 md:hidden">
        <span />
        <button
          type="button"
          aria-label="Up"
          className={padButton}
          onClick={() => controlRef.current?.turn("up")}
        >
          ↑
        </button>
        <span />
        <button
          type="button"
          aria-label="Left"
          className={padButton}
          onClick={() => controlRef.current?.turn("left")}
        >
          ←
        </button>
        <button
          type="button"
          aria-label="Down"
          className={padButton}
          onClick={() => controlRef.current?.turn("down")}
        >
          ↓
        </button>
        <button
          type="button"
          aria-label="Right"
          className={padButton}
          onClick={() => controlRef.current?.turn("right")}
        >
          →
        </button>
      </div>
    </div>
  );
}