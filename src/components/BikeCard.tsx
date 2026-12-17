import Link from 'next/link';
import type { OfferBike } from '@/types/content';
import { asset } from '@/lib/asset';
import { formatPrice } from '@/lib/format';
import { Picture } from '@/components/Picture';
import styles from './BikeCard.module.css';

interface BikeCardProps {
   bike: OfferBike;
   /** h2 on the Bikes page, h3 where the card sits under a section heading */
   headingLevel?: 2 | 3;
   /** Show the full spec list (Bikes page) or just the summary (Home) */
   showSpecs?: boolean;
}

/**
 * One bike on offer: photo, price, summary, specs and whether the specs are
 * confirmed. There's no basket: "Ask about this bike" opens the enquiry
 * form with the bike already filled in.
 */
export function BikeCard({ bike, headingLevel = 3, showSpecs = false }: BikeCardProps) {
   const Heading = headingLevel === 2 ? 'h2' : 'h3';
   const confirmed = bike.specStatus === 'confirmed';

   return (
      <article className={styles.card}>
         <div className={styles.media}>
            {bike.image ? (
               <Picture
                  name={bike.image.name}
                  alt={bike.image.alt}
                  desktop={bike.image.desktop}
                  widths={bike.image.widths}
                  sizes="(min-width: 1100px) 390px, (min-width: 700px) 50vw, 100vw"
                  phone={bike.image.phone}
               />
            ) : (
               // eslint-disable-next-line @next/next/no-img-element -- static SVG placeholder
               <img
                  className={styles.placeholder}
                  src={asset('/images/offer-photo-coming-soon.svg')}
                  alt="Photo coming soon"
                  width={800}
                  height={580}
                  loading="lazy"
               />
            )}
         </div>

         <div className={styles.body}>
            <p className={styles.type}>
               {bike.brand} · {bike.type}
            </p>
            <Heading className={styles.name}>{bike.name}</Heading>
            <p className={styles.price}>
               <span className="visually-hidden">Price: </span>
               {formatPrice(bike.price)}
            </p>
            <p>{bike.summary}</p>

            {showSpecs && bike.specs.length > 0 && (
               <dl className={styles.specs}>
                  {bike.specs.map((spec) => (
                     <div key={spec.label} className={styles.spec}>
                        <dt>{spec.label}</dt>
                        <dd>{spec.value}</dd>
                     </div>
                  ))}
               </dl>
            )}

            {showSpecs && (
               <div className={styles.specStatus}>
                  <span className="badge" data-status={bike.specStatus}>
                     {confirmed ? 'Specs confirmed' : 'Sample specs: to be checked'}
                  </span>
                  <p className="small muted">{bike.specNote}</p>
               </div>
            )}

            <div className={styles.actions}>
               <Link className="button button-secondary" href={`/contact/?bike=${bike.id}`}>
                  Ask about this bike<span className="visually-hidden">: {bike.name}</span>
               </Link>
               {showSpecs && bike.source && (
                  <a className="small" href={bike.source.url}>
                     {bike.source.label}
                  </a>
               )}
            </div>
         </div>
      </article>
   );
}
