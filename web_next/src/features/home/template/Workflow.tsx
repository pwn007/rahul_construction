'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { cn } from '@/lib/cn';
import { WORKFLOW } from './content';
import { Eyebrow, Reveal } from './reveal';
import { WorkflowScene } from './WorkflowScene';

/**
 * How we work (client, 6 Dec 2026), where the design held a navy "WORK FLOW"
 * band. Light since 6 Dec (user): mist ground and iso grid, like the phone hero.
 *
 * The six steps beside a model of a house that builds as they go: plot, plan,
 * frame, walls on camera, keys, twelve months of care (WorkflowScene). Asked
 * for as "a visual representation"; the reference shown (a stage list beside a
 * render that swaps per stage) is the idea, not the look.
 *
 * It plays itself while on screen — a cyan line fills under the open step,
 * then the next one opens — and stops for good once the visitor picks a step.
 * Hover or keyboard focus holds it; reduced motion never starts it. Phones get
 * the model, a six-dot stepper and the open step's card, which swipes.
 */
const DWELL = 6500;

export function Workflow() {
  const steps = WORKFLOW.steps;
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const [held, setHeld] = useState(false);
  const [reduced, setReduced] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(Boolean(e?.isIntersecting)), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playing = auto && !reduced;
  const bar = (className: string) =>
    playing && (
      <span
        key={`bar-${active}`}
        aria-hidden
        className={cn('wf-bar', className)}
        style={{ animationDuration: `${DWELL}ms`, animationPlayState: inView && !held ? 'running' : 'paused' } as CSSProperties}
        onAnimationEnd={() => setActive((a) => (a + 1) % steps.length)}
      />
    );

  const pick = (i: number) => {
    setAuto(false);
    setActive(Math.max(0, Math.min(steps.length - 1, i)));
  };

  const step = steps[active]!;
  const num = (i: number) => String(i + 1).padStart(2, '0');

  return (
    <section
      ref={ref}
      id="how-we-work"
      data-section="how-we-work"
      aria-labelledby="wf-h"
      className="mt-[calc(2*var(--ht-vw))] wf-ground overflow-hidden py-[calc(7*var(--ht-vw))] text-navy-800 max-lg:py-14"
    >
      <div className="ht-frame">
        <div className="mx-[3%] max-lg:mx-5">
          <Reveal>
            <div>
              <Eyebrow>{WORKFLOW.eyebrow}</Eyebrow>
              <h2 id="wf-h" className="mt-[calc(0.4*var(--ht-vw))] text-[calc(3.1*var(--ht-vw))] font-bold leading-tight max-lg:mt-2 max-lg:text-2xl">
                {WORKFLOW.title[0]}
                <span className="text-cyan-500">{WORKFLOW.title[1]}</span>
              </h2>
            </div>
          </Reveal>

          <div
            className="mt-[calc(3.6*var(--ht-vw))] grid items-start gap-[calc(4*var(--ht-vw))] max-lg:mt-8 max-lg:gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
            onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
            onPointerLeave={() => setHeld(false)}
            onFocus={() => setHeld(true)}
            onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setHeld(false)}
            onTouchStart={(e) => {
              const t = e.touches[0];
              touch.current = t ? { x: t.clientX, y: t.clientY } : null;
            }}
            onTouchEnd={(e) => {
              const t = e.changedTouches[0];
              const from = touch.current;
              touch.current = null;
              if (!t || !from) return;
              const dx = t.clientX - from.x;
              if (Math.abs(dx) > 40 && Math.abs(dx) > 1.5 * Math.abs(t.clientY - from.y)) pick(active + (dx < 0 ? 1 : -1));
            }}
          >
            {/* Desktop: the steps, one open at a time. */}
            <ol className="max-lg:hidden">
              {steps.map((s, i) => {
                const on = i === active;
                return (
                  <li key={s.step} className="relative border-b border-navy-800/10 first:border-t">
                    <button
                      type="button"
                      aria-expanded={on}
                      aria-controls={`wf-p-${i}`}
                      onClick={() => pick(i)}
                      className="group flex w-full items-center gap-[calc(1.4*var(--ht-vw))] py-[calc(1.15*var(--ht-vw))] text-left"
                    >
                      <span className={cn('wf-num grid size-[calc(3.2*var(--ht-vw))] shrink-0 place-items-center rounded-[calc(0.7*var(--ht-vw))] border font-[Poppins] text-[calc(1.1*var(--ht-vw))] transition-colors duration-300', i < active ? 'border-cyan-500/40 bg-cyan-50 text-cyan-700' : on ? 'border-cyan-500 bg-cyan-500 text-navy-800' : 'border-navy-800/20 bg-white text-navy-800/55 group-hover:border-navy-800/40')}>
                        {num(i)}
                      </span>
                      <span className={cn('text-[calc(1.75*var(--ht-vw))] font-semibold leading-tight transition-colors duration-300', on ? 'text-navy-800' : 'text-navy-800/50 group-hover:text-navy-800/80')}>{s.title}</span>
                    </button>
                    <div id={`wf-p-${i}`} aria-hidden={!on} className="wf-panel grid" style={{ gridTemplateRows: on ? '1fr' : '0fr' }}>
                      <div className="overflow-hidden">
                        <div className="pb-[calc(1.6*var(--ht-vw))] pl-[calc(4.6*var(--ht-vw))]">
                          <Flow items={s.flow} className="text-[calc(0.95*var(--ht-vw))]" />
                          <p className="mt-[calc(0.7*var(--ht-vw))] text-[calc(1.2*var(--ht-vw))] leading-relaxed text-navy-800/70">{s.description}</p>
                          <Points items={s.points} className="mt-[calc(0.9*var(--ht-vw))] gap-[calc(0.55*var(--ht-vw))] text-[calc(1.12*var(--ht-vw))]" />
                        </div>
                      </div>
                    </div>
                    {on && bar('absolute -bottom-px left-0 h-[2px] w-full')}
                  </li>
                );
              })}
            </ol>

            {/* The model. */}
            <div className="wf-stage relative aspect-[43/40] overflow-hidden rounded-[calc(1.6*var(--ht-vw))] border border-navy-800/10 max-lg:rounded-2xl">
              <WorkflowScene active={active} label={`Step ${num(active)}, ${step.title}: ${step.scene}`} />
              <p aria-hidden className="absolute bottom-[calc(1.4*var(--ht-vw))] left-[calc(1.4*var(--ht-vw))] flex items-center gap-2 rounded-full border border-navy-800/10 bg-white/85 px-[calc(1.1*var(--ht-vw))] py-[calc(0.5*var(--ht-vw))] text-[calc(1*var(--ht-vw))] max-lg:bottom-3 max-lg:left-3 max-lg:px-3 max-lg:py-1.5 max-lg:text-[11px]">
                <span className="font-[Poppins] text-cyan-700">
                  {num(active)}
                  <span className="text-navy-800/40"> / {num(steps.length - 1)}</span>
                </span>
                <span key={active} className="wf-swap text-navy-800/85">
                  {step.scene}
                </span>
              </p>
            </div>

            {/* Phones: a stepper, then the open step. */}
            <div className="lg:hidden">
              <div className="relative flex items-center justify-between">
                <span aria-hidden className="absolute inset-x-4 top-1/2 h-px bg-navy-800/15" />
                <span aria-hidden className="absolute left-4 top-1/2 h-px bg-cyan-500 transition-[width] duration-500" style={{ width: `calc((100% - 2rem) * ${active / (steps.length - 1)})` }} />
                {steps.map((s, i) => (
                  <button
                    key={s.step}
                    type="button"
                    aria-label={`Step ${i + 1}: ${s.title}`}
                    aria-current={i === active ? 'step' : undefined}
                    onClick={() => pick(i)}
                    className={cn('relative grid size-9 place-items-center rounded-full border font-[Poppins] text-xs transition-colors duration-300', i < active ? 'border-cyan-500/50 bg-cyan-50 text-cyan-700' : i === active ? 'border-cyan-500 bg-cyan-500 text-navy-800' : 'border-navy-800/20 bg-white text-navy-800/60')}
                  >
                    {num(i)}
                  </button>
                ))}
              </div>
              <div className="relative mt-5 overflow-hidden rounded-2xl border border-navy-800/10 bg-white p-5">
                <div key={active} className="wf-swap">
                  <Flow items={step.flow} className="text-[10px]" />
                  <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-800/70">{step.description}</p>
                  <Points items={step.points} className="mt-3 gap-2 text-sm" />
                </div>
                {bar('absolute bottom-0 left-0 h-[2px] w-full')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Flow({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <p className={cn('flex flex-wrap items-center gap-x-2 gap-y-1 font-[Poppins] uppercase tracking-[0.14em] text-cyan-700', className)}>
      {items.map((item, n) => (
        <span key={item} className="flex items-center gap-2">
          {n > 0 && <span aria-hidden className="inline-block h-px w-4 bg-cyan-500/60" />}
          {item}
        </span>
      ))}
    </p>
  );
}

function Points({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn('grid text-navy-800/90', className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-[0.75em]">
          <svg aria-hidden viewBox="0 0 16 16" className="mt-[0.2em] size-[1.05em] shrink-0 text-cyan-600" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <circle cx="8" cy="8" r="7" strokeOpacity={0.45} strokeWidth={1.2} />
            <path d="M5 8.2 7 10.2 11 6" />
          </svg>
          {item}
        </li>
      ))}
    </ul>
  );
}
