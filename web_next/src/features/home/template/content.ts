import { ROUTES } from '@/constants/routes';
import { PROCESS_STEPS } from '@/constants/site';

/*
 * Every word of the home page, as the client's Figma Make design prints it
 * ("Interactive Neetu Archstone Slides", v10, Nov 2026). One file, so the
 * dummies they mean to replace later are a one-file change.
 *
 * Kept verbatim, dummies included: the two holding bands, the figures (300+
 * clients, not the 98% used elsewhere) and the footer's "Vatika Road" address.
 * The client stories are not here: they are the real recorded testimonials
 * from Admin → Client videos (ClientStories.tsx). Only their spelling slips are corrected
 * (the user's call, 19 and 22 Nov 2026): WITN, Desiging, acutually,
 * Bussinesses, managment.
 */

export const LOGO_LINE = 'DESIGN.BUILD.DELIVER';

export const HERO = {
  /* Navy, with these two words in cyan. */
  taglineHi: ['नक्शे ', 'से', ' निर्माण ', 'तक'],
  title: ['We Design The Look.', 'We Build The Strength.'],
  accent: 'We Engineer The Heartbeat.',
  sub: 'From blueprint to final handover-complete home building with zero daily stress.',
  /* Title case here; the buttons show them in capitals at every width (Figma design;
     phones too since 6 Dec 2026). */
  primary: { label: 'Book Free Consultation', href: '#consultation' },
  secondary: { label: 'View MEPF', href: ROUTES.service('mepf-consultancy') },
  image: { src: '/images/home/hero-bedroom.webp', width: 1890, height: 1786, alt: 'Luxury bedroom interior' },
};

export const BRANDS = {
  title: 'WE BUILD WITH MATERIAL YOU ALREADY TRUST',
  /*
   * The design's four first, then (6 Dec 2026, user) the brands the estimator
   * prices, with their real logos (public/images/brands). The old home ran
   * eight Admin "Client logos", but those were placeholder name-marks, not logos.
   * `size` is the logo height in ht-vw (×7.14px on phones): roughly
   * sqrt(34.7 / aspect), the rule the design's own four fit, so every logo
   * carries about the same visual weight.
   */
  logos: [
    { name: 'JSW', src: '/images/home/jsw.png', w: 226, h: 123, size: 4.2 },
    { name: 'Kajaria', src: '/images/home/kajaria.png', w: 294, h: 152, size: 5 },
    { name: 'Ambuja Cement', src: '/images/home/ambuja.png', w: 130, h: 160, size: 6.6 },
    { name: 'Tata Steel', src: '/images/home/tata.png', w: 449, h: 81, size: 2.2 },
    { name: 'UltraTech Cement', src: '/images/brands/ultratech.png', w: 1200, h: 662, size: 4.4 },
    { name: 'Havells', src: '/images/brands/havells.png', w: 250, h: 165, size: 4.8 },
    { name: 'Astral', src: '/images/brands/astral.png', w: 336, h: 132, size: 3.7 },
    { name: 'ACC Cement', src: '/images/brands/acc.png', w: 330, h: 114, size: 3.5 },
    { name: 'Schneider Electric', src: '/images/brands/schneider.png', w: 500, h: 152, size: 3.2 },
    { name: 'Jindal Panther', src: '/images/home/jindal.png', w: 258, h: 101, size: 3.7 }, // trimmed copy: the estimator's file is 60% blank
    { name: 'Supreme', src: '/images/brands/supreme.png', w: 216, h: 67, size: 3.3 },
    { name: 'JK Super Cement', src: '/images/brands/jk-super.png', w: 172, h: 30, size: 2.5 },
    { name: 'Anchor', src: '/images/brands/anchor.png', w: 330, h: 97, size: 3.2 },
    { name: 'Kamadhenu', src: '/images/brands/kamadhenu.png', w: 229, h: 87, size: 3.6 },
    { name: 'Ashirvad', src: '/images/brands/ashirvad.png', w: 217, h: 96, size: 3.9 },
    { name: 'Shree Cement', src: '/images/brands/shree.png', w: 197, h: 62, size: 3.3 },
    { name: 'GM Modular', src: '/images/brands/gm.svg', w: 173, h: 80, size: 4.0 },
    { name: 'Rathi', src: '/images/brands/rathi.png', w: 236, h: 92, size: 3.7 },
    { name: 'Prince', src: '/images/brands/prince.png', w: 200, h: 48, size: 2.9 },
    { name: 'Wonder Cement', src: '/images/brands/wonder.png', w: 330, h: 232, size: 4.9 },
    { name: 'Kisan', src: '/images/brands/kisan.png', w: 97, h: 72, size: 5.1 },
  ],
};

