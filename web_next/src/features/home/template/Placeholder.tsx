'use client';

import { SELECTED_WORK_PLACEHOLDER } from './content';
import { Reveal } from './reveal';

/**
 * The design's last holding band — "SELECTED WORK" on white, centred (it was
 * off-centre in the design; centred 3 Dec 2026 to match the page). A dummy,
 * kept word for word until the client designs it. Its navy twin, "WORK FLOW /
 * HOW WE WORK / UNDER DISCUSSION", became Workflow.tsx on 6 Dec 2026.
 */
export function SelectedWorkPlaceholder() {
  return (
    <section data-section="selected-work" className="ht-frame pb-[calc(15*var(--ht-vw))] pt-[calc(9*var(--ht-vw))]">
      <Reveal>
        <h2 className="mx-[3%] text-center font-[Inter] text-[calc(4.2*var(--ht-vw))] font-light text-navy-800 max-lg:mx-5 max-lg:text-3xl">{SELECTED_WORK_PLACEHOLDER}</h2>
      </Reveal>
    </section>
  );
}
