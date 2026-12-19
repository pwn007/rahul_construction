'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';
import { useToast } from '@/components/ui';
import { leadMeta } from '@/lib/consent';
import { track } from '@/lib/analytics';
import { markLeadCaptured } from '@/features/lead/useLeadOffer';
import { rememberVisitor } from '@/lib/visitor';
import { ROUTES } from '@/constants/routes';
import type { DevelopmentType } from '@/types/domain';
import { CONSULTATION as C } from './content';
import { Eyebrow, Reveal } from './reveal';

/* The field opens on "+91", as the design's does; accept the ten digits after
   it however they are typed — spaced, with or without the +91, or a leading 0. */
function nationalNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
}

const schema = z.object({
  name: z.string().trim().min(2, 'Please enter your name'),
  email: z.string().trim().email('Please enter a valid email'),
  phone: z.string().refine((v) => /^\d{10}$/.test(nationalNumber(v)), 'Please enter a 10-digit number'),
  size: z.string().trim().max(40).optional(),
  type: z.string().optional(),
  scope: z.string().optional(),
});
type Consultation = z.infer<typeof schema>;

const TYPE_TO_DEVELOPMENT: Record<string, DevelopmentType> = {
  'Residential Home / Villa': 'residential',
  'Residential Renovation / Remodel': 'residential',
  'Commercial Building': 'commercial',
};

/* Underlined fields and small spaced capitals for labels (user's design, 6 Dec
   2026), in the site's fonts; a red line for a field that failed. */
const field =
  'w-full border-0 border-b border-navy-800/25 bg-transparent px-0 pb-[calc(0.6*var(--ht-vw))] pt-[calc(0.3*var(--ht-vw))] text-[calc(1.2*var(--ht-vw))] text-navy-800 outline-none transition-colors duration-200 placeholder:font-light placeholder:text-navy-800/40 hover:border-navy-800/50 focus:border-cyan-500 focus:shadow-[0_1px_0_0_#00BBEE] aria-[invalid=true]:border-[#dc2626] max-lg:pb-2 max-lg:pt-1 max-lg:text-[0.9375rem]';
const lab = 'mb-[calc(0.4*var(--ht-vw))] block font-[Poppins] text-[max(11px,calc(0.9*var(--ht-vw)))] uppercase tracking-[0.14em] text-navy-800 max-lg:mb-1 max-lg:text-[11px]';

/**
 * The design's "Why Neetu Archstone" band and its form — a real lead since
 * 19 Nov 2026 (the design's only flips a flag). Laid out since 6 Dec 2026 to the
 * user's own design: a photo with a quote on the left, the heading and an
 * underlined form on the right, type and scope as pills, a round navy button.
 * Fonts stay the site's (user: "font wgera change mt krna").
 *
 * It posts to enquiries like the contact page does. The enquiry table has no
 * size or scope columns (and drops unknown keys without a word), so scope is
 * the `serviceInterest`, the type also sets `developmentType` for the admin's
 * Type filter, and all three are spelled out in `message` for the sales team.
 * No backend change.
 */
