import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_URL, business, formatAddress } from '@/data/business';
import { bikes } from '@/data/bikes';
import { images } from '@/data/images';
import { hirePrices, lowestHirePrice, lowestServicePrice, servicePrices } from '@/data/prices';
import { formatPrice } from '@/lib/format';
import { BikeCard } from '@/components/BikeCard';
import { HoursList } from '@/components/HoursList';
import { OpenStatus } from '@/components/OpenStatus';
import { Picture } from '@/components/Picture';
import styles from './page.module.css';

export const metadata: Metadata = {
   alternates: { canonical: '/' },
};

/** schema.org BikeStore data, so search engines can show the shop's details. */
function bikeStoreJsonLd() {
   const prices = [...hirePrices.flatMap((item) => Object.values(item.prices)), ...bikes.map((bike) => bike.price)];
   return {
      '@context': 'https://schema.org',
      '@type': 'BikeStore',
      name: business.name,
      description: 'Bike hire, bike servicing and bikes for sale at the trailhead in Wilderness Forest.',
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/images/desktop/hero-forest-trail-1379w.webp`,
      logo: `${SITE_URL}/images/desktop/logo-colour-398w.webp`,
      telephone: business.phone.international.replace(/\s/g, ''),
      email: business.email,
      address: {
         '@type': 'PostalAddress',
         streetAddress: business.address.street,
         addressLocality: business.address.locality,
         addressRegion: business.address.region,
         postalCode: business.address.postcode,
         addressCountry: 'GB',
      },
      openingHoursSpecification: business.hours.map((line) => ({
         '@type': 'OpeningHoursSpecification',
         dayOfWeek: line.schemaDays,
         opens: line.opens,
         closes: line.closes,
      })),
      brand: [...business.bikeBrands, ...business.clothingBrands].map((name) => ({ '@type': 'Brand', name })),
      priceRange: `${formatPrice(Math.min(...prices))} to ${formatPrice(Math.max(...prices))}`,
   };
}

/** Home page: what the shop does, this month's offers, how hire works and how to find it. */
export default function HomePage() {
   const lowestBikePrice = Math.min(...bikes.map((bike) => bike.price));
   // The original site used the Ridgeway photo for its "new bikes" tile
   const tileBike = bikes.find((bike) => bike.id === 'whyte-womens-ridgeway');
   // Three bikes with photos, not repeating the tile photo
   const featuredBikes = bikes.filter((bike) => bike.image && bike !== tileBike).slice(0, 3);

   return (
      <>
         <script
            type="application/ld+json"
            // JSON-LD must be raw JSON; "<" is escaped so the data can never close the script tag
            dangerouslySetInnerHTML={{ __html: JSON.stringify(bikeStoreJsonLd()).replace(/</g, '\\u003c') }}
         />

         {/* Hero */}
         <section className={styles.hero} aria-labelledby="hero-title">
            <div className={`container ${styles.heroGrid}`}>
               <div className={styles.heroText}>
                  <p className="eyebrow">Wilderness Forest, Fort Coe</p>
                  <h1 id="hero-title">Ride the Highlands from our door</h1>
                  <p className="lead">
                     Bike hire, servicing and bikes on offer at the trailhead. The trails start right outside the
                     shop.
                  </p>
                  <div className="button-row">
                     <Link className="button button-primary" href="/bike-hire/#booking">
                        Book a hire bike
                     </Link>
                     <Link className="button button-outline" href="/trails/">
                        Explore the trails
                     </Link>
                  </div>
                  <OpenStatus />
               </div>
               <div className={styles.heroMedia}>
                  <Picture
                     {...images.heroTrail}
                     sizes="(min-width: 1000px) min(50vw, 610px), 100vw"
                     priority
                     className={styles.heroPhoto}
                  />
                  <p className={styles.heroTag}>
                     Hire from <strong>{formatPrice(lowestHirePrice)}</strong>
                  </p>
               </div>
            </div>
         </section>

         {/* What we do: bento grid of the four main pages */}
         <section className="section" aria-labelledby="services-title">
            <div className="container">
               <div className="section-head">
                  <p className="eyebrow">What we do</p>
                  <h2 id="services-title">Everything you need for a day on the trails</h2>
               </div>
               <ul className={styles.bento}>
                  <li className={`${styles.tile} ${styles.tileLarge}`}>
                     <Picture {...images.hireRiders} className={styles.tilePhoto} />
                     <div className={styles.tileBody}>
                        <h3>
                           <Link href="/bike-hire/" className={styles.tileLink}>
                              Bike hire
                           </Link>
                        </h3>
                        <p>
                           Adult and junior hardtails and road bikes, from {formatPrice(lowestHirePrice)} for 4 hours.
                        </p>
                     </div>
                  </li>
                  <li className={styles.tile}>
                     <Picture {...images.servicingCassette} className={styles.tilePhoto} />
                     <div className={styles.tileBody}>
                        <h3>
                           <Link href="/servicing/" className={styles.tileLink}>
                              Servicing
                           </Link>
                        </h3>
                        <p>
                           {servicePrices.length} services from {formatPrice(lowestServicePrice)}, each with a free
                           health check.
                        </p>
                     </div>
                  </li>
                  <li className={styles.tile}>
                     <Picture
                        {...images.trailsSunset}
                        sizes="(min-width: 1000px) 390px, (min-width: 700px) 50vw, 100vw"
                        className={styles.tilePhoto}
                     />
                     <div className={styles.tileBody}>
                        <h3>
                           <Link href="/trails/" className={styles.tileLink}>
                              Trails
                           </Link>
                        </h3>
                        <p>Green to Black, a free-ride area, and Fort Invers nearby.</p>
                     </div>
                  </li>
                  <li className={`${styles.tile} ${styles.tileWide}`}>
                     {tileBike?.image && (
                        <Picture {...tileBike.image} sizes="(min-width: 1000px) 660px, 100vw" className={styles.tilePhoto} />
                     )}
                     <div className={styles.tileBody}>
                        <h3>
                           <Link href="/bikes/" className={styles.tileLink}>
                              Bikes on offer
                           </Link>
                        </h3>
                        <p>
                           {bikes.length} bikes on offer this month, from {formatPrice(lowestBikePrice)}.
                        </p>
                     </div>
                  </li>
               </ul>
            </div>
         </section>

         {/* This month's offers */}
         <section className="section section-sand" aria-labelledby="offers-title">
            <div className="container">
               <div className={styles.headRow}>
                  <div className="section-head">
                     <p className="eyebrow">This month’s offers</p>
                     <h2 id="offers-title">Bikes on offer</h2>
                  </div>
                  <Link className="button button-outline" href="/bikes/">
                     See all {bikes.length} bikes
                  </Link>
               </div>
               <ul className={styles.cards}>
                  {featuredBikes.map((bike) => (
                     <li key={bike.id}>
                        <BikeCard bike={bike} />
                     </li>
                  ))}
               </ul>
            </div>
         </section>

         {/* How hire works */}
         <section className="section" aria-labelledby="steps-title">
            <div className="container">
               <div className="section-head">
                  <p className="eyebrow">Bike hire</p>
                  <h2 id="steps-title">How hire works</h2>
               </div>
               <ol className={styles.steps}>
                  <li>
                     <h3>Send a booking request</h3>
                     <p>Pick a date, a bike and 4 hours or a full day. We’ll email you to confirm.</p>
                  </li>
                  <li>
                     <h3>Bring ID and a credit card</h3>
                     <p>We need photo ID and a credit card for the deposit when you collect the bikes.</p>
                  </li>
                  <li>
                     <h3>Ride, and be back by 5pm</h3>
                     <p>Riders under 16 ride with an adult over 18. Bikes come back by 5pm.</p>
                  </li>
               </ol>
               <Link className="button button-primary" href="/bike-hire/">
                  See hire prices
               </Link>
            </div>
         </section>

         {/* Brands */}
         <section className="section-tight section-sand" aria-labelledby="brands-title">
            <div className={`container ${styles.brands}`}>
               <h2 id="brands-title" className={styles.brandsTitle}>
                  Brands we stock
               </h2>
               <div>
                  <h3 className={styles.brandsLabel}>Bikes</h3>
                  <ul className={styles.brandList}>
                     {business.bikeBrands.map((brand) => (
                        <li key={brand}>{brand}</li>
                     ))}
                  </ul>
               </div>
               <div>
                  <h3 className={styles.brandsLabel}>Clothing and kit</h3>
                  <ul className={styles.brandList}>
                     {business.clothingBrands.map((brand) => (
                        <li key={brand}>{brand}</li>
                     ))}
                  </ul>
               </div>
            </div>
         </section>

         {/* Visit */}
         <section className="section" aria-labelledby="visit-title">
            <div className="container split">
               <Picture
                  {...images.visitRocks}
                  sizes="(min-width: 900px) min(50vw, 600px), 100vw"
                  className="rounded-photo"
               />
               <div className="stack">
                  <p className="eyebrow">Visit us</p>
                  <h2 id="visit-title">Find the shop</h2>
                  <address>{formatAddress(', ')}</address>
                  <HoursList />
                  <p>
                     The Green, Blue, Red and Black trails and the free-ride area all start at the shop, and we’re
                     open 7 days a week.
                  </p>
                  <div className="button-row">
                     <Link className="button button-secondary" href="/contact/">
                        Map and contact details
                     </Link>
                  </div>
               </div>
            </div>
         </section>
      </>
   );
}
