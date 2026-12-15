'use client';

import Link from 'next/link';
import { HERO } from './content';
import { Reveal } from './reveal';

/* Desktop is the Figma design. Phones (max-lg) follow the 06 Isometric concept the
   client picked for the hero on 2 Dec 2026 (layout only — the fonts stay the site's):
   stacked full-width buttons on the light iso-grid ground. Since 6 Dec 2026 (user)
   the buttons look as they do on desktop — navy then cyan, square, capitals, no
   arrow; only their size and stacking are the phone's. Same for words: the phone
   shows exactly the desktop's text, no phone-only lines (user, 6 Dec 2026). */
const button =
  'grid h-[calc(4.2*var(--ht-vw))] w-[calc(17.5*var(--ht-vw))] place-items-center font-[Arial,sans-serif] text-[max(12px,calc(1.15*var(--ht-vw)))] uppercase transition duration-300 hover:-translate-y-1.5 active:translate-y-0 ' +
  'max-lg:h-[52px] max-lg:w-full max-lg:px-5 max-lg:text-sm max-lg:hover:translate-y-0';

/**
 * The design's first band: the Hindi line, the claim, two buttons, and the bedroom render on the right.
 *
 * From lg it fills the first screen under the header, content centred (client,
 * 15 Dec 2026): before, it was a fixed 578px, so on any taller screen the next
 * band's lone "CLIENT STORIES" label sat on the fold and read as a bug. A peek
 * of real content invites a scroll (NN/g, "illusion of completeness"); a stray
 * label does not.
 */
export function Hero() {
  const [hi1, hi2, hi3, hi4] = HERO.taglineHi;

  return (
    <div className="ht-frame">
      <section
        data-section="hero"
        className="ht-hero relative mx-[3%] grid items-start gap-[calc(2.4*var(--ht-vw))] max-lg:mx-0 max-lg:gap-10 max-lg:px-5 max-lg:pb-10 max-lg:pt-12 lg:min-h-[calc(100svh-6.5*var(--ht-vw))] lg:grid-cols-[1fr_44.3%] lg:items-center lg:py-[calc(3*var(--ht-vw))]"
      >
        <div>
          <Reveal>
            <p
              lang="hi"
              className="font-['Noto_Sans_Devanagari'] text-[calc(1.9*var(--ht-vw))] font-medium leading-none text-navy-800 max-lg:text-[1.25rem] max-lg:leading-[1.4]"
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
            <p className="mt-[calc(1.8*var(--ht-vw))] max-w-[88%] text-[calc(1.45*var(--ht-vw))] leading-snug text-navy-800/75 max-lg:mt-7 max-lg:max-w-none max-lg:text-[1rem] max-lg:leading-[1.6]">
              {HERO.sub}
            </p>
          </Reveal>
          <Reveal delay={360} className="mt-[calc(2*var(--ht-vw))] flex flex-wrap gap-[calc(1.2*var(--ht-vw))] max-lg:mt-[34px] max-lg:gap-4 max-md:flex-col md:max-lg:flex-nowrap md:max-lg:[&>*]:flex-1">
            <a
              href={HERO.primary.href}
              className={`${button} bg-navy-800 text-white hover:shadow-[0_14px_26px_-10px_rgba(3,9,78,.7)] max-lg:hover:shadow-none`}
            >
              {HERO.primary.label}
            </a>
            <Link
              href={HERO.secondary.href}
              className={`${button} bg-cyan-500 text-navy-800 hover:shadow-[0_14px_26px_-10px_rgba(0,187,238,.9)] max-lg:hover:shadow-none`}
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
        {/* Desktop only: the hero now fills the screen, so nothing below peeks
            in — a quiet cue that the page goes on (NN/g "false floor"). */}
        <a
          href="#client-stories"
          aria-label="Scroll to client stories"
          className="ht-scroll-cue absolute bottom-[calc(1.6*var(--ht-vw))] left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-[Poppins] text-[11px] tracking-[0.3em] text-navy-800/50 transition-colors hover:text-navy-800 lg:flex"
        >
          SCROLL
          <span aria-hidden className="relative block h-10 w-px overflow-hidden bg-navy-800/15">
            <span className="ht-scroll-cue__run absolute inset-x-0 top-0 h-1/2 bg-cyan-500" />
          </span>
        </a>
      </section>
    </div>
  );
}
