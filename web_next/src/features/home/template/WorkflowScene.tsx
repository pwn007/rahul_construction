'use client';

import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/cn';

/*
  How we work — the model that builds itself (client, 6 Dec 2026).

  One house on one plot, the way a Jaipur independent house is often built: two
  storeys, a terrace, a flat roof with a parapet and a tank on it. Each step of
  the process adds what that step produces, and nothing is taken away except
  the props of a passing stage (the pin, the floating plan, the crane, the site
  camera):

      0  the plot, marked out — boundary, pegs, a pin
      1  the plan drawn on the plot, and floating over it
      2  plinth, columns and slabs rise; a crane
      3  masonry walls; a live site camera
      4  plaster, glass, door, terrace rail, tank, trees, path; the keys
      5  the lights on; the twelve-month care badge

  Everything is written in plot units (x along the road, y towards the viewer,
  z up) and goes through `p()`, the only place that knows the screen. Drawing
  order is furthest first (painter's), so the layers below interleave by depth,
  not by step.
*/

const S = 20;
const CX = 0.866 * S;
const CY = 0.5 * S;

type V = readonly [number, number, number];

function p([x, y, z]: V): [number, number] {
  return [(x - y) * CX, (x + y) * CY - z * S];
}
const pt = (v: V) => p(v).map((n) => n.toFixed(1)).join(' ');
const face = (...vs: V[]) => `M${vs.map(pt).join(' L')} Z`;
const line = (...vs: V[]) => `M${vs.map(pt).join(' L')}`;

/* Plaster on the light side, shade on the side facing the viewer's left. */
type Tone = { top: string; right: string; front: string };
const BASE: Tone = { top: '#e4ebf6', right: '#cbd5e7', front: '#aebbd4' };
const CONCRETE: Tone = { top: '#e9eef7', right: '#b7c2da', front: '#8e9bbb' };
const MASONRY: Tone = { top: '#d9c6b0', right: '#c4a98f', front: '#9a7f69' };
const PLASTER: Tone = { top: '#ffffff', right: '#eef2f8', front: '#c5cfe2' };
const CYAN = '#00bbee';
const AMBER = '#e5a52a';
const GLASS = '#1d3283';
const LIT = '#ffd479';

function Box({ x0, x1, y0, y1, z0, z1, tone, className, style }: { x0: number; x1: number; y0: number; y1: number; z0: number; z1: number; tone: Tone; className?: string; style?: CSSProperties }) {
  return (
    <g className={className} style={style} stroke="#03094e" strokeOpacity={0.12} strokeWidth={0.6} strokeLinejoin="round">
      <path d={face([x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1])} fill={tone.right} />
      <path d={face([x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1])} fill={tone.front} />
      <path d={face([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])} fill={tone.top} />
    </g>
  );
}

/* A pane on the face y = k (front) or x = k (right). */
const paneY = (y: number, x0: number, x1: number, z0: number, z1: number) => face([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]);
const paneX = (x: number, y0: number, y1: number, z0: number, z1: number) => face([x, y0, z0], [x, y1, z0], [x, y1, z1], [x, y0, z1]);

/* The house. Ground storey on a plinth, the first storey set back to leave a
   terrace over the right-hand rooms. */
const PLINTH = 0.45;
const G = { x0: 2, x1: 10, y0: 2, y1: 8 };
const SLAB1 = [3, 3.3] as const;
const F = { x0: 2, x1: 7.5, y0: 2, y1: 8 };
const ROOF = [6, 6.3] as const;
const OVER = 0.15;

const G_COLS = [2, 5.85, 9.65].flatMap((x) => [2, 4.85, 7.65].map((y) => [x, y] as const));
const F_COLS = [2, 4.6, 7.15].flatMap((x) => [2, 4.85, 7.65].map((y) => [x, y] as const));
/* Back to front, so nearer columns paint over farther ones. */
const byDepth = (a: readonly [number, number], b: readonly [number, number]) => a[0] + a[1] - (b[0] + b[1]);

const WINDOWS = {
  front: [
    [2.6, 4.2, 1.2, 2.4],
    [7.0, 9.3, 1.2, 2.4],
    [2.6, 6.9, 3.95, 5.55],
  ],
  right: [
    [10, 3.0, 4.6, 1.2, 2.4],
    [10, 5.6, 7.2, 1.2, 2.4],
    [7.5, 2.8, 4.4, 4.0, 5.4],
  ],
} as const;

