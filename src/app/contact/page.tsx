import type { Metadata } from 'next';
import { business, formatAddress } from '@/data/business';
import { directionsUrl, viewOnMapUrl } from '@/lib/map-links';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { HoursList } from '@/components/HoursList';
import { OpenStatus } from '@/components/OpenStatus';
import { PageHero } from '@/components/PageHero';
import { StandInMap } from '@/components/StandInMap';
import styles from './contact.module.css';

export const metadata: Metadata = {
   title: 'Contact and opening hours',
   description:
      'Find Highland Wheelhouse in Wilderness Forest, Fort Coe. Opening hours, phone, email, a map and an enquiry form.',
   alternates: { canonical: '/contact/' },
};

/** Contact page: details, opening hours, the map and the enquiry form. */
export default function ContactPage() {
   const { mapStandIn } = business;

   return (
      <>
         <PageHero eyebrow="Contact" title="Get in touch">
            <p>Call, email or send us a message. Or just come in: we’re open 7 days a week.</p>
         </PageHero>

         <section className="container section-tight" aria-labelledby="details-title">
            <h2 id="details-title" className="visually-hidden">
               Contact details and opening hours
            </h2>
            <div className={styles.cards}>
               <div className={styles.card}>
                  <h3>Phone</h3>
                  <a className={styles.big} href={business.phone.href}>
                     {business.phone.display}
                  </a>
               </div>
               <div className={styles.card}>
                  <h3>Email</h3>
                  <a className={styles.big} href={`mailto:${business.email}`}>
                     {business.email}
                  </a>
               </div>
               <div className={styles.card}>
                  <h3>Address</h3>
                  <address>{formatAddress(', ')}</address>
               </div>
               <div className={styles.card}>
                  <h3>Opening hours</h3>
                  <OpenStatus />
                  <HoursList />
               </div>
            </div>
         </section>

         <section className="section" aria-labelledby="map-title">
            <div className="container stack">
               <h2 id="map-title">Map</h2>
               <p className="note">
                  The shop’s address is part of a college project and isn’t a real place, so the map shows{' '}
                  {mapStandIn.name}, {mapStandIn.description}, as a stand-in.
               </p>
               <StandInMap />
               <div className="button-row">
                  <a className="button button-secondary" href={directionsUrl()}>
                     Get directions<span className="visually-hidden"> to {mapStandIn.name} on OpenStreetMap</span>
                  </a>
                  <a className="button button-outline" href={viewOnMapUrl()}>
                     Open in OpenStreetMap
                  </a>
               </div>
            </div>
         </section>

         <section className="section section-sand" aria-labelledby="enquiry-title">
            <div className="container">
               <div className="section-head">
                  <p className="eyebrow">Enquiry form</p>
                  <h2 id="enquiry-title">Send us a message</h2>
                  <p>Ask about a bike, a service or hire. We’ll reply by email.</p>
               </div>
               <div className="form-panel">
                  <EnquiryForm />
               </div>
            </div>
         </section>
      </>
   );
}
