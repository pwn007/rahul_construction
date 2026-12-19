'use client';

import { useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { useTestimonials } from '@/hooks/useTestimonials';
import { useProjects } from '@/features/projects/useProjects';
import { cn } from '@/lib/cn';
import { TESTIMONIAL as T } from './content';
import { Eyebrow, Reveal } from './reveal';

/**
 * What our clients say (19 Dec 2026, the user's reference): a mist band, the
 * label and heading centred, then one review at a time on a white card — a
 * cyan quote badge riding its top edge, the words centred, and under them an
 * initials avatar with the name and "locality · project". Round arrows sit
 * outside the card from lg; on phones they flank the dots under it, and a
 * sideways swipe turns it too. The site's own fonts and colours throughout
 * (the heading's second half is cyan, as on every band).
 *
 * The reviews are the published ones from Admin → Testimonials, in their order;
 * the project name comes from the review's project. Reviews dissolve into each
 * other in one grid cell, so the card is as tall as the longest and nothing
 * below moves. No autoplay and nothing that holds the page's scroll.
 */
export function Testimonial() {
  const all = useTestimonials();
  const projects = useProjects();
  const reviews = useMemo(() => all.filter((t) => t.quote).sort((a, b) => a.order - b.order), [all]);
  const projectTitle = useMemo(() => new Map(projects.map((p) => [p.id, p.title])), [projects]);
  const n = reviews.length;
  const [active, setActive] = useState(0);
  const cur = Math.min(active, Math.max(0, n - 1));
  const go = (i: number) => setActive(Math.max(0, Math.min(n - 1, i)));

  /* A sideways drag of 40px or more turns it; vertical drags stay the page's. */
  const drag = useRef<{ x: number; y: number } | null>(null);
  const down = (e: PointerEvent) => void (drag.current = { x: e.clientX, y: e.clientY });
  const up = (e: PointerEvent) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 40 && Math.abs(dx) > 1.5 * Math.abs(e.clientY - d.y)) go(cur + (dx < 0 ? 1 : -1));
  };
  const keys = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(cur + 1);
    else if (e.key === 'ArrowLeft') go(cur - 1);
    else return;
    e.preventDefault();
  };

  if (!n) return null;

  return (
    <section data-section="testimonial" aria-labelledby="tm-h" className="bg-[#f5f8fc] pb-[calc(5*var(--ht-vw))] pt-[calc(5*var(--ht-vw))] max-lg:py-12">
      <div className="ht-frame">
        <div className="mx-[3%] max-lg:mx-5">
          <Reveal>
            <div className="flex justify-center">
              <Eyebrow>{T.eyebrow}</Eyebrow>
            </div>
            <h2 id="tm-h" className="mt-[calc(0.9*var(--ht-vw))] text-center text-[calc(3.1*var(--ht-vw))] font-bold leading-tight text-navy-800 max-lg:mt-3 max-lg:text-[1.625rem]">
              {T.title[0]} {T.title[1]} <span className="text-cyan-500">{T.title[2]}</span>
            </h2>
          </Reveal>

          <Reveal delay={120}>
            {/* From lg the arrows sit in this wrapper's side padding, outside the card. */}
            <div className="relative mx-auto mt-[calc(4.4*var(--ht-vw))] max-w-[calc(100*var(--ht-vw))] max-lg:mt-12 lg:px-[calc(6.5*var(--ht-vw))]">
              <div
                role="group"
                aria-roledescription="carousel"
                aria-label="Client reviews"
                tabIndex={0}
                onKeyDown={keys}
                onPointerDown={down}
                onPointerUp={up}
                onPointerCancel={() => void (drag.current = null)}
                className="relative touch-pan-y select-none rounded-[calc(1.6*var(--ht-vw))] bg-white px-[calc(6*var(--ht-vw))] pb-[calc(3.4*var(--ht-vw))] pt-[calc(5*var(--ht-vw))] shadow-[0_24px_60px_-36px_rgba(3,9,78,.35)] outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-4 max-lg:rounded-2xl max-lg:px-5 max-lg:pb-8 max-lg:pt-12"
              >
                {/* The quote badge, riding the card's top edge. */}
                <span aria-hidden className="absolute left-1/2 top-0 grid size-[calc(5.6*var(--ht-vw))] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-cyan-500 max-lg:size-14">
                  <svg viewBox="0 0 32 24" className="w-[38%] fill-navy-800">
                    <path d="M0 24V14.4C0 6.4 4.3 1.6 12 0l1.4 3.6C9 5 7 7.6 6.8 11H12v13H0zm18 0V14.4C18 6.4 22.3 1.6 30 0l1.4 3.6C27 5 25 7.6 24.8 11H30v13H18z" />
                  </svg>
                </span>

                <div className="grid">
                  {reviews.map((t, i) => {
                    const on = i === cur;
                    const project = t.projectId ? projectTitle.get(t.projectId) : undefined;
                    return (
                      <figure
                        key={t.id}
                        aria-hidden={!on}
                        className={cn(
                          'col-start-1 row-start-1 self-start text-center transition-[opacity,visibility] duration-700 ease-out motion-reduce:transition-none',
                          on ? 'visible opacity-100' : 'invisible opacity-0',
                        )}
                      >
                        <blockquote lang={t.language === 'hi' ? 'hi' : 'en'} className="mx-auto max-w-[calc(66*var(--ht-vw))] text-[calc(1.55*var(--ht-vw))] leading-[1.75] text-navy-800/85 max-lg:text-[0.9375rem] max-lg:leading-[1.75]">
                          “{t.quote}”
                        </blockquote>
                        <figcaption className="mt-[calc(2.4*var(--ht-vw))] flex items-center justify-center gap-[calc(1.2*var(--ht-vw))] max-lg:mt-6 max-lg:gap-3.5">
                          <span aria-hidden className="grid size-[calc(5*var(--ht-vw))] shrink-0 place-items-center rounded-full bg-navy-800 text-[calc(1.3*var(--ht-vw))] font-medium tracking-wide text-white/75 max-lg:size-14 max-lg:text-sm">
                            {initials(t.name)}
                          </span>
                          <span className="text-left">
                            <span className="block text-[calc(1.35*var(--ht-vw))] font-semibold text-navy-800 max-lg:text-base">{t.name}</span>
                            <span className="mt-1 block text-[max(12px,calc(1.1*var(--ht-vw)))] text-navy-800/60 max-lg:text-[0.8125rem]">
                              {[t.locality, project].filter(Boolean).join(' · ')}
                            </span>
                          </span>
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
              </div>

              {n > 1 && (
                <>
                  <Arrow dir={-1} disabled={cur === 0} onClick={() => go(cur - 1)} />
                  <Arrow dir={1} disabled={cur === n - 1} onClick={() => go(cur + 1)} />
                </>
              )}
            </div>

            {n > 1 && (
              <div className="mt-[calc(2.4*var(--ht-vw))] flex items-center justify-center gap-[calc(0.2*var(--ht-vw))] max-lg:mt-6 max-lg:gap-0.5">
                <Arrow dir={-1} inline disabled={cur === 0} onClick={() => go(cur - 1)} />
                {reviews.map((t, i) => (
                  <button
                    key={t.id}
                    type="button"
                    aria-label={`Review ${i + 1} of ${n}: ${t.name}`}
                    aria-current={i === cur || undefined}
                    onClick={() => go(i)}
                    className="group grid h-6 min-w-6 place-items-center px-1"
                  >
                    {/* The dot is small; the 24px button round it is the target. */}
                    <span
                      aria-hidden
                      className={cn(
                        'block h-[calc(0.6*var(--ht-vw))] rounded-full transition-all duration-300 max-lg:h-2',
                        i === cur ? 'w-[calc(2.4*var(--ht-vw))] bg-cyan-500 max-lg:w-6' : 'w-[calc(0.6*var(--ht-vw))] bg-navy-800/20 group-hover:bg-navy-800/40 max-lg:w-2',
                      )}
                    />
                  </button>
                ))}
                <Arrow dir={1} inline disabled={cur === n - 1} onClick={() => go(cur + 1)} />
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** "Dr. A. A. Pathan" → "AA", "Uday Singh Chauhan" → "US": titles dropped, the first two words' first letters. */
function initials(name: string) {
  const words = name
    .replace(/[_\d]+/g, ' ')
    .split(/\s+/)
    .filter((w) => w && !/^(dr|mr|mrs|ms|er|prof)\.?$/i.test(w));
  return words
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join('');
}

/** Outside the card from lg; beside the dots on phones (`inline`). They stop at either end rather than wrap. */
function Arrow({ dir, disabled, onClick, inline }: { dir: 1 | -1; disabled: boolean; onClick: () => void; inline?: boolean }) {
  return (
    <button
      type="button"
      aria-label={dir < 0 ? 'Previous review' : 'Next review'}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'grid place-items-center rounded-full border border-navy-800/15 bg-white text-navy-800 shadow-[0_8px_20px_-12px_rgba(3,9,78,.35)] transition-colors duration-300 hover:border-navy-800 hover:bg-navy-800 hover:text-white disabled:pointer-events-none disabled:opacity-35',
        inline
          ? 'size-10 lg:hidden ' + (dir < 0 ? 'mr-3' : 'ml-3')
          : 'absolute top-1/2 size-[calc(4.2*var(--ht-vw))] -translate-y-1/2 max-lg:hidden ' + (dir < 0 ? 'left-0' : 'right-0'),
      )}
    >
      <svg viewBox="0 0 16 16" className={inline ? 'size-4' : 'size-[calc(1.3*var(--ht-vw))]'} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d={dir < 0 ? 'M10 3 5 8l5 5' : 'M6 3l5 5-5 5'} />
      </svg>
    </button>
  );
}
