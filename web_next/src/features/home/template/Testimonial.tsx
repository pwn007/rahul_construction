'use client';

import { useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { useTestimonials } from '@/hooks/useTestimonials';
import { cn } from '@/lib/cn';
import { TESTIMONIAL as T } from './content';
import { Eyebrow, Reveal } from './reveal';

/**
 * What our clients say (6 Dec 2026, the user's design): one card, the label and
 * heading centred, then one review at a time — a cyan rule down its left, the
 * stars, the name and locality — with round arrows at the card's sides and dots
 * under it. Reviews dissolve into each other in place; every review sits in the
 * same grid cell, so the card is as tall as the longest and nothing below moves.
 *
 * The reviews are the published ones from Admin → Testimonials, in their order
 * (the design's single static quote is gone). Turned only by hand: arrows, dots,
 * the arrow keys, or a sideways swipe on a phone. No autoplay and nothing that
 * holds the page's scroll — both were rejected for this band before.
 */
export function Testimonial() {
  const all = useTestimonials();
  const reviews = useMemo(() => all.filter((t) => t.quote).sort((a, b) => a.order - b.order), [all]);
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
    <div className="ht-frame">
      <section data-section="testimonial" aria-labelledby="tm-h" className="mx-[3%] pb-[calc(5*var(--ht-vw))] pt-[calc(5*var(--ht-vw))] max-lg:mx-5 max-lg:pb-12 max-lg:pt-12">
        <Reveal>
          <div className="ht-tm-card relative rounded-[calc(1.6*var(--ht-vw))] border border-navy-800/10 px-[calc(8*var(--ht-vw))] pb-[calc(3.6*var(--ht-vw))] pt-[calc(4.4*var(--ht-vw))] max-lg:rounded-2xl max-lg:px-4 max-lg:pb-7 max-lg:pt-9">
            <div className="flex justify-center">
              <Eyebrow>{T.eyebrow}</Eyebrow>
            </div>
            <h2 id="tm-h" className="mt-[calc(0.9*var(--ht-vw))] text-center text-[calc(3.1*var(--ht-vw))] font-bold leading-tight text-navy-800 max-lg:mt-3 max-lg:text-[1.625rem]">
              {T.title[0]} {T.title[1]}
              <br />
              <span className="text-cyan-500">{T.title[2]}</span>
            </h2>

            <div
              role="group"
              aria-roledescription="carousel"
              aria-label="Client reviews"
              tabIndex={0}
              onKeyDown={keys}
              onPointerDown={down}
              onPointerUp={up}
              onPointerCancel={() => void (drag.current = null)}
              className="relative mx-auto mt-[calc(3.6*var(--ht-vw))] max-w-[calc(62*var(--ht-vw))] touch-pan-y select-none rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-4 max-lg:mt-8"
            >
              <div className="grid">
                {reviews.map((t, i) => {
                  const on = i === cur;
                  return (
                    <figure
                      key={t.id}
                      aria-hidden={!on}
                      className={cn(
                        'col-start-1 row-start-1 self-start border-l-[3px] border-cyan-500 pl-[calc(2.2*var(--ht-vw))] transition-[opacity,visibility] duration-700 ease-out motion-reduce:transition-none max-lg:pl-3.5',
                        on ? 'visible opacity-100' : 'invisible opacity-0',
                      )}
                    >
                      <blockquote lang={t.language === 'hi' ? 'hi' : 'en'} className="text-[calc(1.6*var(--ht-vw))] font-medium leading-relaxed text-navy-800 max-lg:text-[1rem] max-lg:leading-[1.65]">
                        “{t.quote}”
                      </blockquote>
                      <div className="mt-[calc(1.6*var(--ht-vw))] flex gap-[calc(0.35*var(--ht-vw))] text-cyan-500 max-lg:mt-4 max-lg:gap-1" role="img" aria-label={`${t.rating} out of 5`}>
                        {Array.from({ length: 5 }, (_, s) => (
                          <svg key={s} viewBox="0 0 20 20" className={cn('size-[calc(1.45*var(--ht-vw))] max-lg:size-4', s >= t.rating && 'opacity-25')} fill="currentColor" aria-hidden>
                            <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6L10 15.1 4.7 18l1.1-6L1.4 7.8l6-.8z" />
                          </svg>
                        ))}
                      </div>
                      <figcaption className="mt-[calc(1.4*var(--ht-vw))] text-[calc(1.2*var(--ht-vw))] text-navy-800/75 max-lg:mt-3 max-lg:text-[0.875rem]">
                        <span className="font-semibold text-navy-800">{t.name}</span>
                        {t.locality && <> · {t.locality}</>}
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </div>

            {/* Round arrows: at the card's sides from lg, beside the dots on phones
                (user, 6 Dec 2026), where a swipe works too. They stop at either
                end rather than wrap, as the band's arrows always have. */}
            {n > 1 && (
              <>
                <Arrow dir={-1} disabled={cur === 0} onClick={() => go(cur - 1)} />
                <Arrow dir={1} disabled={cur === n - 1} onClick={() => go(cur + 1)} />
                <div className="mt-[calc(3*var(--ht-vw))] flex items-center justify-center gap-[calc(0.2*var(--ht-vw))] max-lg:mt-7 max-lg:gap-0.5">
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
              </>
            )}
          </div>
        </Reveal>
      </section>
    </div>
  );
}

/** At the card's sides from lg; below lg (`inline`) either side of the dots,
    so the quote keeps the phone's full width. */
function Arrow({ dir, disabled, onClick, inline }: { dir: 1 | -1; disabled: boolean; onClick: () => void; inline?: boolean }) {
  return (
    <button
      type="button"
      aria-label={dir < 0 ? 'Previous review' : 'Next review'}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'grid place-items-center rounded-full border border-navy-800/20 bg-white text-navy-800 transition-colors duration-300 hover:border-navy-800 hover:bg-navy-800 hover:text-white disabled:pointer-events-none disabled:opacity-35',
        inline
          ? 'size-10 lg:hidden ' + (dir < 0 ? 'mr-3' : 'ml-3')
          : 'absolute top-1/2 size-[calc(3.6*var(--ht-vw))] -translate-y-1/2 max-lg:hidden ' + (dir < 0 ? 'left-[calc(2.2*var(--ht-vw))]' : 'right-[calc(2.2*var(--ht-vw))]'),
      )}
    >
      <svg viewBox="0 0 16 16" className={inline ? 'size-4' : 'size-[calc(1.2*var(--ht-vw))]'} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d={dir < 0 ? 'M10 3 5 8l5 5' : 'M6 3l5 5-5 5'} />
      </svg>
    </button>
  );
}
