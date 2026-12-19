'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { getLenis } from '@/hooks/useLenis';
import { cn } from '@/lib/cn';
import { WORKFLOW } from './content';
import { Eyebrow } from './reveal';
import { WorkflowScene } from './WorkflowScene';

/**
 * How we work (6 Dec 2026), laid out like the journey section on
 * reidiusinfra.in at the user's request, in our words, colours and fonts.
 *
 * The band is tall and its panel stays pinned while the page scrolls past it
 * (plain `position: sticky` — the page's own scroll, nothing captured). Its
 * height is in dvh, so on an iPhone it follows Safari's bars (svh left a band). Every
 * step has three points and each point gets an equal slice of that scroll: its
 * bar fills as you go, the next point takes over, and after the third the next
 * step opens. A step's title jumps the page to it.
 *
 * Desktop: the steps on the left, the picture on the right on an iso grid.
 * Phones: heading, picture, then the steps as cards that slide sideways.
 *
 * The picture is the step's render from `WORKFLOW.steps[].images` (one per
 * point, or one for the step) once they are supplied; until then it is the
 * drawn model of the house (WorkflowScene), which builds step by step.
 */

/** Scroll per point, in px. 18 points ≈ the reference's length. */
const SLICE = 260;

export function Workflow() {
  const steps = WORKFLOW.steps;
  const total = steps.length * 3;
  const [at, setAt] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const atRef = useRef(0);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const el = ref.current;
      const pin = panel.current;
      if (!el || !pin) return;
      const top = parseFloat(getComputedStyle(pin).top) || 0;
      const span = el.offsetHeight - pin.offsetHeight;
      const p = span > 0 ? Math.min(Math.max((top - el.getBoundingClientRect().top) / span, 0), 0.99999) : 0;
      const x = p * total;
      const k = Math.floor(x);
      el.style.setProperty('--wf-frac', String(x - k));
      if (k !== atRef.current) {
        atRef.current = k;
        setAt(k);
      }
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
      cancelAnimationFrame(raf);
    };
  }, [total]);

  const stage = Math.floor(at / 3);
  const point = at % 3;
  const step = steps[stage]!;
  const num = (i: number) => String(i + 1).padStart(2, '0');

  /* A step's title takes the page to the start of that step's scroll. */
  const jump = (i: number) => {
    const el = ref.current;
    const pin = panel.current;
    if (!el || !pin) return;
    const top = parseFloat(getComputedStyle(pin).top) || 0;
    const span = el.offsetHeight - pin.offsetHeight;
    const y = el.getBoundingClientRect().top + window.scrollY - top + (span * i * 3) / total + 2;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y, { duration: 1 });
    else window.scrollTo({ top: y, behavior: 'smooth' });
  };

  /* A point's bar: full once passed, filling with the scroll while it is the one. */
  const bar = (i: number, j: number) => {
    const done = i < stage || (i === stage && j < point);
    const live = i === stage && j === point;
    return (
      <span aria-hidden className="absolute inset-y-0 left-0 w-[3px] bg-navy-800/10">
        <span
          className="absolute inset-0 origin-top bg-navy-800"
          style={{ transform: done ? 'none' : live ? 'scaleY(var(--wf-frac, 0))' : 'scaleY(0)' }}
        />
      </span>
    );
  };

  const picture = (
    /* Every layer is pinned to the box (absolute, inset 0): iOS Safari sized a
       grid-placed image by its own height and let it spill over the cards. */
    <div className="absolute inset-0">
      {steps.map((s, i) => {
        const src = s.images?.[i === stage ? point : 0] ?? s.images?.[0];
        return src ? (
          <img
            key={s.step}
            src={src}
            alt={i === stage ? `${s.title}: ${s.scene}` : ''}
            aria-hidden={i !== stage}
            loading="lazy"
            /* `multiply`: the renders' white ground drops out and the pane's grid
               shows round the house, as on a cut-out. */
            className={cn('absolute inset-0 h-full w-full object-contain mix-blend-multiply transition-opacity duration-700', i === stage ? 'opacity-100' : 'opacity-0')}
          />
        ) : null;
      })}
      {!step.images?.length && (
        <div className="absolute inset-0">
          <WorkflowScene active={stage} label={`Step ${num(stage)}, ${step.title}: ${step.scene}`} />
        </div>
      )}
    </div>
  );

  return (
    <section
      ref={ref}
      id="how-we-work"
      data-section="how-we-work"
      aria-labelledby="wf-h"
      className="wf-ground relative mt-[calc(5*var(--ht-vw))] overflow-x-clip text-navy-800 max-lg:mt-12"
      style={{ height: `calc(100dvh + ${total * SLICE}px)` } as CSSProperties}
    >
      <div
        ref={panel}
        className="sticky top-16 flex h-[calc(100dvh-4rem)] flex-col overflow-hidden lg:top-[calc(6.5*var(--ht-vw))] lg:grid lg:h-[calc(100dvh-6.5*var(--ht-vw))] lg:grid-cols-2"
      >
        {/* ── Desktop: the steps, starting on the page's content edge
            (a grid column's % padding is of the column, half the band). */}
        <div className="hidden flex-col justify-center py-[calc(3*var(--ht-vw))] pr-[calc(4*var(--ht-vw))] lg:flex lg:pl-[calc((200%-100*var(--ht-vw))/2+3*var(--ht-vw))]">
          <Eyebrow>{WORKFLOW.eyebrow}</Eyebrow>
          <h2 id="wf-h" className="mt-[calc(0.9*var(--ht-vw))] text-[calc(3.1*var(--ht-vw))] font-bold leading-tight">
            {WORKFLOW.title[0]}
            <br />
            <span className="text-cyan-500">{WORKFLOW.title[1]}</span>
          </h2>
          <ol className="mt-[calc(2.4*var(--ht-vw))] border-t border-navy-800/10">
            {steps.map((s, i) => {
              const on = i === stage;
              return (
                <li key={s.step} className="border-b border-navy-800/10">
                  <button
                    type="button"
                    onClick={() => jump(i)}
                    aria-current={on ? 'step' : undefined}
                    className="group flex w-full items-baseline gap-[calc(1*var(--ht-vw))] py-[calc(0.9*var(--ht-vw))] text-left"
                  >
                    <span className={cn('font-[Poppins] text-[max(11px,calc(0.95*var(--ht-vw)))] transition-colors duration-300', on ? 'text-cyan-600' : 'text-navy-800/35')}>{num(i)}</span>
                    <span className={cn('text-[calc(1.55*var(--ht-vw))] font-semibold leading-tight transition-colors duration-300', on ? 'text-navy-800' : 'text-navy-800/45 group-hover:text-navy-800/75')}>
                      {s.title}
                    </span>
                  </button>
                  <div className="wf-panel grid" style={{ gridTemplateRows: on ? '1fr' : '0fr' }} aria-hidden={!on}>
                    <div className="overflow-hidden">
                      <div className="pb-[calc(1.2*var(--ht-vw))] pl-[calc(2.5*var(--ht-vw))]">
                        <p className="-mt-[calc(0.4*var(--ht-vw))] text-[calc(1.1*var(--ht-vw))] text-navy-800/55">{s.flow.join(' → ')}</p>
                        <ul className="mt-[calc(1*var(--ht-vw))] border-t border-navy-800/10 pt-[calc(1*var(--ht-vw))]">
                          {s.points.map((pt, j) => (
                            <li
                              key={pt}
                              className={cn(
                                'relative py-[calc(0.55*var(--ht-vw))] pl-[calc(1.6*var(--ht-vw))] text-[calc(1.12*var(--ht-vw))] transition-colors duration-300',
                                on && j === point ? 'text-navy-800' : 'text-navy-800/60',
                              )}
                            >
                              {bar(i, j)}
                              {pt}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* ── Phones: the heading first. */}
        <div className="px-5 pt-8 lg:hidden">
          <Eyebrow>{WORKFLOW.eyebrow}</Eyebrow>
          {/* A real heading on phones too (the desktop h2 is display:none here). */}
          <h2 className="mt-3 text-[1.625rem] font-bold leading-tight">
            {WORKFLOW.title[0]}
            <span className="text-cyan-500">{WORKFLOW.title[1]}</span>
          </h2>
        </div>

        {/* ── The picture, on its iso grid. */}
        <div className="wf-pane relative min-h-0 flex-1 max-lg:mt-4 max-lg:border-y max-lg:border-navy-800/10 lg:border-l lg:border-navy-800/10">
          <div className="absolute inset-x-2 inset-y-3 lg:inset-[8%]">{picture}</div>
        </div>

        {/* ── Phones: the steps as cards, sliding sideways with the scroll. */}
        <div className="shrink-0 overflow-hidden pb-5 pt-4 lg:hidden">
          <ol className="flex gap-3 px-5 transition-transform duration-500 ease-out" style={{ transform: `translateX(calc(${-stage} * (84vw - 2.5rem + 0.75rem)))` }}>
            {steps.map((s, i) => {
              const on = i === stage;
              return (
                <li key={s.step} aria-current={on ? 'step' : undefined} className={cn('w-[calc(84vw-2.5rem)] shrink-0 transition-opacity duration-500', on ? 'opacity-100' : i < stage ? 'opacity-0' : 'opacity-40')}>
                  <button type="button" onClick={() => jump(i)} className="block w-full text-left">
                    <span className="font-[Poppins] text-xs text-cyan-600">{num(i)}</span>
                    <span className="mt-0.5 block text-lg font-semibold leading-tight">{s.title}</span>
                    <span className="mt-1 block text-[0.8125rem] text-navy-800/55">{s.flow.join(' → ')}</span>
                  </button>
                  <span aria-hidden className="relative mt-3 block h-[3px] bg-navy-800/10">
                    <span
                      className="absolute inset-0 origin-left bg-navy-800"
                      style={{ transform: i < stage ? 'none' : on ? `scaleX(calc((${point} + var(--wf-frac, 0)) / 3))` : 'scaleX(0)' }}
                    />
                  </span>
                  <ul className="mt-2.5 space-y-1.5 text-[0.875rem] leading-snug">
                    {s.points.map((pt, j) => (
                      <li key={pt} className={cn('transition-colors duration-300', on && j === point ? 'text-navy-800' : 'text-navy-800/50')}>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
