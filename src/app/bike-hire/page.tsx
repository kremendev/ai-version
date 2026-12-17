import type { Metadata } from 'next';
import { hireDurations, hirePrices, hireRules, lowestHirePrice } from '@/data/prices';
import { images } from '@/data/images';
import { formatPrice } from '@/lib/format';
import { HireBookingForm } from '@/components/forms/HireBookingForm';
import { PageHero } from '@/components/PageHero';
import { Picture } from '@/components/Picture';

export const metadata: Metadata = {
   title: 'Bike hire',
   description: `Hire an adult hardtail, road bike or junior hardtail from ${formatPrice(lowestHirePrice)} for 4 hours. See prices and hire rules, and send a booking request.`,
   alternates: { canonical: '/bike-hire/' },
};

/** Bike hire page: price table, hire rules and the booking request form. */
export default function BikeHirePage() {
   return (
      <>
         <PageHero eyebrow="Bike hire" title="Hire a bike for the day">
            <p>
               Mountain bikes, road bikes and junior bikes, from {formatPrice(lowestHirePrice)} for 4 hours. Hire
               from the shop and ride straight onto the trails.
            </p>
         </PageHero>

         <section className="container section-tight split" aria-labelledby="prices-title">
            <div className="stack">
               <h2 id="prices-title" className="visually-hidden">
                  Prices and rules
               </h2>
               <table className="data-table">
                  <caption>Hire prices per bike</caption>
                  <thead>
                     <tr>
                        <th scope="col">Bike</th>
                        {hireDurations.map((duration) => (
                           <th key={duration.id} scope="col">
                              {duration.label}
                           </th>
                        ))}
                     </tr>
                  </thead>
                  <tbody>
                     {hirePrices.map((item) => (
                        <tr key={item.id}>
                           <th scope="row">{item.bike}</th>
                           {hireDurations.map((duration) => (
                              <td key={duration.id} className="price-cell">
                                 {formatPrice(item.prices[duration.id])}
                              </td>
                           ))}
                        </tr>
                     ))}
                  </tbody>
               </table>

               <div className="note stack">
                  <h3>Before you ride</h3>
                  <ul className="check-list">
                     {hireRules.map((rule) => (
                        <li key={rule}>{rule}</li>
                     ))}
                  </ul>
               </div>
            </div>
            <Picture {...images.hireRiders} className="rounded-photo" />
         </section>

         <section id="booking" className="section section-sand" aria-labelledby="booking-title">
            <div className="container">
               <div className="section-head">
                  <p className="eyebrow">Booking request</p>
                  <h2 id="booking-title">Ask for your bikes</h2>
                  <p>
                     Send this form and we’ll email you to confirm the bikes are free. Your booking isn’t confirmed
                     until we reply, and nothing is paid online.
                  </p>
               </div>
               <div className="form-panel">
                  <HireBookingForm />
               </div>
            </div>
         </section>
      </>
   );
}