export function WorkflowScene({ active, label }: { active: number; label: string }) {
  /** A layer present from step `from` until (not including) step `until`. */
  const l = (from: number, until = 99, delay = 0, className?: string) => ({
    className: cn('wf-l', from <= active && active < until && 'on', active === from && 'hot', className),
    style: { '--d': `${delay}ms` } as CSSProperties,
  });
  const rise = (delay: number) => ({ className: 'wf-rise', style: { '--d': `${delay}ms` } as CSSProperties });

  return (
    <svg viewBox="-195 -150 430 400" className="relative h-full w-full" role="img" aria-label={label}>
      {/* ── The plot: a model base with its own grid. */}
      <Box x0={0} x1={12} y0={0} y1={10} z0={-0.7} z1={0} tone={BASE} />
      <g stroke="#03094e" strokeOpacity={0.07} strokeWidth={0.8}>
        {Array.from({ length: 11 }, (_, i) => (
          <path key={`x${i}`} d={line([i + 1, 0, 0], [i + 1, 10, 0])} />
        ))}
        {Array.from({ length: 9 }, (_, i) => (
          <path key={`y${i}`} d={line([0, i + 1, 0], [12, i + 1, 0])} />
        ))}
      </g>

      {/* 0 — the plot, marked out. */}
      <g {...l(0)}>
        <path className="wf-hot-line" d={face([0.5, 0.5, 0], [11.5, 0.5, 0], [11.5, 9.5, 0], [0.5, 9.5, 0])} fill="none" strokeWidth={1.4} strokeDasharray="6 5" />
      </g>

      {/* 1 — the plan, drawn on the ground. */}
      <g {...l(1)}>
        <g className="wf-hot-line" fill="none" strokeWidth={1.3}>
          <path d={face([G.x0, G.y0, 0], [G.x1, G.y0, 0], [G.x1, G.y1, 0], [G.x0, G.y1, 0])} />
          <path d={line([6, 2, 0], [6, 8, 0])} />
          <path d={line([2, 5, 0], [6, 5, 0])} />
          <path d={line([8.2, 2, 0], [8.2, 5, 0], [10, 5, 0])} />
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={line([6.3, 5.7 + i * 0.4, 0], [7.8, 5.7 + i * 0.4, 0])} strokeWidth={0.8} />
          ))}
          <path d={line([2, 9, 0], [10, 9, 0])} strokeWidth={0.8} />
          <path d={line([2, 8.75, 0], [2, 9.25, 0])} strokeWidth={0.8} />
          <path d={line([10, 8.75, 0], [10, 9.25, 0])} strokeWidth={0.8} />
        </g>
      </g>

      {/* 0 — survey pegs at the corners of the house, until the plinth covers them. */}
      <g {...l(0, 2, 150)}>
        {[[G.x0, G.y0], [G.x1, G.y0], [G.x1, G.y1], [G.x0, G.y1]].map(([x, y]) => {
          const [bx, by] = p([x, y, 0]);
          return (
            <g key={`${x}${y}`}>
              <line x1={bx} y1={by} x2={bx} y2={by - 22} stroke="#03094e" strokeOpacity={0.55} strokeWidth={1.6} />
              <path d={`M${bx} ${by - 22} l10 3.5 l-10 3.5 Z`} fill={CYAN} />
              <ellipse cx={bx} cy={by} rx={4} ry={2} fill={CYAN} opacity={0.6} />
            </g>
          );
        })}
      </g>

      {/* 2–3 — the crane, behind the house at the back corner. */}
      <g {...l(2, 4, 900)} stroke={AMBER} strokeLinecap="round" fill="none">
        {(() => {
          const foot = p([11.2, 0.9, 0]);
          const top = p([11.2, 0.9, 7.6]);
          const jibA = p([2.8, 0.9, 7.6]);
          const jibB = p([13.4, 0.9, 7.6]);
          const hook = p([5.2, 0.9, 7.6]);
          const zig = Array.from({ length: 12 }, (_, i) => {
            const y = foot[1] - ((foot[1] - top[1]) * (i + 0.5)) / 12;
            return `${i % 2 ? 'L' : i === 0 ? 'M' : 'L'}${(foot[0] + (i % 2 ? 4 : -4)).toFixed(1)} ${y.toFixed(1)}`;
          }).join(' ');
          return (
            <>
              <line x1={foot[0] - 4} y1={foot[1]} x2={top[0] - 4} y2={top[1]} strokeWidth={1.6} />
              <line x1={foot[0] + 4} y1={foot[1]} x2={top[0] + 4} y2={top[1]} strokeWidth={1.6} />
              <path d={zig} strokeWidth={0.9} />
              <line x1={jibA[0]} y1={jibA[1]} x2={jibB[0]} y2={jibB[1]} strokeWidth={2.2} />
              <line x1={top[0]} y1={top[1] - 14} x2={jibA[0]} y2={jibA[1]} strokeWidth={0.8} />
              <line x1={top[0]} y1={top[1] - 14} x2={jibB[0]} y2={jibB[1]} strokeWidth={0.8} />
              <line x1={top[0]} y1={top[1]} x2={top[0]} y2={top[1] - 14} strokeWidth={1.6} />
              <rect x={jibB[0] - 14} y={jibB[1] - 2} width={12} height={9} fill={AMBER} stroke="none" />
              <rect x={top[0] - 6} y={top[1] + 2} width={12} height={9} rx={1.5} fill={AMBER} stroke="none" />
              <line x1={hook[0]} y1={hook[1]} x2={hook[0]} y2={hook[1] + 34} strokeWidth={0.9} />
              <rect x={hook[0] - 12} y={hook[1] + 34} width={24} height={4} fill="#8e9bbb" stroke="none" />
            </>
          );
        })()}
      </g>

      {/* 5 — warm light pooled round the lived-in house. */}
      <g {...l(5)}>
        <ellipse cx={p([6, 5, 0])[0]} cy={p([6, 5, 0])[1] - 40} rx={190} ry={120} fill="url(#wf-warm)" />
      </g>

      {/* 4 — the path from the door to the road. */}
      <g {...l(4, 99, 300)}>
        <path d={face([5.1, 8, 0.01], [6.2, 8, 0.01], [6.2, 10, 0.01], [5.1, 10, 0.01])} fill="#b9c4dc" opacity={0.55} />
      </g>

      {/* ── The house, furthest first. */}
      <g {...l(2)}>
        <Box {...G} x0={G.x0 - 0.1} x1={G.x1 + 0.1} y0={G.y0 - 0.1} y1={G.y1 + 0.1} z0={0} z1={PLINTH} tone={CONCRETE} />
      </g>
      <g {...l(2, 99, 120)}>
        {[...G_COLS].sort(byDepth).map(([x, y], i) => (
          <Box key={`g${x}${y}`} x0={x} x1={x + 0.35} y0={y} y1={y + 0.35} z0={PLINTH} z1={SLAB1[0]} tone={CONCRETE} {...rise(120 + i * 45)} />
        ))}
      </g>
      <g {...l(3)}>
        <g {...rise(0)}>
          <Box {...G} z0={PLINTH} z1={SLAB1[0]} tone={MASONRY} />
          <Courses {...G} z0={PLINTH} z1={SLAB1[0]} />
        </g>
      </g>
      <g {...l(4)}>
        <Box {...G} z0={PLINTH} z1={SLAB1[0]} tone={PLASTER} />
      </g>
      <g {...l(2, 99, 560)}>
        <Box x0={G.x0 - OVER} x1={G.x1 + OVER} y0={G.y0 - OVER} y1={G.y1 + OVER} z0={SLAB1[0]} z1={SLAB1[1]} tone={CONCRETE} />
      </g>
      <g {...l(2, 99, 680)}>
        {[...F_COLS].sort(byDepth).map(([x, y], i) => (
          <Box key={`f${x}${y}`} x0={x} x1={x + 0.35} y0={y} y1={y + 0.35} z0={SLAB1[1]} z1={ROOF[0]} tone={CONCRETE} {...rise(680 + i * 45)} />
        ))}
      </g>
      <g {...l(3, 99, 250)}>
        <g {...rise(250)}>
          <Box {...F} z0={SLAB1[1]} z1={ROOF[0]} tone={MASONRY} />
          <Courses {...F} z0={SLAB1[1]} z1={ROOF[0]} />
        </g>
      </g>
      <g {...l(4)}>
        <Box {...F} z0={SLAB1[1]} z1={ROOF[0]} tone={PLASTER} />
      </g>

      {/* 4 — glass and the door, on the two faces the viewer sees. */}
      <g {...l(4, 99, 200)}>
        {WINDOWS.front.map(([x0, x1, z0, z1]) => (
          <path key={`wf${x0}${z0}`} className="wf-glass" d={paneY(G.y1 + 0.01, x0, x1, z0, z1)} />
        ))}
        {WINDOWS.right.map(([x, y0, y1, z0, z1]) => (
          <path key={`wr${x}${y0}${z0}`} className="wf-glass" d={paneX(x + 0.01, y0, y1, z0, z1)} />
        ))}
        <path d={paneY(G.y1 + 0.01, 5.1, 6.2, PLINTH, 2.55)} fill="#8a5a3c" />
        <path d={paneX(F.x1 + 0.01, 5.4, 6.6, SLAB1[1], 5.6)} className="wf-glass" />
      </g>

      <g {...l(2, 99, 1000)}>
        <Box x0={F.x0 - OVER} x1={F.x1 + OVER} y0={F.y0 - OVER} y1={F.y1 + OVER} z0={ROOF[0]} z1={ROOF[1]} tone={CONCRETE} />
      </g>

      {/* 4 — parapet, the tank on the roof, the terrace rail. */}
      <g {...l(4, 99, 350)}>
        <Box x0={F.x0 - OVER} x1={F.x1 + OVER} y0={F.y0 - OVER} y1={F.y1 + OVER} z0={ROOF[1]} z1={ROOF[1] + 0.45} tone={PLASTER} />
        <path d={face([F.x0, F.y0, ROOF[1] + 0.45], [F.x1, F.y0, ROOF[1] + 0.45], [F.x1, F.y1, ROOF[1] + 0.45], [F.x0, F.y1, ROOF[1] + 0.45])} fill="#c3cde2" />
        <Box x0={2.5} x1={3.5} y0={2.5} y1={3.5} z0={ROOF[1] + 0.45} z1={ROOF[1] + 1.25} tone={{ top: '#3a4466', right: '#2a3352', front: '#1d2440' }} />
        <path d={paneX(G.x1 + OVER + 0.01, G.y0 - OVER, G.y1 + OVER, SLAB1[1], SLAB1[1] + 0.6)} fill="#bfe9fb" fillOpacity={0.4} stroke="#03094e" strokeOpacity={0.25} strokeWidth={0.8} />
        <path d={paneY(G.y1 + OVER + 0.01, F.x1 + OVER, G.x1 + OVER, SLAB1[1], SLAB1[1] + 0.6)} fill="#bfe9fb" fillOpacity={0.4} stroke="#03094e" strokeOpacity={0.25} strokeWidth={0.8} />
      </g>

      {/* 3 — the site camera, on a pole to the right of the house. */}
      <g {...l(3, 4, 450)}>
        {(() => {
          const foot = p([11.2, 6, 0]);
          const head: [number, number] = [foot[0], foot[1] - 70];
          return (
            <>
              <line x1={foot[0]} y1={foot[1]} x2={head[0]} y2={head[1]} stroke="#6a7898" strokeWidth={2} />
              <rect x={head[0] - 14} y={head[1] - 8} width={20} height={11} rx={2.5} fill="#3a4870" />
              <circle cx={head[0] - 14} cy={head[1] - 2.5} r={3} fill={CYAN} />
              <g fill="none" stroke={CYAN} strokeWidth={1.6} strokeLinecap="round">
                {[10, 17, 24].map((r, i) => (
                  <path key={r} className="wf-wave" style={{ '--i': i } as CSSProperties} d={`M${head[0] + 10} ${head[1] - r} a${r} ${r} 0 0 1 ${r} ${r}`} />
                ))}
              </g>
              <g className="wf-bob">
                <rect x={head[0] + 6} y={head[1] - 60} width={54} height={20} rx={10} fill="#e5484d" />
                <circle cx={head[0] + 17} cy={head[1] - 50} r={3} fill="#ffffff" className="wf-blink" />
                <text x={head[0] + 24} y={head[1] - 46.5} fill="#ffffff" fontSize={10} fontWeight={600} letterSpacing={1}>
                  LIVE
                </text>
              </g>
            </>
          );
        })()}
      </g>

      {/* 5 — the lights on. */}
      <g {...l(5, 99, 150)}>
        {WINDOWS.front.map(([x0, x1, z0, z1]) => (
          <path key={`lf${x0}${z0}`} d={paneY(G.y1 + 0.02, x0, x1, z0, z1)} fill={LIT} />
        ))}
        {WINDOWS.right.map(([x, y0, y1, z0, z1]) => (
          <path key={`lr${x}${y0}${z0}`} d={paneX(x + 0.02, y0, y1, z0, z1)} fill={LIT} opacity={0.85} />
        ))}
      </g>

      {/* 4 — trees, nearest of all. */}
      <g {...l(4, 99, 500)}>
        <Tree at={[11.1, 8.9]} />
        <Tree at={[0.9, 8.7]} scale={0.85} />
      </g>

      {/* ── Floating marks, one per stage. */}
      <Float {...l(0, 1, 300)} at={p([6, 5, 0])} lift={58}>
        <path d="M0 0 C-6 -9 -14 -15 -14 -25 a14 14 0 0 1 28 0 C14 -15 6 -9 0 0 Z" fill={CYAN} />
        <circle cx={0} cy={-25} r={5.5} fill="#03094e" />
      </Float>

      <g {...l(1, 2, 250)}>
        <g className="wf-bob">
          <path d={face([G.x0, G.y0, 4.6], [G.x1, G.y0, 4.6], [G.x1, G.y1, 4.6], [G.x0, G.y1, 4.6])} fill={CYAN} fillOpacity={0.1} stroke={CYAN} strokeWidth={1.2} />
          <g fill="none" stroke={CYAN} strokeOpacity={0.8} strokeWidth={1}>
            <path d={line([6, 2, 4.6], [6, 8, 4.6])} />
            <path d={line([2, 5, 4.6], [6, 5, 4.6])} />
            <path d={line([8.2, 2, 4.6], [8.2, 5, 4.6], [10, 5, 4.6])} />
          </g>
          {[[G.x0, G.y0], [G.x1, G.y0], [G.x1, G.y1], [G.x0, G.y1]].map(([x, y]) => (
            <path key={`d${x}${y}`} d={line([x, y, 0.05], [x, y, 4.6])} stroke={CYAN} strokeOpacity={0.35} strokeDasharray="3 4" />
          ))}
        </g>
      </g>

      <Float {...l(4, 5, 650)} at={p([4.75, 5, ROOF[1]])} lift={70}>
        <circle r={22} fill={CYAN} />
        <g fill="none" stroke="#03094e" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
          <circle cx={-6} cy={-5} r={6} />
          <path d="M-1.8 -0.8 L10 11 M5.5 6.5 L9 3 M8 9 L11 6" />
        </g>
      </Float>

      <Float {...l(5, 99, 500)} at={p([4.75, 5, ROOF[1]])} lift={74}>
        <path d="M0 -26 L20 -18 V0 C20 13 11 21 0 26 C-11 21 -20 13 -20 0 V-18 Z" fill={CYAN} />
        <text x={0} y={2} textAnchor="middle" fill="#03094e" fontSize={15} fontWeight={700}>
          12
        </text>
        <text x={0} y={13} textAnchor="middle" fill="#03094e" fontSize={6.5} fontWeight={600} letterSpacing={0.6}>
          MONTHS
        </text>
      </Float>

      <defs>
        <radialGradient id="wf-warm">
          <stop offset="0" stopColor={LIT} stopOpacity={0.3} />
          <stop offset="1" stopColor={LIT} stopOpacity={0} />
        </radialGradient>
      </defs>
    </svg>
  );
}

