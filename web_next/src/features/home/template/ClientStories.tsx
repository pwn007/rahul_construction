'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import { resolveVideo } from '@/components/common/VideoLightbox';
import { useClientVideos } from '@/hooks/useClientVideos';
import { cn } from '@/lib/cn';
import type { ClientVideo } from '@/types/domain';
import { CLIENT_STORIES } from './content';
import { Eyebrow, Reveal } from './reveal';

/* Where a card sits for its distance from the centre one: the 06 Isometric
   concept's tilted carousel (client, 3 Dec 2026). The centre card is larger
   and flat; one step out is turned 28° and scaled .92; two steps 36° and .82,
   fainter. Further cards wait behind, invisible. The perspective sits in each
   card's own transform, not on the row: WebKit's headless paint drew a parent's
   `perspective` flat, so this is the form verified in both engines. Phones show
   only the centre and one either side, peeking in at the edges.

   Every length is in `--cs`, the concept's px. From lg it shrinks so the outer
   cards, which reach 654 of them from the centre, end on the page's content
   edge (47% of the frame), like every other band; below lg it is 1px. */
const SLOT: Record<number, string> = {
  0: 'left-[calc(50%-190*var(--cs))] top-0 h-[calc(540*var(--cs))] w-[calc(380*var(--cs))] z-[5] [transform:perspective(calc(1000*var(--cs)))_rotateY(0deg)_scale(1)] max-md:left-[calc(50%-135px)] max-md:h-[400px] max-md:w-[270px]',
  [-1]: 'left-[calc(50%-470*var(--cs))] top-[calc(40*var(--cs))] h-[calc(460*var(--cs))] w-[calc(330*var(--cs))] z-[4] opacity-[.92] [transform:perspective(calc(1000*var(--cs)))_rotateY(28deg)_scale(.92)] max-md:left-[-150px] max-md:h-[340px] max-md:w-[240px]',
  1: 'left-[calc(50%+140*var(--cs))] top-[calc(40*var(--cs))] h-[calc(460*var(--cs))] w-[calc(330*var(--cs))] z-[4] opacity-[.92] [transform:perspective(calc(1000*var(--cs)))_rotateY(-28deg)_scale(.92)] max-md:left-[calc(100%-100px)] max-md:h-[340px] max-md:w-[240px]',
  [-2]: 'left-[calc(50%-700*var(--cs))] top-[calc(40*var(--cs))] h-[calc(460*var(--cs))] w-[calc(330*var(--cs))] z-[3] opacity-60 [transform:perspective(calc(1000*var(--cs)))_rotateY(36deg)_scale(.82)] max-md:pointer-events-none max-md:opacity-0',
  2: 'left-[calc(50%+370*var(--cs))] top-[calc(40*var(--cs))] h-[calc(460*var(--cs))] w-[calc(330*var(--cs))] z-[3] opacity-60 [transform:perspective(calc(1000*var(--cs)))_rotateY(-36deg)_scale(.82)] max-md:pointer-events-none max-md:opacity-0',
};
const HIDDEN =
  'left-[calc(50%-165*var(--cs))] top-[calc(40*var(--cs))] h-[calc(460*var(--cs))] w-[calc(330*var(--cs))] z-[1] opacity-0 pointer-events-none [transform:perspective(calc(1000*var(--cs)))_rotateY(0deg)_scale(.7)]';

/**
 * Client stories (3 Dec 2026, client): the 06 Isometric concept's tilted
 * carousel, without the cyan block the concept puts behind the centre card,
 * and in the site's own fonts. The films are the real ones from Admin →
 * Client videos (rows with no playable URL dropped, sorted by order).
 *
 * It turns in a ring. A tap on a side card brings it to the centre, a sideways
 * swipe or the arrow keys turn it, and the diamonds under it jump. A tap on the
 * centre card plays its film right there, in the card, with the browser's own
 * controls — no popup since 15 Dec 2026 (client). Turning the ring stops it and
 * brings the poster back.
 */
