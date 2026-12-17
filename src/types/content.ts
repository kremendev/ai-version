/**
 * Types for the site's content. The data itself lives in src/data/, so
 * TypeScript checks every bike, price and trail when the site is built.
 */

/** Pixel size of one saved picture. */
export interface ImageSize {
   width: number;
   height: number;
}

/**
 * A photo saved in public/images/ as AVIF and WebP, for desktop and
 * optionally a separate crop for phones (screens up to 768px wide).
 * Files are named `<name>-<width>w.avif|webp`.
 */
export interface SiteImage {
   /** File name without width and extension, e.g. "hero-forest-trail" */
   name: string;
   /** Text alternative read by screen readers; empty for decoration */
   alt: string;
   desktop: ImageSize;
   /** Extra, smaller desktop widths saved as files too, for srcset */
   widths?: number[];
   phone?: ImageSize;
}

/** One line of the opening hours. Days use JavaScript numbers: 0 = Sunday. */
export interface OpeningHours {
   label: string;
   shortLabel: string;
   days: number[];
   /** schema.org day names for the JSON-LD */
   schemaDays: string[];
   /** 24-hour "HH:MM", UK time */
   opens: string;
   closes: string;
}

export interface PostalAddress {
   street: string;
   locality: string;
   region: string;
   country: string;
   postcode: string;
}

/** A real place used on the map because the shop's address is fictional. */
export interface MapStandIn {
   name: string;
   description: string;
   lat: number;
   lng: number;
   source: string;
}

export interface Business {
   name: string;
   tagline: string;
   address: PostalAddress;
   phone: { display: string; href: string; international: string };
   email: string;
   hours: OpeningHours[];
   bikeBrands: string[];
   clothingBrands: string[];
   mapStandIn: MapStandIn;
}

/* ---------- Bikes on offer ---------- */

/** Used by the filter on the Bikes page. */
export type BikeCategory = 'kids' | 'road' | 'mountain' | 'womens';

/**
 * confirmed: read on the manufacturer's page for this model.
 * to-check: closest model only, or not confirmed (sample text).
 */
export type SpecStatus = 'confirmed' | 'to-check';

export interface BikeSpec {
   label: string;
   value: string;
}

export interface OfferBike {
   /** URL-safe id, e.g. "cube-kid-240" */
   id: string;
   name: string;
   brand: string;
   category: BikeCategory;
   /** Short type line shown above the name */
   type: string;
   /** Sale price in whole pounds */
   price: number;
   summary: string;
   specs: BikeSpec[];
   specStatus: SpecStatus;
   /** Where the specs come from, or what still needs checking */
   specNote: string;
   source?: { url: string; label: string };
   /** null when there is no photo yet */
   image: SiteImage | null;
}

/* ---------- Prices ---------- */

export type HireDurationId = 'half-day' | 'full-day';
export type HireBikeId = 'adult-hardtail' | 'adult-road' | 'junior-hardtail';

export interface HireDuration {
   id: HireDurationId;
   label: string;
}

export interface HirePrice {
   id: HireBikeId;
   bike: string;
   /** Price in pounds for each hire length */
   prices: Record<HireDurationId, number>;
}

export interface ServicePrice {
   id: string;
   name: string;
   price: number;
}

/* ---------- Trails ---------- */

export type TrailId = 'green' | 'blue' | 'red' | 'black' | 'free-ride' | 'fort-invers';

export interface Trail {
   id: TrailId;
   name: string;
   difficulty: string;
   /** CSS colour for the grade marker; the grade name is always shown too */
   colour: string;
   description: string;
   goodFor: string;
   hireBike: string;
}

/**
 * A trail photo in public/images/gallery/, saved as `<name>-640w` (grid
 * thumbnail) and `<name>-1536w` (full size), each in AVIF and WebP.
 */
export interface GalleryPhoto {
   name: string;
   alt: string;
   caption: string;
   full: ImageSize;
   thumb: ImageSize;
}
