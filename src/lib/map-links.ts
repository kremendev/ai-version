import { business } from '@/data/business';

const { lat, lng } = business.mapStandIn;

/**
 * OpenStreetMap route planner with the stand-in location as the end point.
 * The visitor types or allows their own start point there.
 */
export function directionsUrl(): string {
   return `https://www.openstreetmap.org/directions?route=%3B${lat}%2C${lng}`;
}

/** The stand-in location on the full OpenStreetMap site. */
export function viewOnMapUrl(): string {
   return `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=15/${lat}/${lng}`;
}