export function ClientStories() {
  const raw = useClientVideos();

  const videos = useMemo(
    () => raw.filter((v) => v.videoUrl && resolveVideo(v.videoUrl)).sort((a, b) => a.order - b.order),
    [raw],
  );
  const n = videos.length;

  /* The design opens on the second film, with one either side. */
  const [active, setActive] = useState(1);
  const [playing, setPlaying] = useState<number | null>(null);
  const cur = n ? ((active % n) + n) % n : 0;
  /* A film plays only while its card is the centre one. */
  useEffect(() => setPlaying(null), [cur]);
  const go = useCallback((d: number) => setActive((a) => a + d), []);

  /* A swipe is a horizontal drag of 40px or more; anything shorter is a tap. */
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const down = (e: PointerEvent) => {
    /* Dragging a playing film's seek bar is not a swipe. */
    if ((e.target as Element).closest('[data-film]')) {
      drag.current = null;
      return;
    }
    drag.current = { x: e.clientX, y: e.clientY, moved: false };
  };
  const up = (e: PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - d.y)) {
      d.moved = true;
      go(dx < 0 ? 1 : -1);
    }
  };
  const tap = (i: number, offset: number) => {
    if (drag.current?.moved) return;
    if (offset === 0) setPlaying(i);
    else go(offset);
  };
  const keys = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(1);
    else if (e.key === 'ArrowLeft') go(-1);
    else return;
    e.preventDefault();
  };

  if (!n) return null;

  return (
    <section data-section="client-stories" id="client-stories" aria-label="Client stories" className="relative overflow-hidden pb-[calc(4*var(--ht-vw))] pt-[calc(5*var(--ht-vw))] max-lg:pb-8 max-lg:pt-12">
      {/* Only the label (3 Dec 2026, client): the concept's heading "Stories from
          finished homes." and its lede were taken out. Since 6 Dec 2026 it is the
          page's own label (cyan rule + capitals), not the concept's skewed cube:
          one label style on the whole home page (user). */}
      <div className="ht-frame">
        <div className="mx-[3%] max-lg:mx-5">
          <Reveal>
            <Eyebrow>{CLIENT_STORIES.eyebrow}</Eyebrow>
          </Reveal>
        </div>
      </div>

      <div
        role="group"
        aria-roledescription="carousel"
        aria-label="Client story films"
        tabIndex={0}
        onKeyDown={keys}
        onPointerDown={down}
        onPointerUp={up}
        className="relative mt-10 h-[calc(560*var(--cs))] touch-pan-y select-none [--cs:1px] focus-visible:outline-none max-lg:mt-8 max-md:h-[470px] lg:[--cs:calc(47*var(--ht-vw)/654)]"
      >
        {videos.map((v, i) => {
          let off = i - cur;
          if (off > n / 2) off -= n;
          else if (off < -n / 2) off += n;
          const centre = off === 0;
          const on = centre && playing === i;
          return (
            <div
              key={v.id}
              aria-hidden={Math.abs(off) > 2 || undefined}
              className={cn(
                'absolute overflow-hidden rounded-[22px] bg-navy-800 transition-all duration-500 ease-[cubic-bezier(.22,.61,.36,1)]',
                centre ? 'shadow-[0_40px_80px_-30px_rgba(3,9,78,.7)]' : 'shadow-[0_30px_60px_-28px_rgba(3,9,78,.6)]',
                SLOT[off] ?? HIDDEN,
              )}
            >
              {on ? (
                <Film video={v} />
              ) : (
                <button
                  type="button"
                  tabIndex={Math.abs(off) <= 1 ? 0 : -1}
                  aria-label={centre ? `Play video from ${v.name}, ${v.locality}` : `Show story from ${v.name}`}
                  onClick={() => tap(i, off)}
                  className="absolute inset-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-cyan-500"
                  style={{ WebkitTapHighlightColor: 'transparent' } as CSSProperties}
                >
                  <img src={v.poster} alt="" loading="lazy" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
                  <span aria-hidden className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(3,9,78,.9))]" />
                  {v.duration && (
                    <span className="absolute left-[18px] top-[18px] z-[2] flex items-center gap-1.5 rounded-[10px] bg-white/90 px-2.5 py-[5px] text-xs font-medium text-navy-800">
                      <svg aria-hidden viewBox="0 0 10 12" className="h-2.5 w-2.5 fill-current">
                        <path d="M0 0l10 6-10 6z" />
                      </svg>
                      {v.duration}
                    </span>
                  )}
                  {centre && (
                    <span
                      aria-hidden
                      className="absolute inset-0 z-[3] m-auto grid size-[84px] rotate-45 place-items-center rounded-[24px] bg-white max-md:size-[72px] max-md:rounded-[20px]"
                    >
                      <svg viewBox="0 0 20 24" className="ml-1 h-6 w-5 -rotate-45 fill-navy-800">
                        <path d="M0 0l20 12L0 24z" />
                      </svg>
                    </span>
                  )}
                  <span className="absolute inset-x-[22px] bottom-5 z-[2] block text-white">
                    <strong className="block text-[19px] font-semibold leading-tight max-md:text-[17px]">{v.name}</strong>
                    <span className="mt-1 block text-[13px] text-cyan-500">{v.locality}</span>
                  </span>
                </button>
              )}
            </div>
          );
        })}
      </div>

      {n > 1 && (
        <div className="mt-[18px] flex justify-center gap-2.5">
          {videos.map((v, i) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Story ${i + 1} of ${n}: ${v.name}`}
              aria-current={i === cur || undefined}
              className="grid size-6 place-items-center"
            >
              <i className={cn('block size-3.5 rotate-45 rounded-[3px] transition-colors duration-300', i === cur ? 'bg-cyan-500' : 'bg-[#DCE3EF]')} />
            </button>
          ))}
        </div>
      )}

    </section>
  );
}

/**
 * A film playing in its card: a file in a <video> with the browser's controls,
 * or a YouTube/Vimeo player in an iframe. It starts with sound (the tap that
 * started it is the user's gesture); where a browser still refuses that, it
 * starts muted and the controls turn the sound on. Wide films sit whole on the
 * card's navy, centred. No close button of our own: Safari puts its own
 * controls in both top corners, and turning the ring stops the film anyway.
 */
function Film({ video }: { video: ClientVideo }) {
  const embed = resolveVideo(video.videoUrl);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.play().catch(() => {
      el.muted = true;
      void el.play().catch(() => {});
    });
  }, []);

  return (
    <div data-film className="absolute inset-0 bg-navy-900">
      {embed?.kind === 'embed' ? (
        <iframe
          src={embed.src}
          title={`Video from ${video.name}`}
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <video
          ref={ref}
          src={embed?.src}
          poster={video.poster}
          controls
          playsInline
          preload="auto"
          aria-label={`Video from ${video.name}, ${video.locality}`}
          className="absolute inset-0 h-full w-full object-contain"
        />
      )}
    </div>
  );
}
