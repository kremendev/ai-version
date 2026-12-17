import type { Metadata } from 'next';
import Link from 'next/link';
import { business } from '@/data/business';
import { images } from '@/data/images';
import { serviceIncludes, servicePrices } from '@/data/prices';
import { formatPrice } from '@/lib/format';
import { PageHero } from '@/components/PageHero';
import { Picture } from '@/components/Picture';

export const metadata: Metadata = {
   title: 'Bike servicing',
   description: `${servicePrices.map((service) => `${service.name} ${formatPrice(service.price)}`).join(', ')}. Every service includes a free bike health check and aftercare advice.`,
   alternates: { canonical: '/servicing/' },
};

/** Servicing page: the three services and their prices, what's included, and how to book. */
export default function ServicingPage() {
   return (
      <>
         <PageHero eyebrow="Workshop" title="Bike servicing">
            <p>Gears slipping or brakes feeling soft? Bring your bike in and we’ll sort it.</p>
         </PageHero>

         <section className="container section-tight split" aria-labelledby="services-title">
            <div className="stack">
               <h2 id="services-title" className="visually-hidden">
                  Services and prices
               </h2>
               <table className="data-table">
                  <caption>Service prices</caption>
                  <thead>
                     <tr>
                        <th scope="col">Service</th>
                        <th scope="col">Price</th>
                     </tr>
                  </thead>
                  <tbody>
                     {servicePrices.map((service) => (
                        <tr key={service.id}>
                           <th scope="row">{service.name}</th>
                           <td className="price-cell">{formatPrice(service.price)}</td>
                        </tr>
                     ))}
                  </tbody>
               </table>

               <div className="note stack">
                  <h3>Included with every service</h3>
                  <ul className="check-list">
                     {serviceIncludes.map((item) => (
                        <li key={item}>{item}</li>
                     ))}
                  </ul>
               </div>
            </div>
            <Picture {...images.servicingCassette} className="rounded-photo" />
         </section>

         <section className="section section-dark" aria-labelledby="book-service-title">
            <div className="container stack">
               <h2 id="book-service-title">Book a service</h2>
               <p className="lead">
                  Call us on <a href={business.phone.href}>{business.phone.display}</a>, email{' '}
                  <a href={`mailto:${business.email}`}>{business.email}</a>, or send us a message.
               </p>
               <div className="button-row">
                  <Link className="button button-primary" href="/contact/?topic=servicing">
                     Send a servicing enquiry
                  </Link>
               </div>
            </div>
         </section>
      </>
   );
}
