'use client';

import Link from 'next/link';
import { SITE } from '@/constants/site';
import { FOOTER as F } from './content';
import { FooterLogoBox, SOCIAL_PATHS } from './icons';

const SOCIALS = [
  { key: 'instagram', label: 'Instagram' },
  { key: 'facebook', label: 'Facebook' },
  { key: 'linkedin', label: 'LinkedIn' },
] as const;

const link =
  'inline-block text-[max(12px,calc(1.02*var(--ht-vw)))] font-light leading-[1.5] tracking-[0.1em] transition duration-200 hover:translate-x-1 hover:text-cyan-500 max-lg:text-[0.8125rem]';
const heading = 'text-[max(12px,calc(1.05*var(--ht-vw)))] font-light tracking-[0.25em] text-white/60 max-lg:text-xs';

/**
 * The home page's footer, from the client's Figma Make design (Nov 2026).
 * Tidied 15 Dec 2026 (client review): every column left-aligned (RESOURCES
 * was centred), the address on the links' scale, and the design's 122px of
 * empty navy under the last line cut to a normal bottom margin. Opened up
 * 19 Dec 2026 (client, after two reference footers): ~100px above, links on a
 * ~37px rhythm, muted wide-tracked headings, room either side of the rule.
 * Every other page keeps `Footer`; SiteChrome picks by pathname.
 *
 * Its columns are the design's, written here, so the admin's Footer module
 * (which drives `Footer`) does not reach this one, and there is no newsletter
 * on the home page. The links go to the real pages (the design's only went
 * back to the top).
 */
export function HomeFooter() {
  return (
    <footer data-section="footer" className="ht relative mx-auto w-full max-w-[1920px] overflow-hidden bg-navy-800 pb-[calc(4.5*var(--ht-vw))] pt-[calc(8*var(--ht-vw))] text-white max-lg:pb-10 max-lg:pt-16">
      <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle,#1d4ed8_1.5px,transparent_1.6px)] [background-size:14px_14px] [mask-image:radial-gradient(ellipse_at_50%_100%,#000,transparent_70%)]" />
      <div className="ht-frame relative">
        <div className="relative mx-[3%] grid grid-cols-2 gap-x-[calc(3*var(--ht-vw))] gap-y-12 border-b border-white/15 pb-[calc(6*var(--ht-vw))] max-lg:mx-5 max-lg:gap-x-6 max-lg:pb-12 lg:grid-cols-[1.25fr_1.55fr_1fr_1fr_0.9fr]">
          {/* Full width under 768px: in the design's half column the email ran
              over the SERVICES links beside it. */}
          <div className="max-md:col-span-2">
            <Link href="/" aria-label={`${SITE.name} — home`}>
              <FooterLogoBox className="size-[calc(5.6*var(--ht-vw))] max-lg:size-14" />
            </Link>
            <address className="mt-[calc(2.8*var(--ht-vw))] text-[max(12px,calc(1.1*var(--ht-vw)))] font-light not-italic leading-[2.4] tracking-[0.04em] text-white/85 max-lg:mt-6 max-lg:text-[0.875rem]">
              {F.address}
              <br />
              <a href={`tel:${SITE.phoneRaw}`} className="inline-block py-1 transition hover:text-cyan-500 lg:py-0">
                {F.phone}
              </a>
              <br />
              <a href={`mailto:${SITE.email}`} className="inline-block py-1 transition hover:text-cyan-500 lg:py-0">
                {F.email}
              </a>
            </address>
          </div>
          {F.columns.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <h4 className={heading}>{col.heading}</h4>
              <ul className="mt-[calc(2.4*var(--ht-vw))] space-y-[calc(1.5*var(--ht-vw))] max-lg:mt-5 max-lg:space-y-3.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={link}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <h4 className={heading}>{F.follow}</h4>
            <div className="mt-[calc(2.4*var(--ht-vw))] flex gap-[calc(1.3*var(--ht-vw))] max-lg:mt-5 max-lg:gap-5">
              {SOCIALS.map((s) => {
                const p = SOCIAL_PATHS[s.key];
                return (
                  <a
                    key={s.key}
                    href={SITE.socials[s.key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="transition duration-300 hover:-translate-y-1 hover:text-cyan-500"
                  >
                    <svg viewBox="0 0 24 24" className="size-[calc(1.9*var(--ht-vw))] fill-current max-lg:size-6" aria-hidden>
                      <path d={p.d} fillRule={p.evenOdd ? 'evenodd' : undefined} />
                    </svg>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
        <div className="relative mx-[3%] mt-[calc(3*var(--ht-vw))] flex justify-between text-[max(11px,calc(0.95*var(--ht-vw)))] font-light tracking-[0.15em] text-white/70 max-lg:mx-5 max-lg:mt-8 max-md:tracking-[0.06em] max-lg:text-[11px] max-md:flex-col max-md:gap-1.5">
          <span>{F.legal}</span>
          <span>{F.sign}</span>
        </div>
      </div>
    </footer>
  );
}
