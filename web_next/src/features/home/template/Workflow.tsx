'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { getLenis } from '@/hooks/useLenis';
import { cn } from '@/lib/cn';
import { WORKFLOW } from './content';
import { Eyebrow, Reveal } from './reveal';
import { WorkflowScene } from './WorkflowScene';

/**
 * How we work — panorama panels (19 Dec 2026; the user picked "B" from three
 * working demos after the scroll-pinned versions all read too close to
 * reidiusinfra.in).
 *
 * The whole journey at once: six slim panels side by side, each the same plot
 * at one stage, so left to right the ground turns into a home. The open panel
 * widens to show its render whole and its step (flow, title, points); hover,
 * click, Enter / Space or focus opens a panel. Phones get the same idea as an
 * accordion: a row per step with a thumbnail, one open at a time. (Its
 * closing "Book free consultation" button was taken out, user, 19 Dec 2026 —
 * the form is the very next band.)
 *
 * Nothing here is driven by the scroll. Pictures are `WORKFLOW.steps[].images`;
 * a step without one shows the drawn model (WorkflowScene).
 */
export function Workflow() {
  const steps = WORKFLOW.steps;
  const n = steps.length;
  const [open, setOpen] = useState(0);
  const rows = useRef<(HTMLLIElement | null)[]>([]);
  const num = (i: number) => String(i + 1).padStart(2, '0');
  const go = (i: number) => setOpen(Math.min(Math.max(i, 0), n - 1));

  /* Phones: open another step and bring its row to the top of the screen, once
     the row above has finished folding away. */
  const goRow = (i: number) => {
    const next = Math.min(Math.max(i, 0), n - 1);
    setOpen(next);
    window.setTimeout(() => {
      const el = rows.current[next];
      if (!el) return;
      const y = el.getBoundingClientRect().top + window.scrollY - 64 - 12;
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(y, { duration: 0.8 });
      else window.scrollTo({ top: y, behavior: 'smooth' });
    }, 520);
  };

  const picture = (i: number, className: string) => {
    const s = steps[i]!;
    return s.images?.[0] ? (
      <img src={s.images[0]} alt="" loading="lazy" draggable={false} className={cn('mix-blend-multiply', className)} />
    ) : (
      <div className={className}>
        <WorkflowScene active={i} label={`Step ${num(i)}, ${s.title}: ${s.scene}`} />
      </div>
    );
  };

  const points = (i: number) => (
    <ul className="mt-[calc(0.8*var(--ht-vw))] space-y-[calc(0.45*var(--ht-vw))] text-[max(12px,calc(1.05*var(--ht-vw)))] leading-snug text-navy-800/80 max-lg:mt-3 max-lg:space-y-1.5 max-lg:text-[0.875rem]">
      {steps[i]!.points.map((pt) => (
        <li key={pt} className="flex items-start gap-[calc(0.7*var(--ht-vw))] max-lg:gap-2.5">
          <span aria-hidden className="mt-[0.1em] grid size-[1.25em] shrink-0 place-items-center rounded-full bg-cyan-500/15 text-cyan-700">
            <svg viewBox="0 0 16 16" className="size-[0.78em]" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
              <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
            </svg>
          </span>
          {pt}
        </li>
      ))}
    </ul>
  );

  const keys = (i: number) => (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setOpen(i);
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      (e.currentTarget.parentElement?.children[Math.min(i + 1, n - 1)] as HTMLElement | undefined)?.focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      (e.currentTarget.parentElement?.children[Math.max(i - 1, 0)] as HTMLElement | undefined)?.focus();
    }
  };

  return (
    <section
      id="how-we-work"
      data-section="how-we-work"
      aria-labelledby="wf-h"
      className="wf-ground mt-[calc(5*var(--ht-vw))] py-[calc(5*var(--ht-vw))] text-navy-800 max-lg:mt-12 max-lg:py-12"
    >
      <div className="ht-frame">
        <div className="mx-[3%] max-lg:mx-5">
          <Reveal>
            <Eyebrow>{WORKFLOW.eyebrow}</Eyebrow>
            <h2 id="wf-h" className="mt-[calc(0.9*var(--ht-vw))] text-[calc(3.1*var(--ht-vw))] font-bold leading-tight max-lg:mt-3 max-lg:text-[1.625rem]">
              {WORKFLOW.title[0]}
              <span className="text-cyan-500">{WORKFLOW.title[1]}</span>
            </h2>
          </Reveal>

          <Reveal delay={120}>
            {/* ── Desktop: the panorama. */}
            <div role="list" className="mt-[calc(3*var(--ht-vw))] hidden h-[calc(40*var(--ht-vw))] gap-[calc(0.8*var(--ht-vw))] lg:flex">
              {steps.map((s, i) => {
                const on = i === open;
                return (
                  <div
                    key={s.step}
                    role="listitem"
                    tabIndex={0}
                    aria-expanded={on}
                    aria-label={`Step ${i + 1}: ${s.title}`}
                    onMouseEnter={() => setOpen(i)}
                    onFocus={() => setOpen(i)}
                    onClick={() => setOpen(i)}
                    onKeyDown={keys(i)}
                    className={cn(
                      'relative min-w-0 cursor-pointer overflow-hidden rounded-[calc(1.6*var(--ht-vw))] border border-navy-800/[0.06] outline-none transition-[flex-grow,background-color,box-shadow] duration-[600ms] ease-[cubic-bezier(.16,1,.3,1)] focus-visible:ring-2 focus-visible:ring-cyan-500',
                      on ? 'grow-[5.2] bg-white shadow-[0_30px_60px_-34px_rgba(3,9,78,.4)]' : 'grow bg-[linear-gradient(160deg,#eaf3fb,#ffffff)] hover:bg-white',
                    )}
                    style={{ flexBasis: 0 }}
                  >
                    {picture(i, 'pointer-events-none absolute left-1/2 top-[4%] h-[62%] w-auto max-w-none -translate-x-1/2')}

                    {/* Closed: the step's name standing up, its number below. */}
                    <span aria-hidden className={cn('absolute bottom-[calc(4.2*var(--ht-vw))] left-1/2 -translate-x-1/2 rotate-180 whitespace-nowrap text-[max(12px,calc(1.05*var(--ht-vw)))] font-semibold text-navy-800/70 transition-opacity duration-300 [writing-mode:vertical-rl]', on && 'opacity-0')}>
                      {s.title}
                    </span>
                    <span aria-hidden className={cn('absolute bottom-[calc(1.6*var(--ht-vw))] left-1/2 -translate-x-1/2 font-[Poppins] text-[max(13px,calc(1.2*var(--ht-vw)))] font-semibold text-cyan-700 transition-opacity duration-300', on && 'opacity-0')}>
                      {num(i)}
                    </span>

                    {/* Open: the step. */}
                    <div aria-hidden={!on} className={cn('absolute inset-x-[calc(2.2*var(--ht-vw))] bottom-[calc(2*var(--ht-vw))] transition-[opacity,transform] duration-500', on ? 'translate-y-0 opacity-100 delay-150' : 'pointer-events-none translate-y-2.5 opacity-0')}>
                      <p className="font-[Poppins] text-[max(11px,calc(0.9*var(--ht-vw)))] font-semibold uppercase tracking-[0.16em] text-cyan-700">
                        {num(i)} · {s.flow.join(' · ')}
                      </p>
                      <h3 className="mt-[calc(0.3*var(--ht-vw))] whitespace-nowrap text-[calc(1.9*var(--ht-vw))] font-bold leading-tight text-navy-800">{s.title}</h3>
                      {points(i)}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ── Desktop: the journey's controls — progress, where you are, back / next. */}
            <div className="mt-[calc(2*var(--ht-vw))] hidden items-center gap-[calc(2*var(--ht-vw))] lg:flex">
              <div className="flex items-center gap-[calc(0.3*var(--ht-vw))]">
                {steps.map((s, i) => (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Step ${i + 1}: ${s.title}`}
                    aria-current={i === open ? 'step' : undefined}
                    className="group grid h-6 min-w-6 place-items-center px-1"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        'block h-[calc(0.6*var(--ht-vw))] rounded-full transition-all duration-300',
                        i === open ? 'w-[calc(2.8*var(--ht-vw))] bg-cyan-500' : i < open ? 'w-[calc(0.6*var(--ht-vw))] bg-cyan-500/50' : 'w-[calc(0.6*var(--ht-vw))] bg-navy-800/20 group-hover:bg-navy-800/40',
                      )}
                    />
                  </button>
                ))}
              </div>
              <p aria-live="polite" className="flex-1 font-[Poppins] text-[max(12px,calc(1*var(--ht-vw)))] text-navy-800/60">
                <span className="font-semibold text-cyan-700">
                  {num(open)} / {num(n - 1)}
                </span>
                <span className="mx-2 text-navy-800/25">·</span>
                <span className="font-semibold text-navy-800">{steps[open]!.title}</span>
              </p>
              <div className="flex gap-[calc(0.8*var(--ht-vw))]">
                <StepArrow dir={-1} disabled={open === 0} onClick={() => go(open - 1)} />
                <StepArrow dir={1} disabled={open === n - 1} onClick={() => go(open + 1)} />
              </div>
            </div>

            {/* ── Phones: the same steps as an accordion, one open at a time. */}
            <ol className="mt-8 space-y-3 lg:hidden">
              {steps.map((s, i) => {
                const on = i === open;
                return (
                  <li key={s.step} ref={(el) => void (rows.current[i] = el)} className={cn('overflow-hidden rounded-2xl border border-navy-800/[0.06] transition-colors duration-300', on ? 'bg-white shadow-[0_24px_50px_-30px_rgba(3,9,78,.4)]' : 'bg-white/70')}>
                    <button type="button" aria-expanded={on} onClick={() => setOpen(i)} className="flex w-full items-center gap-3 px-4 py-3 text-left">
                      <span className="font-[Poppins] text-sm font-semibold text-cyan-700">{num(i)}</span>
                      <span className="flex-1 text-base font-semibold leading-tight text-navy-800">{s.title}</span>
                      <span aria-hidden className={cn('relative h-11 w-16 shrink-0 overflow-hidden rounded-lg bg-[#f5f8fc] transition-opacity duration-300', on && 'opacity-0')}>
                        {picture(i, 'absolute inset-0 h-full w-full object-contain')}
                      </span>
                    </button>
                    <div className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)]" style={{ gridTemplateRows: on ? '1fr' : '0fr' }} aria-hidden={!on}>
                      <div className="overflow-hidden">
                        <div className="px-4 pb-5">
                          <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-[linear-gradient(135deg,#eaf3fb,#ffffff)]">
                            {picture(i, 'absolute inset-[3%] h-[94%] w-[94%] object-contain')}
                          </div>
                          <p className="mt-3 font-[Poppins] text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-700">{s.flow.join(' · ')}</p>
                          {points(i)}
                          {/* Walk the journey from here. */}
                          <div className="mt-5 flex items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => goRow(i - 1)}
                              disabled={i === 0}
                              tabIndex={on ? 0 : -1}
                              className="inline-flex h-10 items-center gap-1.5 rounded-full px-3 font-[Poppins] text-[13px] font-medium text-navy-800/70 disabled:invisible"
                            >
                              <span aria-hidden>←</span> Previous
                            </button>
                            <span className="font-[Poppins] text-xs text-navy-800/45">
                              {num(i)} / {num(n - 1)}
                            </span>
                            <button
                              type="button"
                              onClick={() => goRow(i + 1)}
                              disabled={i === n - 1}
                              tabIndex={on ? 0 : -1}
                              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-navy-800 px-4 font-[Poppins] text-[13px] font-medium text-white disabled:invisible"
                            >
                              Next step <span aria-hidden>→</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>

          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Round back / next buttons, the same as the reviews' arrows. They stop at either end. */
function StepArrow({ dir, disabled, onClick }: { dir: 1 | -1; disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={dir < 0 ? 'Previous step' : 'Next step'}
      disabled={disabled}
      onClick={onClick}
      className="grid size-[calc(4*var(--ht-vw))] place-items-center rounded-full border border-navy-800/15 bg-white text-navy-800 shadow-[0_8px_20px_-12px_rgba(3,9,78,.35)] transition-colors duration-300 hover:border-navy-800 hover:bg-navy-800 hover:text-white disabled:pointer-events-none disabled:opacity-35"
    >
      <svg viewBox="0 0 16 16" className="size-[calc(1.3*var(--ht-vw))]" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d={dir < 0 ? 'M10 3 5 8l5 5' : 'M6 3l5 5-5 5'} />
      </svg>
    </button>
  );
}
