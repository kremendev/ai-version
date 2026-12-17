import type { BikeCategory, OfferBike } from '@/types/content';

/**
 * The bikes on offer this month.
 *
 * - Names and prices come from the client's offer list.
 * - Specs come from each manufacturer's own product page (see `source`).
 * - specStatus 'to-check' means SAMPLE TEXT: only the closest model could be
 *   found, or nothing could be confirmed. Check with the client before launch.
 * - Photos are reused from the original site. They were recoloured to brand
 *   colours, so they may not show the real paint (the Bikes page says so).
 */
export const bikes: OfferBike[] = [
   {
      id: 'cube-kid-240',
      name: 'Cube Kid 240',
      brand: 'Cube',
      category: 'kids',
      type: 'Kids’ bike, 24-inch wheels',
      price: 360,
      summary:
         'A light aluminium kids’ bike with a suspension fork and plenty of gears for hills.',
      specs: [
         { label: 'Frame', value: 'Aluminium Lite 6061' },
         { label: 'Fork', value: 'SR Suntour SF11 suspension fork' },
         { label: 'Gears', value: 'Shimano Revo twist shift, 3 × 7 speed' },
         { label: 'Brakes', value: 'Alloy V-brakes' },
         { label: 'Wheels', value: '24-inch' },
         { label: 'Weight', value: '12.1 kg' },
      ],
      specStatus: 'confirmed',
      specNote: 'Specs from Cube’s product page for the Kid 240 (2019 model, article 223140).',
      source: { url: 'https://info.cube.eu/product?a=223140&pt=1&v=diamond&h=en', label: 'Cube Kid 240 on cube.eu' },
      image: null,
   },
   {
      id: 'cannondale-synapse-disc-tiagra',
      name: 'Cannondale Synapse Disc Tiagra (2024)',
      brand: 'Cannondale',
      category: 'road',
      type: 'Endurance road bike',
      price: 950,
      summary:
         'A comfortable all-day road bike with disc brakes and room for wider tyres.',
      specs: [
         { label: 'Frame', value: 'SmartForm C2 alloy' },
         { label: 'Fork', value: 'Full carbon' },
         { label: 'Gears', value: 'Shimano Tiagra, 2 × 10 speed' },
         { label: 'Brakes', value: 'Shimano Tiagra hydraulic disc, 160 mm rotors' },
         { label: 'Wheels', value: 'DT Swiss R470 rims' },
         { label: 'Tyres', value: 'Vittoria Zaffiro Pro, 30 mm' },
      ],
      specStatus: 'to-check',
      specNote:
         'Sample text: Cannondale has no page for a 2024 “Synapse Disc Tiagra”. These specs are from the closest model, the Synapse 2 (2023 page).',
      source: {
         url: 'https://www.cannondale.com/en-us/bikes/road/endurance/synapse/synapse-2/2023',
         label: 'Cannondale Synapse 2 (2023) on cannondale.com',
      },
      image: {
         name: 'offer-cannondale-synapse',
         alt: 'Cannondale Synapse road bike, side view',
         desktop: { width: 800, height: 454 },
         widths: [480],
         phone: { width: 500, height: 284 },
      },
   },
   {
      id: 'cube-attain-race-disc-2025',
      name: 'Cube Attain Race Disc (2025)',
      brand: 'Cube',
      category: 'road',
      type: 'Road bike, comfort geometry',
      price: 1099,
      summary:
         'An aluminium road bike with a relaxed riding position, a carbon fork and hydraulic disc brakes.',
      specs: [
         { label: 'Frame', value: 'Aluminium 6061, Road Comfort Geometry' },
         { label: 'Fork', value: 'CUBE Attain C:62, full carbon' },
         { label: 'Gears', value: 'Shimano Tiagra, 2 × 10 speed (50/34, 11–34)' },
         { label: 'Brakes', value: 'Shimano Tiagra BR-R4770 hydraulic disc' },
         { label: 'Tyres', value: 'Continental Grand Prix, 30 mm' },
         { label: 'Weight', value: '10.2 kg' },
      ],
      specStatus: 'confirmed',
      specNote: 'Specs from Cube’s product page for the Attain Race (2025 model, article 825210).',
      source: { url: 'https://info.cube.eu/product?a=825210&h=en', label: 'Cube Attain Race on cube.eu' },
      image: {
         name: 'offer-cube-attain-race',
         alt: 'Cube Attain Race road bike, side view',
         desktop: { width: 800, height: 459 },
         widths: [480],
         phone: { width: 500, height: 287 },
      },
   },
   {
      id: 'whyte-womens-ridgeway',
      name: 'Whyte Women’s Ridgeway',
      brand: 'Whyte',
      category: 'womens',
      type: 'Women’s bike',
      price: 625,
      summary: 'A women’s model from Whyte’s Ridgeway range. Ask us for the full specification.',
      specs: [],
      specStatus: 'to-check',
      specNote:
         'Sample text: Whyte calls this model “Ridgeway Ladies” and publishes its specs only as PDF sheets, which have not been checked yet.',
      image: {
         name: 'offer-whyte-ridgeway',
         alt: 'Whyte Ridgeway bike, side view',
         desktop: { width: 800, height: 448 },
         widths: [480],
         phone: { width: 500, height: 280 },
      },
   },
   {
      id: 'trek-superfly-5-2025',
      name: 'Trek Superfly 5 (2025)',
      brand: 'Trek',
      category: 'mountain',
      type: 'Cross-country hardtail',
      price: 775,
      summary: 'A light cross-country hardtail with an air-sprung fork and hydraulic disc brakes.',
      specs: [
         { label: 'Frame', value: 'Alpha Platinum Aluminium' },
         { label: 'Fork', value: 'RockShox Recon Silver RL, 100 mm' },
         { label: 'Gears', value: 'Shimano Deore and XT, 2 × 10 speed' },
         { label: 'Brakes', value: 'Shimano M425 hydraulic disc' },
         { label: 'Wheels', value: '29-inch (27.5-inch on size S)' },
         { label: 'Weight', value: '12.30 kg (17.5-inch frame)' },
      ],
      specStatus: 'to-check',
      specNote:
         'Sample text: Trek lists no 2025 Superfly 5. These specs are from Trek’s archived 2017 Superfly 5 page (model 535938).',
      image: {
         name: 'offer-trek-superfly-5',
         alt: 'Trek Superfly 5 mountain bike, side view',
         desktop: { width: 800, height: 433 },
         widths: [480],
         phone: { width: 500, height: 270 },
      },
   },
   {
      id: 'trek-superfly-20',
      name: 'Trek Superfly 20',
      brand: 'Trek',
      category: 'kids',
      type: 'Kids’ mountain bike, 20-inch wheels',
      price: 279,
      summary: 'A light kids’ mountain bike with simple twist-shift gears.',
      specs: [
         { label: 'Frame', value: 'Alpha Gold Aluminium' },
         { label: 'Fork', value: 'Rigid alloy' },
         { label: 'Gears', value: 'Shimano Tourney twist shift, 6 speed' },
         { label: 'Brakes', value: 'Alloy linear-pull (V-brakes)' },
         { label: 'Wheels', value: '20-inch' },
         { label: 'Weight', value: '8.16 kg' },
      ],
      specStatus: 'confirmed',
      specNote: 'Specs from Trek’s product page for the Superfly 20 (model 541559).',
      source: {
         url: 'https://www.trekbikes.com/gb/en_GB/bikes/mountain-bikes/kids-mountain-bikes/superfly-20/p/17163/',
         label: 'Trek Superfly 20 on trekbikes.com',
      },
      image: null,
   },
];

/** Filter options for the bike type, in display order. */
export const bikeCategories: { id: BikeCategory; label: string }[] = [
   { id: 'mountain', label: 'Mountain' },
   { id: 'road', label: 'Road' },
   { id: 'kids', label: 'Kids' },
   { id: 'womens', label: 'Women’s' },
];

/** Price bands for the price filter. max is inclusive; null means no top limit. */
export const priceBands: { id: string; label: string; min: number; max: number | null }[] = [
   { id: 'under-500', label: 'Under £500', min: 0, max: 499 },
   { id: '500-1000', label: '£500 to £1,000', min: 500, max: 1000 },
   { id: 'over-1000', label: 'Over £1,000', min: 1001, max: null },
];
