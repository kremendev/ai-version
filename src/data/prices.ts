import type { HireDuration, HirePrice, ServicePrice } from '@/types/content';

/** Hire lengths, in the order they appear in tables and forms. */
export const hireDurations: HireDuration[] = [
   { id: 'half-day', label: '4 hours' },
   { id: 'full-day', label: 'Full day' },
];

/** Hire prices in pounds, from the client content. */
export const hirePrices: HirePrice[] = [
   { id: 'adult-hardtail', bike: 'Adult hardtail MTB', prices: { 'half-day': 20, 'full-day': 30 } },
   { id: 'adult-road', bike: 'Adult road bike', prices: { 'half-day': 18, 'full-day': 25 } },
   { id: 'junior-hardtail', bike: 'Junior hardtail', prices: { 'half-day': 18, 'full-day': 25 } },
];

/** What every hirer needs to know before they come (client content). */
export const hireRules: string[] = [
   'Bring photo ID and a credit card for the deposit.',
   'Riders under 16 must ride with an adult over 18.',
   'Bikes go out from opening time and must be back by 5pm.',
];

/** Servicing prices in pounds, from the client content. */
export const servicePrices: ServicePrice[] = [
   { id: 'gear', name: 'Gear service', price: 35 },
   { id: 'brake', name: 'Brake service', price: 30 },
   { id: 'wheel', name: 'Wheel service', price: 30 },
];

/** Included with every service (client content). */
export const serviceIncludes: string[] = ['A free bike health check', 'Free aftercare advice'];

/** Lowest hire price, for "from £18" labels. */
export const lowestHirePrice = Math.min(
   ...hirePrices.flatMap((item) => Object.values(item.prices)),
);

/** Lowest service price, for "from £30" labels. */
export const lowestServicePrice = Math.min(...servicePrices.map((item) => item.price));
