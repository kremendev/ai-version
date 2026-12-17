import type { SiteImage } from '@/types/content';

/**
 * Every photo the pages use, with its pixel sizes so the browser can keep
 * space for it before it loads (no layout shift). Files were reused from the
 * original site in public/images/desktop and public/images/phone.
 */
export const images = {
   heroTrail: {
      name: 'hero-forest-trail',
      alt: 'A rider on a forest trail',
      desktop: { width: 1379, height: 1034 },
      widths: [720],
      phone: { width: 780, height: 920 },
   },
   hireRiders: {
      name: 'bike-hire-riders',
      alt: 'Two riders on a hillside trail',
      desktop: { width: 1400, height: 934 },
      phone: { width: 700, height: 467 },
   },
   servicingCassette: {
      name: 'servicing-cassette',
      alt: 'Close-up of a bike cassette and gears',
      desktop: { width: 640, height: 426 },
      phone: { width: 338, height: 400 },
   },
   trailsSunset: {
      name: 'trails-sunset-ridge',
      alt: 'A rider on a ridge trail at sunset',
      desktop: { width: 602, height: 385 },
      widths: [400],
   },
   visitRocks: {
      name: 'visit-rider-rocks',
      alt: 'A rider on rocks between pine trees',
      desktop: { width: 1379, height: 1034 },
      widths: [720],
      phone: { width: 780, height: 720 },
   },
   riderMeadow: {
      name: 'extra-rider-meadow',
      alt: 'A rider on a narrow trail through wildflowers below the mountains',
      desktop: { width: 602, height: 452 },
   },
} satisfies Record<string, SiteImage>;

/** The colour logo (header) and the white logo (footer, dark background). */
export const logos = {
   colour: { name: 'logo-colour', desktop: { width: 398, height: 112 }, widths: [200], phone: { width: 313, height: 88 } },
   white: { name: 'logo-white', desktop: { width: 398, height: 112 }, widths: [200], phone: { width: 228, height: 64 } },
} as const;
