'use client';

import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { usePreloaderDone } from '@/components/common/Chrome';
import { cn } from '@/lib/cn';

/**
 * Calls `onIn` once the element is on screen: at once if it already is when
 * the page appears (`animated` false), otherwise when it scrolls in. Under the
 * preloader it waits for the curtain to lift, so what it covered still plays.
 */
export function useSeen<T extends HTMLElement>(onIn: (el: T, animated: boolean) => void, threshold = 0.12) {
  const ref = useRef<T>(null);
  const lifted = usePreloaderDone();
  const done = useRef(false);
  const onInRef = useRef(onIn);
  onInRef.current = onIn;

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || done.current) return;
    const fire = (animated: boolean) => {
      done.current = true;
      onInRef.current(el, animated);
    };
    const html = document.documentElement;
    const curtain = !html.classList.contains('preloader-skip') && !html.classList.contains('preloader-done');
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) {
      if (curtain) return; // runs again when it lifts
      /* At mount the page root has no `data-motion` yet (its effect runs after
         this one), so nothing was hidden and nothing plays. */
      fire(Boolean(el.closest('[data-motion]')));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        fire(true);
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [lifted, threshold]);

  return ref;
}

/**
 * The client's `Reveal`: a wrapper that fades up 26px when it comes into view,
 * `delay` ms after its neighbours (globals.css, "HOME TEMPLATE"). Theirs starts
 * hidden; this one only hides after hydration, so the exported HTML and a
 * visitor without JS see the page.
 */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useSeen<HTMLDivElement>((el) => el.classList.add('in'));
  return (
    <div ref={ref} style={{ '--d': `${delay}ms` } as CSSProperties} className={cn('ht-reveal', className)}>
      {children}
    </div>
  );
}

/**
 * The home page's section label, since 19 Dec 2026 (client picked "B — brand
 * slash" from five options): the logo's two skewed blocks, cyan then navy,
 * before the words in semibold deep cyan (#027797, 5.2:1 on white) capitals.
 * The type size is the old one (13px on desktop, 12px on phones), so the
 * headings keep their balance. `dark` is the same mark for a dark ground (the
 * project map): light cyan words and a white second block.
 */
export function Eyebrow({ children, dark, className }: { children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <p
      className={cn(
        'flex w-fit items-center gap-[0.75em] pb-[calc(0.5*var(--ht-vw))] font-[Poppins] max-lg:pb-1 text-[max(12px,calc(1.05*var(--ht-vw)))] font-semibold leading-none tracking-[0.2em] max-lg:text-xs',
        dark ? 'text-[#7fdcf6]' : 'text-cyan-700',
        className,
      )}
    >
      <span aria-hidden className="inline-flex shrink-0 items-center">
        <i className="block h-[1.25em] w-[0.62em] -skew-y-[30deg] bg-cyan-500" />
        <i className={cn('ml-[0.12em] block h-[1.25em] w-[0.62em] -skew-y-[30deg]', dark ? 'bg-white' : 'bg-navy-800')} />
      </span>
      {children}
    </p>
  );
}
