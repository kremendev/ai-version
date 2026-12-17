import type { Business } from '@/types/content';

/** Full address of the live site, used for canonical links, sitemap and JSON-LD. */
export const SITE_URL = 'https://kremendev.github.io/ai-version';

/**
 * Shop details from the client content.
 * Note: the phone number is the client's, but it has 15 digits (UK numbers
 * have 11), so the tel: link won't connect until the client confirms it.
 */
export const business: Business = {
   name: 'Highland Wheelhouse',
   tagline: 'Bike hire, sales and servicing at the trailhead',
   address: {
      street: 'Unit 2, Wilderness Forest',
      locality: 'Fort Coe',
      region: 'Highlands',
      country: 'Scotland',
      postcode: 'HH99 HW5',
   },
   phone: {
      display: '01999721 724 522',
      href: 'tel:+441999721724522',
      international: '+44 1999721724522',
   },
   email: 'hello@highlandwheelhouse.co.uk',
   hours: [
      {
         label: 'Monday to Friday',
         shortLabel: 'Mon to Fri',
         days: [1, 2, 3, 4, 5],
         schemaDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
         opens: '09:30',
         closes: '18:00',
      },
      {
         label: 'Saturday and Sunday',
         shortLabel: 'Sat and Sun',
         days: [6, 0],
         schemaDays: ['Saturday', 'Sunday'],
         opens: '09:00',
         closes: '18:00',
      },
   ],
   bikeBrands: ['Trek', 'Orange', 'Genesis', 'Santa Cruz'],
   clothingBrands: ['Gore Bike Wear', 'Endura', 'Shimano', 'Hope', 'Bontrager'],
   // The address is fictional, so the map shows a real Highland trail centre.
   mapStandIn: {
      name: 'Nevis Range',
      description: 'a real mountain bike trail centre in Leanachan Forest, near Fort William',
      lat: 56.8522,
      lng: -4.9988,
      source: 'OpenStreetMap node 418063293 (Nevis Range Mountain Resort)',
   },
};

/** The address on one line, e.g. for the hero and the footer. */
export function formatAddress(separator = ', '): string {
   const { street, locality, region, country, postcode } = business.address;
   return [street, locality, region, country, postcode].join(separator);
}