/** Brick courses on the two visible faces of a masonry storey. */
function Courses({ x0, x1, y0, y1, z0, z1 }: { x0: number; x1: number; y0: number; y1: number; z0: number; z1: number }) {
  const zs = Array.from({ length: Math.floor((z1 - z0) / 0.32) }, (_, i) => z0 + 0.32 * (i + 1));
  return (
    <g stroke="#6f5646" strokeOpacity={0.45} strokeWidth={0.6}>
      {zs.map((z) => (
        <g key={z}>
          <path d={line([x0, y1 + 0.01, z], [x1, y1 + 0.01, z])} />
          <path d={line([x1 + 0.01, y0, z], [x1 + 0.01, y1, z])} />
        </g>
      ))}
    </g>
  );
}

function Tree({ at: [x, y], scale = 1 }: { at: readonly [number, number]; scale?: number }) {
  const [bx, by] = p([x, y, 0]);
  return (
    <g transform={`translate(${bx} ${by}) scale(${scale})`}>
      <ellipse cx={0} cy={0} rx={16} ry={7} fill="#03094e" opacity={0.15} />
      <line x1={0} y1={0} x2={0} y2={-24} stroke="#8a6a4f" strokeWidth={3} />
      <circle cx={0} cy={-38} r={19} fill="#2f8f72" />
      <circle cx={-6} cy={-44} r={11} fill="#45ad8b" />
    </g>
  );
}

/** A mark hovering over a point of the model, with its shadow on the ground. */
function Float({ at: [x, y], lift, children, className, style }: { at: [number, number]; lift: number; children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <g className={className} style={style}>
      <ellipse cx={x} cy={y} rx={9} ry={3.5} fill="#03094e" opacity={0.12} />
      <g className="wf-bob">
        <g transform={`translate(${x} ${y - lift})`}>{children}</g>
      </g>
    </g>
  );
}
