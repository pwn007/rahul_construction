'use client';

import { SELECTED_WORK_PLACEHOLDER, WORKFLOW_PLACEHOLDER } from './content';
import { Reveal } from './reveal';

/**
 * The design's two holding bands — "WORK FLOW / HOW WE WORK / UNDER
 * DISCUSSION" on navy and "SELECTED WORK" on white, both centred (the second
 * was off-centre in the design; centred 3 Dec 2026 to match the page).
 * Dummies, kept word for word until the client designs them.
 */
export function WorkflowPlaceholder() {
  return (
    <section
      data-section="how-we-work"
      className="mt-[calc(2*var(--ht-vw))] grid h-[calc(56*var(--ht-vw))] place-items-center bg-navy-800 text-center text-white max-lg:h-[calc(60*var(--ht-vw))] max-lg:min-h-64"
    >
      <Reveal>
        <h2 className="font-[Inter] text-[calc(4.8*var(--ht-vw))] font-light leading-[1.1] max-lg:text-[1.875rem]">
          {WORKFLOW_PLACEHOLDER.map((line, n) => (
            <span key={line}>
              {n > 0 && <br />}
              {line}
            </span>
          ))}
        </h2>
      </Reveal>
    </section>
  );
}

export function SelectedWorkPlaceholder() {
  return (
    <section data-section="selected-work" className="ht-frame pb-[calc(15*var(--ht-vw))] pt-[calc(9*var(--ht-vw))]">
      <Reveal>
        <h2 className="mx-[3%] text-center font-[Inter] text-[calc(4.2*var(--ht-vw))] font-light text-navy-800 max-lg:mx-5 max-lg:text-3xl">{SELECTED_WORK_PLACEHOLDER}</h2>
      </Reveal>
    </section>
  );
}
