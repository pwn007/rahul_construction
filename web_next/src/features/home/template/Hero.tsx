'use client';

import Link from 'next/link';
import { HERO } from './content';
import { Reveal } from './reveal';

/* Desktop is the Figma design. Phones (max-lg) follow the 06 Isometric concept the
   client picked for the hero on 2 Dec 2026 (layout only — the fonts stay the site's):
   stacked full-width buttons on the light iso-grid ground. The buttons follow the
   client's photo of 2 Dec: cyan filled with an arrow, then an outline, text centred. */
const button =
  'grid h-[calc(4.2*var(--ht-vw))] w-[calc(17.5*var(--ht-vw))] place-items-center font-[Arial,sans-serif] text-[calc(1.15*var(--ht-vw))] uppercase transition duration-300 hover:-translate-y-1.5 active:translate-y-0 ' +
  'max-lg:flex max-lg:h-[52px] max-lg:w-full max-lg:items-center max-lg:justify-center max-lg:gap-3 max-lg:rounded-md max-lg:px-5 max-lg:text-sm max-lg:normal-case max-lg:hover:translate-y-0';

const Arrow = () => (
  <svg aria-hidden viewBox="0 0 16 16" className="h-4 w-4 shrink-0 lg:hidden" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 8h12M9.5 3.5L14 8l-4.5 4.5" />
  </svg>
);

/** The design's first band: the Hindi line, the claim, two buttons, and the bedroom render on the right. */
export function Hero() {
  const [hi1, hi2, hi3, hi4] = HERO.taglineHi;

  return (
    <div className="ht-frame">
      <section
        data-section="hero"
        className="ht-hero mx-[3%] mt-[calc(1.4*var(--ht-vw))] grid items-start gap-[calc(2.4*var(--ht-vw))] max-lg:mx-0 max-lg:mt-0 max-lg:gap-10 max-lg:px-5 max-lg:pb-10 max-lg:pt-12 lg:grid-cols-[1fr_44.3%]"
      >
        <div className="pt-[calc(2.6*var(--ht-vw))] max-lg:pt-0">
          <Reveal className="lg:hidden">
            <p className="flex items-center gap-2.5 text-[0.8125rem] font-medium tracking-[0.04em] text-navy-800">
              <i aria-hidden className="inline-block h-[18px] w-[18px] shrink-0 -skew-y-[30deg] bg-cyan-500" />
              {HERO.tagline}
            </p>
          </Reveal>
          <Reveal>
            <p
              lang="hi"
              className="font-['Noto_Sans_Devanagari'] text-[calc(1.9*var(--ht-vw))] font-medium leading-none text-navy-800 max-lg:mt-5 max-lg:text-[1.25rem] max-lg:leading-[1.4]"
            >
              {hi1}
              <span className="text-cyan-500">{hi2}</span>
              {hi3}
              <span className="text-cyan-500">{hi4}</span>
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-[calc(0.8*var(--ht-vw))] font-['Playfair_Display'] text-[calc(4.2*var(--ht-vw))] font-bold leading-[1.28] tracking-[-0.03em] text-navy-800 max-lg:mt-4 max-lg:text-[2.25rem]">
              {HERO.title[0]}
              <br />
              {HERO.title[1]}
              <br />
              {/* Plain text since 2 Dec 2026 (client): no glowing underline, no hover
                  colour; it was a link to #services. */}
              <span className="inline-block leading-[1.05] text-cyan-500 max-lg:inline max-lg:leading-[inherit]">{HERO.accent}</span>
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-[calc(1.8*var(--ht-vw))] max-w-[88%] text-justify text-[calc(1.45*var(--ht-vw))] leading-snug max-lg:mt-7 max-lg:max-w-none max-lg:text-left max-lg:text-[1rem] max-lg:leading-[1.6] max-lg:text-[#5C6585]">
              <span className="max-lg:hidden">{HERO.sub}</span>
              <span className="lg:hidden">{HERO.subPhone}</span>
            </p>
          </Reveal>
          <Reveal delay={360} className="mt-[calc(2*var(--ht-vw))] flex flex-wrap gap-[calc(1.2*var(--ht-vw))] max-lg:mt-[34px] max-lg:flex-col max-lg:gap-4">
            <a
              href={HERO.primary.href}
              className={`${button} bg-navy-800 text-white hover:shadow-[0_14px_26px_-10px_rgba(3,9,78,.7)] max-lg:bg-cyan-500 max-lg:text-navy-800 max-lg:hover:shadow-none`}
            >
              {HERO.primary.label}
              <Arrow />
            </a>
            <Link
              href={HERO.secondary.href}
              className={`${button} bg-cyan-500 text-navy-800 hover:shadow-[0_14px_26px_-10px_rgba(0,187,238,.9)] max-lg:bg-transparent max-lg:shadow-[inset_0_0_0_1.5px_#03094E] max-lg:hover:shadow-[inset_0_0_0_1.5px_#03094E]`}
            >
              {HERO.secondary.label}
            </Link>
          </Reveal>
        </div>
        <Reveal delay={200}>
          <img
            src={HERO.image.src}
            width={HERO.image.width}
            height={HERO.image.height}
            alt={HERO.image.alt}
            fetchPriority="high"
            className="block h-auto w-full max-lg:rounded-2xl"
            style={{ aspectRatio: '1890 / 1786' }}
          />
        </Reveal>
      </section>
    </div>
  );
}
