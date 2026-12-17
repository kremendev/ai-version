import type { Metadata } from 'next';
import Link from 'next/link';
import { asset } from '@/lib/asset';
import { PageHero } from '@/components/PageHero';
import { TrailGallery } from '@/components/TrailGallery';
import { TrailGrades } from '@/components/TrailGrades';
import styles from './trails.module.css';

export const metadata: Metadata = {
   title: 'Trails',
   description:
      'Green, Blue, Red and Black trails, a free-ride area and Fort Invers nearby. Find the right trail and hire bike for your ride.',
   alternates: { canonical: '/trails/' },
};

/** Trails page: the grades, the trail map and the photo gallery. */
export default function TrailsPage() {
   return (
      <>
         <PageHero eyebrow="Trails" title="Trails for every ride">
            <p>
               From wide, smooth family trails to steep, technical descents. The graded trails and the free-ride area
               all start at the shop.
            </p>
         </PageHero>

         <section className="container section-tight" aria-labelledby="grades-title">
            <h2 id="grades-title" className={styles.heading}>
               Trail grades
            </h2>
            <TrailGrades />
         </section>

         <section className="section" aria-labelledby="map-title">
            <div className="container split split-wide-left">
               <figure className={styles.map}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- static SVG drawing */}
                  <img
                     src={asset('/images/gallery/trail-map.svg')}
                     alt="Drawn trail map of Wilderness Forest: the Green, Blue, Red and Black trails and the free-ride area all start at the shop by the loch"
                     width={1600}
                     height={1000}
                     loading="lazy"
                  />
                  <figcaption className="small muted">Drawn map, not to scale.</figcaption>
               </figure>
               <div className="stack">
                  <h2 id="map-title">Every graded trail starts at the shop</h2>
                  <p>
                     Not sure which trail suits you? Ask in the shop before you set off and we’ll point you to the
                     right one.
                  </p>
                  <div className="button-row">
                     <Link className="button button-primary" href="/bike-hire/#booking">
                        Book a hire bike
                     </Link>
                  </div>
               </div>
            </div>
         </section>

         <section className="section section-sand" aria-labelledby="gallery-heading">
            <div className="container">
               <div className="section-head">
                  <p className="eyebrow">Photo gallery</p>
                  <h2 id="gallery-heading">See the trails</h2>
                  <p>Select a photo to see it full size.</p>
               </div>
               <TrailGallery />
            </div>
         </section>
      </>
   );
}
