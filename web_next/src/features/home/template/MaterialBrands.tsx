'use client';

import type { CSSProperties } from 'react';
import { BRANDS } from './content';
import { Eyebrow, Reveal } from './reveal';

/* One lap of the belt is every logo once (21 since 6 Dec 2026), always wider
   than the content box, so the seam never shows. The belt keeps the pace it had
   with the design's four: 5 s per card. */
const LAP = BRANDS.logos;
const SECONDS_PER_CARD = 5;

/**
 * The material brands (3 Dec 2026, client): each logo on its own white card with
 * a hairline border, the cards running right to left in an endless belt inside
 * the page's content box, faded at both ends. Two identical laps move by half
 * the belt's width (the shared `marquee` keyframes), so it loops seamlessly; the
 * gap is each card's right margin, not `gap`, so half is exact. Hover pauses it;
 * reduced motion stops it. Only the first lap is read out.
 */
export function MaterialBrands() {
  return (
    <section data-section="brands" className="border-t border-black/5 pb-[calc(5*var(--ht-vw))] pt-[calc(4*var(--ht-vw))] max-lg:pb-12 max-lg:pt-8">
      <div className="ht-frame">
        <Reveal>
          <div className="flex justify-center max-lg:mx-5">
            {/* The longest label: tighter tracking on phones keeps it on one line. */}
            <Eyebrow className="max-md:tracking-[0.06em] max-[380px]:text-[11px]">{BRANDS.title}</Eyebrow>
          </div>
        </Reveal>
        <Reveal delay={150} className="mx-[3%] mt-[calc(1.8*var(--ht-vw))] max-lg:mx-5 max-lg:mt-5">
          <div className="group overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
            <ul
              aria-label="Material brands"
              className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none"
              style={{ animationDuration: `${LAP.length * SECONDS_PER_CARD}s` }}
            >
              {[0, 1].map((copy) =>
                LAP.map((logo, i) => {
                  const repeat = copy > 0;
                  return (
                    <li
                      key={`${copy}-${i}`}
                      aria-hidden={repeat || undefined}
                      className="mr-[calc(1.8*var(--ht-vw))] grid h-[calc(9.4*var(--ht-vw))] w-[calc(21*var(--ht-vw))] shrink-0 place-items-center rounded-lg border border-[#E3E8F0] bg-white transition-colors duration-300 hover:border-cyan-500/60 max-md:mr-3 max-md:h-[76px] max-md:w-[150px]"
                    >
                      <img
                        src={logo.src}
                        alt={repeat ? '' : logo.name}
                        width={logo.w}
                        height={logo.h}
                        loading="lazy"
                        draggable={false}
                        style={{ '--lh': logo.size } as CSSProperties}
                        className="h-[calc(var(--lh)*var(--ht-vw))] w-auto max-w-[80%] object-contain max-md:h-[calc(var(--lh)*7.14px)]"
                      />
                    </li>
                  );
                }),
              )}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