export const STATS = [
  { value: 80, label: 'PROJECT\nDELIVERED' },
  { value: 30, label: 'YEARS\nEXPERIENCE' },
  { value: 10, label: 'SKILLED\nPROFESSIONALS' },
  { value: 300, label: 'CLIENTS\nSATISFIED' },
];

export const CLIENT_STORIES = { eyebrow: 'CLIENT STORIES' };

export const WHAT_WE_DO = {
  eyebrow: 'WHAT WE DO', // capitals like every other label (6 Dec 2026)
  title: ['Hand us One Part, ', 'or The Whole Build.'],
  lede: 'Combining on-site experience with modern technology to design, engineer, and construct spaces that function smoothly and are built to last.',
  cta: 'EXPLORE SERVICE',
  cards: [
    {
      title: 'Project Management & Tracking',
      tagline: 'Complete tracking from first blueprint to final handover.',
      points: ['Design & Drawing Coordination', 'BOQ, Budget & Material Tracking', 'On-site Quality & Milestone Audits', 'Scheduled Handover & Reporting'],
      href: ROUTES.service('project-management'),
    },
    {
      title: 'Architectural Designing',
      tagline: 'Plans your site actually build from.',
      points: ['2D/3D Floor Plans', 'Vastu Planning', '3D Exterior Elevations', 'Structural Drawings'],
      href: ROUTES.service('architectural-design'),
    },
    {
      title: 'MEPF Engineering',
      tagline: 'Heartbeat of your building.',
      points: ['HVAC Design', 'Electrical Load & Routing', 'Plumbing & Drainage', 'Fire Safety Systems'],
      href: ROUTES.service('mepf-consultancy'),
    },
    {
      title: 'Interior Design & Execution',
      tagline: 'Functional spaces designed for everyday living.',
      points: ['3D Interior Renders', 'Space & Furniture Layout', 'Lighting & False Ceiling', 'Material Selection'],
      href: ROUTES.service('interior-design'),
    },
  ],
};

/*
 * How we work (client, 6 Dec 2026: "visual representation"), in the band the
 * design held as "WORK FLOW / HOW WE WORK / UNDER DISCUSSION". Titles and
 * descriptions are the six PROCESS_STEPS everything else prints; the flow,
 * the points and the scene captions are written only from what the site
 * already says (FAQ: live camera, weekly photo report, client portal, twelve
 * months from handover; services: BOQ tracking, milestone audits, Vastu in
 * the first planning cycle).
 */
const WORKFLOW_DETAIL = [
  {
    flow: ['Listen', 'Study the plot', 'Brief'],
    points: ['Your requirements, lifestyle and goals talked through', 'Plot size, facing and surroundings noted', 'All of it written down before a line is drawn'],
    scene: 'The plot, marked out',
  },
  {
    flow: ['Plan', 'Vastu', 'Sign-off'],
    points: ['2D/3D floor plans and exterior elevations', 'Vastu placed in the first planning cycle, not patched in later', 'Drawings signed off by you before anything goes to site'],
    scene: 'The plan, drawn on the plot',
  },
  {
    flow: ['Civil', 'MEPF', 'Interiors'],
    points: ['Structure, services and interiors run as one system', 'BOQ, budget and materials tracked line by line', 'Quality audited at every milestone'],
    scene: 'Frame and slabs, rising',
  },
  {
    flow: ['Weekly report', 'Live camera', 'Client portal'],
    points: ['A photo report from site every week', 'Live camera access to your site from anywhere', 'Milestones, documents and payments in one portal'],
    scene: 'Walls going up, on camera',
  },
  {
    flow: ['Snagging', 'Checklist', 'Keys'],
    points: ['Snag list walked with you and closed', 'Every checklist item cleared and signed', 'Keys and handover documents in your hand'],
    scene: 'Finished, keys in hand',
  },
  {
    flow: ['Move in', '12 months', 'Same number'],
    points: ['Twelve months of service from handover, at no cost', 'Plumbing, electrical, waterproofing and fittings covered', 'The same phone number, the same team'],
    scene: 'Lived in, still looked after',
  },
] as const;

/*
 * The realistic renders for How we work, once they exist: per step, one image
 * for the whole step or three (one per point), e.g.
 *   ['/images/how-we-work/01-a.webp', '/images/how-we-work/01-b.webp', '/images/how-we-work/01-c.webp'],
 * A step left out (or undefined) shows the drawn model instead. Briefs for the
 * renders: design-concepts/06-dec-2026/how-we-work-renders.md.
 */
