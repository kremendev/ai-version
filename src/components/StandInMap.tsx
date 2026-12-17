'use client';

import 'leaflet/dist/leaflet.css';
import { useEffect, useRef } from 'react';
import type { Map as LeafletMap } from 'leaflet';
import { business } from '@/data/business';
import styles from './StandInMap.module.css';

const { lat, lng, name } = business.mapStandIn;

/**
 * OpenStreetMap map drawn with Leaflet. It sets no cookies, so the site
 * needs no cookie banner. Leaflet (about 40 KB) only downloads when the map
 * is about to scroll into view. The marker shows a stand-in location
 * because the shop's address is fictional.
 */
export function StandInMap() {
   const containerRef = useRef<HTMLDivElement>(null);

   useEffect(() => {
      const container = containerRef.current;
      if (!container) return;
      let map: LeafletMap | undefined;
      let cancelled = false;

      /** Builds the map: OSM tiles, attribution and one round marker with a label. */
      async function createMap(element: HTMLDivElement) {
         const L = await import('leaflet');
         if (cancelled) return;
         map = L.map(element, { scrollWheelZoom: false }).setView([lat, lng], 13);
         // Text-only credit for Leaflet (the default adds an SVG flag inside the link)
         map.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
         L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
         }).addTo(map);
         // A drawn circle instead of Leaflet's default marker image, so no image paths to fix
         L.circleMarker([lat, lng], {
            radius: 11,
            color: '#1e3a32',
            weight: 3,
            fillColor: '#d48424',
            fillOpacity: 1,
         }).addTo(map);
      }

      // Wait until the map is near the screen before downloading anything
      const observer = new IntersectionObserver(
         (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
               observer.disconnect();
               void createMap(container);
            }
         },
         { rootMargin: '200px' },
      );
      observer.observe(container);

      return () => {
         cancelled = true;
         observer.disconnect();
         map?.remove();
      };
   }, []);

   return (
      <figure className={styles.figure}>
         <div
            ref={containerRef}
            className={styles.map}
            role="region"
            aria-label={`Map showing ${name}, the stand-in location for the shop`}
         />
         {/* Legend under the map, not a label on it, so the text never sits on map tiles */}
         <figcaption className={styles.legend}>
            <span className={styles.key} aria-hidden="true" />
            {name} (stand-in location)
         </figcaption>
      </figure>
   );
}
