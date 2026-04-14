/**
 * Social Media Slide Templates — Banora Chiropractic
 *
 * Each slide is a conversion-focused educational post designed for
 * Instagram / Facebook feed (1:1 square, 1080×1080).
 *
 * Add a new slide by appending an object to `socialSlides`. Content is
 * rendered by `src/components/social/SocialSlide.astro`.
 *
 * AHPRA compliance: use "may help", "can support", "aims to" — never
 * guarantee outcomes or imply cures.
 */

export type SlideGraphic =
  | 'spine-full'       // stylised SVG spine (fallback)
  | 'spine-sitting'
  | 'spine-phone'
  | 'spine-headache'
  | 'spine-standing'
  | 'custom';          // user supplies their own image in `heroImage`

export type SlideTheme =
  | 'light-blue'       // soft sky-blue gradient, navy text, navy CTA (current default)
  | 'navy-gold';       // deep navy background, gold accents, white text — matches site Book button

export interface SocialSlide {
  slug: string;
  category: 'education' | 'condition' | 'service' | 'awareness';
  theme: SlideTheme;              // colour treatment for this slide
  badge: string;                  // e.g. "FUN FACT", "DID YOU KNOW?"
  headline: string;               // bold uppercase, supports <em> for accent
  headlineAccent?: string;        // optional oversize pop word (e.g. "40%")
  cards: string[];                // short checklist/benefit statements
  subTagline: string;             // short line above CTA
  ctaText: string;                // e.g. "BOOK ONLINE", "BOOK NOW"
  ctaHref: string;
  graphic: SlideGraphic;
  heroImage?: string;             // path under /public, used when graphic === 'custom'
  accent?: 'lumbar' | 'cervical' | 'thoracic' | 'full'; // which vertebrae glow (SVG fallback only)
}

export const socialSlides: SocialSlide[] = [
  {
    slug: 'spine-protects-body',
    category: 'education',
    theme: 'light-blue',
    badge: 'FUN FACT',
    headline: 'Your spine protects your entire body',
    cards: [
      'Protects your spinal cord',
      'Supports your movement',
      'Carries messages from your brain',
    ],
    subTagline: 'Keep your spine healthy',
    ctaText: 'Book Online',
    ctaHref: 'https://www.iconpractice.com/ob/7138/banorachiropractic/245386/2',
    graphic: 'custom',
    heroImage: '/images/hero-chiro-exam.jpg',
  },
  {
    slug: 'sitting-40-percent-stress',
    category: 'awareness',
    theme: 'navy-gold',
    badge: 'FUN FACT',
    headline: 'Sitting puts <em>40%</em> more stress on your spine',
    headlineAccent: '40%',
    cards: [
      'Extra pressure on your discs',
      'Added strain on your nerves',
      'Tighter hips, weaker core',
    ],
    subTagline: 'Sit less, move more',
    ctaText: 'Book Now',
    ctaHref: 'https://www.iconpractice.com/ob/7138/banorachiropractic/245386/2',
    graphic: 'custom',
    heroImage: '/images/pexels-vlada-karpovich-8940016.jpg',
  },
  {
    slug: 'text-neck-is-real',
    category: 'condition',
    theme: 'navy-gold',
    badge: 'DID YOU KNOW?',
    headline: 'Text neck adds <em>27kg</em> of pressure on your neck',
    headlineAccent: '27kg',
    cards: [
      'Every inch forward doubles neck strain',
      'Can trigger headaches and fatigue',
      'Most people spend 4+ hours on phones daily',
    ],
    subTagline: 'Look up, feel better',
    ctaText: 'Book Online',
    ctaHref: 'https://www.iconpractice.com/ob/7138/banorachiropractic/245386/2',
    graphic: 'custom',
    heroImage: '/images/pexels-pavel-danilyuk-6339461.jpg',
  },
  {
    slug: 'headaches-neck-cause',
    category: 'condition',
    theme: 'light-blue',
    badge: 'DID YOU KNOW?',
    headline: 'Headaches often start in your neck',
    cards: [
      'Upper-neck tension can trigger headaches',
      'Poor posture increases frequency',
      'Chiropractic care may help ease tension',
    ],
    subTagline: 'Relief starts with your spine',
    ctaText: 'Book Online',
    ctaHref: 'https://www.iconpractice.com/ob/7138/banorachiropractic/245386/2',
    graphic: 'custom',
    heroImage: '/images/hero-back-neck.jpg',
  },
  {
    slug: 'three-signs-chiro',
    category: 'awareness',
    theme: 'navy-gold',
    badge: 'CHECK IN',
    headline: '3 signs you may need a chiropractor',
    cards: [
      'Persistent back or neck pain',
      'Stiffness when you wake up',
      'Headaches or limited mobility',
    ],
    subTagline: "Don't wait until it gets worse",
    ctaText: 'Book Online',
    ctaHref: 'https://www.iconpractice.com/ob/7138/banorachiropractic/245386/2',
    graphic: 'custom',
    heroImage: '/images/clinic-neck-assessment.jpg',
  },
];

export function getSlide(slug: string): SocialSlide | undefined {
  return socialSlides.find((s) => s.slug === slug);
}