const WORKFLOW_IMAGES: (readonly string[] | undefined)[] = [
  /* Generated by the user from the brief (6 Dec 2026), one per step, whites
     levelled to pure white so they multiply onto the pane's grid. 04–06 were
     redone at 3:2 on 7 Dec (`-b`) and again on 15 Dec (`-c`); a new picture
     takes a new name, because
     .htaccess caches images for a year, immutable. */
  ['/images/how-we-work/01.webp'],
  ['/images/how-we-work/02.webp'],
  ['/images/how-we-work/03.webp'],
  ['/images/how-we-work/04-c.webp'],
  ['/images/how-we-work/05-c.webp'],
  ['/images/how-we-work/06-c.webp'],
];

export const WORKFLOW = {
  eyebrow: 'HOW WE WORK',
  title: ['Six simple steps, ', 'from vision to keys.'],
  steps: PROCESS_STEPS.map((step, i) => ({ ...step, ...WORKFLOW_DETAIL[i]!, images: WORKFLOW_IMAGES[i] })),
};

/* Selected work = the Jaipur project map (sections/ProjectMap) since 6 Dec 2026,
   in the band that held "SELECTED WORK". Admin's "projects" row can still set
   the heading and the lede. */
export const SELECTED_WORK = { eyebrow: 'SELECTED WORK', title: ['Built across', 'Jaipur'] };

export const CONSULTATION = {
  eyebrow: 'WHY NEETU ARCHSTONE',
  title: ['Excellence in Design & Engineering.', 'Hassle-Free Execution.'],
  sub: 'Start here — let’s design and build together.',
  labels: {
    name: 'Name*',
    email: 'Email*',
    phone: 'Phone number*',
    size: 'Project Size (in sq. ft.)',
    type: 'Type of Project',
    scope: 'Required Scope',
  },
  placeholders: { name: 'enter your name.', email: 'you@company.com', size: 'e.g. 3000 sq. ft.' },
  submit: 'BOOK FREE CONSULTATION',
  /* Pick-one chips since 6 Dec 2026 (user's design); were dropdowns dressed as
     the Figma's free-text boxes. The words are what the lead records. */
  types: ['Residential Home / Villa', 'Residential Renovation / Remodel', 'Commercial Building'],
  scopes: ['Project management & tracking', 'Design', 'Complete Turnkey'],
  /* The photo beside the form, and the line over it (user's design, 6 Dec 2026). */
  image: { src: '/images/interior-03.webp', width: 1400, height: 933, alt: 'Sunlit room with tall windows and a leather chair' },
  quote: '“From the first sketch to the last switchboard — one team answers for it.”',
  /*
   * Not in the design: it has no consent box, and the user chose to keep it
   * that way (19 Nov 2026), so submitting is the affirmative act and this line
   * says what it agrees to. Stored verbatim on the lead as its `consentText`,
   * the way the footer newsletter records its own wording.
   */
  notice: 'By submitting, you agree to be contacted by Neetu Archstone about this enquiry, including on WhatsApp.',
};

export const TESTIMONIAL = {
  eyebrow: 'WHAT OUR CLIENTS SAY',
  title: ['Trusted by', 'Homeowners', 'and Businesses alike.'],
  /* The reviews themselves come from Admin → Testimonials since 6 Dec 2026; the
     design's one static quote (Dr. A. A. Pathan) and its lede went with it. */
};

export const FOOTER = {
  address: 'Vatika Road, Jaipur, Rajasthan',
  phone: '7014934752',
  email: 'Neetuarchstone@gmail.com',
  columns: [
    {
      heading: 'SERVICES',
      links: [
        { label: 'Project Management & tracking', href: ROUTES.service('project-management') },
        { label: 'Architectural Design', href: ROUTES.service('architectural-design') },
        { label: 'MEPF Consultancy', href: ROUTES.service('mepf-consultancy') },
        { label: 'Interior Design', href: ROUTES.service('interior-design') },
      ],
    },
    {
      heading: 'RESOURCES',
      links: [
        { label: 'Cost Estimator', href: ROUTES.estimator },
        { label: 'Gallery', href: ROUTES.gallery },
        { label: 'Downloads', href: ROUTES.downloads },
      ],
    },
    {
      heading: 'COMPANY',
      links: [
        { label: 'About Us', href: ROUTES.about },
        { label: 'Projects', href: ROUTES.projects },
        { label: 'Vastu Planning', href: ROUTES.vastu },
        { label: 'Careers', href: ROUTES.careers },
        { label: 'Insights', href: ROUTES.blog },
      ],
    },
  ],
  /* The design sets two spaces here. */
  follow: 'FOLLOW  US',
  legal: '© 2026 NEETU ARCHSTONE. ALL RIGHTS RESERVED.',
  sign: 'DESIGN. BUILD. DELIVER.',
};
