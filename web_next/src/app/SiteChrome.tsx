'use client';

import { useEffect, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { Footer, Preloader, /* StickyContactBar, */ CommandPalette, useCommandPalette } from '@/components/common';
// import { LeadOfferModal } from '@/features/lead/LeadOfferModal';
import { ScrollProgress } from '@/components/motion';
import { useLenisScroll, getLenis } from '@/hooks/useLenis';
import { HeroToneProvider } from './hero-tone';
import { HomeHeader } from '@/features/home/template/HomeHeader';
import { HomeFooter } from '@/features/home/template/HomeFooter';

function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    const lenis = getLenis();
    if (lenis) {
      /**
       * Lenis owns the scroll position and writes it to the DOM on every frame, so a
       * bare `window.scrollTo` is reverted on the next tick. That left a short page
       * (e.g. /contact) rendered at the previous page's offset — past its own end,
       * i.e. visually blank, with every `whileInView` reveal below never firing.
       */
      lenis.scrollTo(0, { immediate: true, force: true });
      /**
       * The new route has a different document height. Lenis clamps scrolling to the
       * limit it last measured, so without this a long page entered from a short one
       * could refuse to scroll past the old page's height.
       */
      requestAnimationFrame(() => getLenis()?.resize());
      return;
    }
    // First mount: child effects run before the parent creates Lenis.
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return null;
}

/**
 * The public site's chrome.
 *
 * Mounted by app/(public)/layout.tsx, and directly by app/not-found.tsx — the
 * root not-found boundary renders inside the root layout only, never inside a
 * route group's, so an unmatched URL would otherwise lose the navbar and footer
 * that `<Route path="*">` used to give it.
 */
export function SiteChrome({ children }: { children: ReactNode }) {
  const { open, setOpen } = useCommandPalette();
  /* The home page wears the client's template header and footer (Nov 2026);
     every other page keeps the site's own. By pathname, so the exported HTML
     of `/` already has the right ones. */
  const home = usePathname() === '/';

  useLenisScroll();

  return (
    <HeroToneProvider>
      <Preloader />
      <ScrollToTop />
      {/* Not on the home page: a cyan line across the template's white bar. */}
      {!home && <ScrollProgress />}
      {/* One header everywhere (user, 6 Dec 2026): the template's. It floats over
          the inner pages, as the old Navbar did, and is in the flow on `/`. */}
      <HomeHeader overlay={!home} />
      <CommandPalette open={open} onClose={() => setOpen(false)} />

      {/* The section engine's stage (lib/section-nav, "The stage"). On a touch
          device, on the home page, with the stage switched on, the outer box is
          fixed over the screen and the inner one is what the engine moves.
          Everywhere else they are two plain boxes. Nothing `position: fixed`
          may go inside: a moved box becomes what fixed is measured from —
          which is why the header, the rail and the contact bar stay out here
          (overlays are portalled to the body). */}
      <div data-nav-stage="">
        <div data-nav-surface="">
          <main id="main">{children}</main>

          {home ? <HomeFooter /> : <Footer />}
        </div>
      </div>
      {/* No floating contact button since 25 Oct 2026 (client). The phone bottom bar
          (Call / WhatsApp) is switched off since 2 Dec 2026 (client); to bring it back,
          uncomment this and restore the two 3.5rem floors in globals.css
          (`.mepf-deck --deck-floor`, `.note-band --pile-floor`). */}
      {/* <StickyContactBar /> */}
      {/* Rate-card popup disabled — it kept reopening on idle.
          Mounted once, above the routes, so the offer survives navigation and
          can never be rendered twice. See features/lead/useLeadOffer.ts. */}
      {/* <LeadOfferModal /> */}
    </HeroToneProvider>
  );
}
