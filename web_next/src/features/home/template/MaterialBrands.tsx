'use client';

import { cn } from '@/lib/cn';
import { BRANDS } from './content';
import { Reveal } from './reveal';

/* One lap of the belt: the four logos twice, so a lap is always wider than the
   content box (2,232px against 1,150 at the 1224 design; 1,296 against 350 on a
   390 phone) and the seam never shows. */
const LAP = [...BRANDS.logos, ...BRANDS.logos];

/**
 * The material brands (3 Dec 2026, client): each logo on its own white card with
 * a hairline border, the cards running right to left in an endless belt inside
 * the page's content box, faded at both ends. Two identical laps move by half
 * the belt's width (the shared `marquee` keyframes), so it loops seamlessly; the
 * gap is each card's right margin, not `gap`, so half is exact. Hover pauses it;
 * reduced motion stops it. Only the first four logos are read out.
 */
export function MaterialBrands() {
  return (
    <section data-section="brands" className="mt-[calc(3*var(--ht-vw))] border-t border-black/5 pb-[calc(3.4*var(--ht-vw))] pt-[calc(3.4*var(--ht-vw))]">
      <div className="ht-frame">
        <Reveal>
          <p className="text-center text-[calc(1.2*var(--ht-vw))] max-lg:text-xs">{BRANDS.title}</p>
        </Reveal>
        <Reveal delay={150} className="mx-[3%] mt-[calc(1.8*var(--ht-vw))] max-lg:mx-5 max-lg:mt-5">
          <div className="group overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
            <ul aria-label="Material brands" className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
              {[0, 1].map((copy) =>
                LAP.map((logo, i) => {
                  const repeat = copy > 0 || i >= BRANDS.logos.length;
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
                        className={cn(logo.height, 'w-auto max-w-[80%] object-contain')}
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
