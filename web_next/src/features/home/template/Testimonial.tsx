'use client';

import Link from 'next/link';
import { TESTIMONIAL as T } from './content';
import { QuoteGlyph } from './icons';
import { Eyebrow, Reveal } from './reveal';

/** The design's testimonial: the heading on the left, one client's words on the right. */
export function Testimonial() {
  return (
    <div className="ht-frame">
      <section data-section="testimonial" className="mx-[3%] grid gap-[calc(2*var(--ht-vw))] pb-[calc(8*var(--ht-vw))] max-lg:mx-5 max-lg:gap-8 lg:grid-cols-2">
        <Reveal>
          <Eyebrow light>{T.eyebrow}</Eyebrow>
          <h2 className="mt-[calc(3*var(--ht-vw))] text-[calc(3.1*var(--ht-vw))] font-bold leading-[1.05] text-navy-800 max-lg:text-[1.875rem]">
            {T.title[0]}
            <br />
            {T.title[1]}
            <br />
            <span className="text-cyan-500">{T.title[2]}</span>
          </h2>
          <p className="mt-[calc(3*var(--ht-vw))] max-w-[45%] text-[calc(1.4*var(--ht-vw))] leading-[1.1] max-lg:max-w-none max-lg:text-[0.875rem]">{T.lede}</p>
        </Reveal>
        <Reveal delay={150} className="relative lg:pl-[calc(2.6*var(--ht-vw))]">
          <div className="absolute left-0 top-[calc(3*var(--ht-vw))] hidden h-[calc(7.5*var(--ht-vw))] w-px bg-gradient-to-b from-cyan-500 to-transparent lg:block" />
          <QuoteGlyph className="min-w-8 fill-current text-cyan-500" />
          <p className="mt-[calc(0.5*var(--ht-vw))] text-[calc(1.45*var(--ht-vw))] font-bold leading-[1.3] max-lg:text-[1rem]">{T.quote}</p>
          <p className="mt-[calc(2.2*var(--ht-vw))] text-center text-[calc(1.4*var(--ht-vw))] font-bold text-navy-800 max-lg:text-sm">{T.name}</p>
          <p className="text-center text-[calc(1.4*var(--ht-vw))] max-lg:text-sm">{T.place}</p>
          <p className="mt-[calc(4*var(--ht-vw))] text-center text-[calc(1.4*var(--ht-vw))] max-lg:text-sm">
            See the project ·{' '}
            <Link href={T.project.href} className="underline-offset-4 transition hover:text-cyan-500 hover:underline">
              {T.project.label}
            </Link>
          </p>
        </Reveal>
      </section>
    </div>
  );
}