export function Consultation() {
  const { push } = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Consultation>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', phone: '+91', size: '', type: '', scope: '' },
  });

  const onSubmit = async (data: Consultation) => {
    const details = [
      data.type && `Project type: ${data.type}`,
      data.size && `Project size: ${data.size} sq. ft.`,
      data.scope && `Required scope: ${data.scope}`,
    ].filter(Boolean);

    try {
      /* Imported on submit, as the footer's newsletter does: the services layer
         and its seed data stay out of the home page's first load. */
      const { enquiriesService } = await import('@/services');
      await enquiriesService.create({
        name: data.name,
        phone: `+91 ${nationalNumber(data.phone)}`,
        email: data.email,
        serviceInterest: data.scope || 'Free consultation',
        developmentType: data.type ? TYPE_TO_DEVELOPMENT[data.type] : undefined,
        message: details.length ? details.join('\n') : undefined,
        city: 'Jaipur',
        source: 'home-consultation',
        stage: 'new',
        ...leadMeta(),
        consentText: C.notice,
      });
      track('lead_submit', { source: 'home-consultation', fields: 6 });
      /* They have just given us their number. Nothing should pop up asking for it. */
      markLeadCaptured();
      rememberVisitor(data.name);
      reset();
      push({ kind: 'success', title: 'Consultation booked', description: 'We will call you within one working day.' });
    } catch {
      track('lead_submit_failed', { source: 'home-consultation' });
      push({ kind: 'error', title: 'That did not go through', description: 'Please try again, or call us directly.' });
    }
  };

  const error = (msg?: string) =>
    msg && <span className="absolute left-0 top-full mt-[calc(0.2*var(--ht-vw))] text-[max(calc(0.75*var(--ht-vw)),11px)] text-[#dc2626]">{msg}</span>;

  /* Type and scope: one pick each, as pills. Real radios underneath, so the
     keyboard and screen readers get a radio group for free. */
  const choice = (name: 'type' | 'scope', label: string, options: string[]) => (
    <fieldset className="sm:col-span-2">
      <legend className={lab}>{label}</legend>
      <div className="mt-[calc(0.5*var(--ht-vw))] flex flex-wrap gap-[calc(0.6*var(--ht-vw))] max-lg:mt-2 max-lg:gap-2">
        {options.map((o) => (
          <label key={o} className="cursor-pointer">
            <input type="radio" value={o} {...register(name)} className="peer sr-only" />
            <span className="inline-flex items-center rounded-full border border-navy-800/20 bg-white px-[calc(1.1*var(--ht-vw))] py-[calc(0.55*var(--ht-vw))] text-[max(12px,calc(0.95*var(--ht-vw)))] text-navy-800/80 transition-colors duration-200 hover:border-navy-800/50 peer-checked:border-navy-800 peer-checked:bg-navy-800 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-cyan-500 peer-focus-visible:ring-offset-2 max-lg:px-3.5 max-lg:py-2 max-lg:text-[0.8125rem]">
              {o}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );

  return (
    <section data-section="consultation" id="consultation" className="ht-frame scroll-mt-[calc(6.5*var(--ht-vw))] pb-[calc(5*var(--ht-vw))] pt-[calc(5*var(--ht-vw))] max-lg:scroll-mt-16 max-lg:py-12">
      <div className="mx-[3%] grid gap-x-[calc(4.4*var(--ht-vw))] max-lg:mx-5 max-lg:gap-y-8 lg:grid-cols-[minmax(0,46fr)_minmax(0,54fr)] lg:grid-rows-[auto_1fr]">
        <Reveal className="lg:col-start-2">
          <Eyebrow>{C.eyebrow}</Eyebrow>
          <h2 className="mt-[calc(0.9*var(--ht-vw))] text-[calc(3.1*var(--ht-vw))] font-bold leading-tight text-navy-800 max-lg:mt-3 max-lg:text-[1.625rem]">
            {C.title[0]}
            <br />
            <span className="text-cyan-500">{C.title[1]}</span>
          </h2>
          <p className="mt-[calc(1.4*var(--ht-vw))] text-[calc(1.4*var(--ht-vw))] leading-relaxed text-navy-800/75 max-lg:mt-4 max-lg:text-[0.9375rem] max-lg:leading-[1.65]">{C.sub}</p>
        </Reveal>
        {/* The photo, with the promise over its foot. Fills the column's height
            from lg; on phones a 4:3 frame between the heading and the form,
            so the band opens on its label like every other band. */}
        <Reveal className="relative isolate overflow-hidden rounded-[calc(1.6*var(--ht-vw))] max-lg:aspect-[4/3] max-lg:rounded-2xl lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <img
            src={C.image.src}
            width={C.image.width}
            height={C.image.height}
            alt={C.image.alt}
            loading="lazy"
            className="absolute inset-0 -z-10 h-full w-full object-cover object-[45%_70%]"
          />
          <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-navy-800/75 to-transparent" />
          <p className="absolute inset-x-[calc(2.4*var(--ht-vw))] bottom-[calc(2.2*var(--ht-vw))] text-[calc(1.55*var(--ht-vw))] font-light leading-snug text-white max-lg:inset-x-5 max-lg:bottom-4 max-lg:text-[0.9375rem]">
            {C.quote}
          </p>
        </Reveal>
        <Reveal delay={120} className="lg:col-start-2">
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="mt-[calc(2.6*var(--ht-vw))] grid gap-x-[calc(3*var(--ht-vw))] gap-y-[calc(2.7*var(--ht-vw))] max-lg:mt-0 max-lg:gap-y-6 sm:grid-cols-2"
          >
            <div className="relative">
              <label htmlFor="hc-name" className={lab}>
                {C.labels.name}
              </label>
              <input id="hc-name" {...register('name')} placeholder={C.placeholders.name} autoComplete="name" aria-invalid={!!errors.name} className={field} />
              {error(errors.name?.message)}
            </div>
            <div className="relative">
              <label htmlFor="hc-email" className={lab}>
                {C.labels.email}
              </label>
              <input
                id="hc-email"
                {...register('email')}
                type="email"
                placeholder={C.placeholders.email}
                autoComplete="email"
                aria-invalid={!!errors.email}
                className={field}
              />
              {error(errors.email?.message)}
            </div>
            <div className="relative">
              <label htmlFor="hc-phone" className={lab}>
                {C.labels.phone}
              </label>
              <input id="hc-phone" {...register('phone')} type="tel" autoComplete="tel" aria-invalid={!!errors.phone} className={field} />
              {error(errors.phone?.message)}
            </div>
            <div className="relative">
              <label htmlFor="hc-size" className={lab}>
                {C.labels.size}
              </label>
              <input id="hc-size" {...register('size')} inputMode="numeric" placeholder={C.placeholders.size} className={field} />
            </div>
            {choice('type', C.labels.type, C.types)}
            {choice('scope', C.labels.scope, C.scopes)}
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-[calc(0.4*var(--ht-vw))] flex h-[calc(3.6*var(--ht-vw))] items-center justify-center gap-[calc(0.8*var(--ht-vw))] rounded-full bg-navy-800 font-[Arial,sans-serif] text-[max(12px,calc(1.05*var(--ht-vw)))] font-bold tracking-wide text-white transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-10px_rgba(3,9,78,.6)] active:translate-y-0 disabled:cursor-progress disabled:opacity-70 max-lg:mt-1 max-lg:h-12 max-lg:gap-2.5 max-lg:text-xs sm:col-span-2"
            >
              <span aria-hidden className="size-[calc(0.45*var(--ht-vw))] rounded-full bg-cyan-500 max-lg:size-1.5" />
              {isSubmitting ? 'SENDING…' : C.submit}
            </button>
            {/* Ours, not the design's: what submitting agrees to. */}
            <p className="-mt-[calc(1*var(--ht-vw))] text-[max(calc(0.8*var(--ht-vw)),11px)] font-light leading-snug text-navy-800/60 max-lg:-mt-3 sm:col-span-2">
              {C.notice}{' '}
              <Link href={ROUTES.privacy} className="underline underline-offset-2 hover:text-cyan-500">
                Privacy Policy
              </Link>
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
