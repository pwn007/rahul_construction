'use client';

import type { CSSProperties } from 'react';
import Link from 'next/link';
import { WHAT_WE_DO } from './content';
import { ServiceIcon } from './icons';
import { Eyebrow, Reveal } from './reveal';

/**
 * The design's services: the heading, then four cards on the content width — each a
 * centred column on a cyan-lit card, its emblem floating in a glow below.
 * "EXPLORE SERVICE" goes to the service's own page (the design's went to the
 * contact band).
 */
export function WhatWeDo() {
  return (
    <section data-section="services" id="services" className="ht-frame mt-[calc(5*var(--ht-vw))] scroll-mt-[calc(6.5*var(--ht-vw))] max-lg:mt-12 max-lg:scroll-mt-16">
      <div className="mx-[3%] max-lg:mx-5">
        <Reveal>
          <Eyebrow>{WHAT_WE_DO.eyebrow}</Eyebrow>
          <h2 className="mt-[calc(0.9*var(--ht-vw))] text-[calc(3.1*var(--ht-vw))] font-bold leading-tight text-navy-800 max-lg:mt-3 max-lg:text-[1.625rem]">
            {WHAT_WE_DO.title[0]}
            <span className="text-cyan-500">{WHAT_WE_DO.title[1]}</span>
          </h2>
          <p className="mt-[calc(1.4*var(--ht-vw))] max-w-[78%] text-[calc(1.4*var(--ht-vw))] leading-relaxed text-navy-800/75 max-lg:mt-4 max-lg:max-w-none max-lg:text-[0.9375rem] max-lg:leading-[1.65]">{WHAT_WE_DO.lede}</p>
        </Reveal>
        <div className="mt-[calc(3.2*var(--ht-vw))] grid gap-3 max-lg:mt-8 md:grid-cols-2">
          {WHAT_WE_DO.cards.map((card, i) => (
            <Reveal key={card.title} delay={(i % 2) * 120}>
              <div className="ht-service-card group relative isolate flex h-full min-h-[calc(44*var(--ht-vw))] flex-col items-center overflow-hidden rounded-[calc(1.6*var(--ht-vw))] bg-[#f8fafc] max-lg:rounded-2xl px-[4%] pt-[calc(3.4*var(--ht-vw))] text-center max-md:min-h-0 max-md:pt-8">
                <h3 className="text-[calc(2.4*var(--ht-vw))] font-semibold tracking-tight text-navy-800 max-lg:text-xl">{card.title}</h3>
                <p className="mt-[calc(0.6*var(--ht-vw))] max-w-[80%] text-[calc(1.4*var(--ht-vw))] leading-snug text-navy-800/75 max-lg:text-[0.875rem]">{card.tagline}</p>
                <ul className="mt-[calc(1.2*var(--ht-vw))] text-[max(11px,calc(1.05*var(--ht-vw)))] uppercase leading-[1.8] tracking-wide text-navy-800/60 max-lg:text-[11px]">
                  {card.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <Link
                  href={card.href}
                  aria-label={`Explore ${card.title}`}
                  className="ht-service-cta mt-[calc(1.8*var(--ht-vw))] inline-flex h-[calc(3*var(--ht-vw))] items-center rounded-full bg-cyan-500 px-[calc(2.2*var(--ht-vw))] font-[Arial,sans-serif] text-[max(11px,calc(1*var(--ht-vw)))] font-bold text-navy-800 transition duration-300 max-lg:h-10 max-lg:px-6 max-lg:text-xs max-md:mt-5"
                >
                  {WHAT_WE_DO.cta}
                </Link>
                <div className="grid min-h-0 w-full flex-1 place-items-center py-[calc(3.5*var(--ht-vw))] max-md:py-8">
                  <div className="ht-emblem">
                    <div aria-hidden="true" className="ht-icon-glow" />
                    <div className="ht-float" style={{ '--fd': `${i * 0.7}s` } as CSSProperties}>
                      <ServiceIcon index={i} />
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
