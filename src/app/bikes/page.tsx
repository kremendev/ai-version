import type { Metadata } from 'next';
import Link from 'next/link';
import { bikes } from '@/data/bikes';
import { formatPrice } from '@/lib/format';
import { BikeCatalogue } from '@/components/BikeCatalogue';
import { PageHero } from '@/components/PageHero';

const lowestPrice = Math.min(...bikes.map((bike) => bike.price));

export const metadata: Metadata = {
   title: 'Bikes on offer',
   description: `This month’s offers on Cube, Cannondale, Whyte and Trek bikes, from ${formatPrice(lowestPrice)}. Filter by type and price, then ask us about any bike.`,
   alternates: { canonical: '/bikes/' },
};

/** Bikes page: the offer catalogue. No basket or online payment: visitors ask about a bike instead. */
export default function BikesPage() {
   return (
      <>
         <PageHero eyebrow="This month’s offers" title="Bikes on offer">
            <p>
               {bikes.length} bikes on offer, from {formatPrice(lowestPrice)}. Find one you like and ask us about it:
               we’ll tell you which sizes and colours are in stock.
            </p>
         </PageHero>

         <div className="container">
            {/* Told up front because the photos may not match the real bikes */}
            <p className="note">
               Some photos have been colour-adjusted to match our branding, so the real paint may look different.
               Specs marked “to be checked” are sample text until we confirm them.{' '}
               <Link href="/contact/?topic=bikes">Ask us</Link> about the exact model.
            </p>
         </div>

         <section className="container section-tight" aria-label="Bike catalogue">
            <BikeCatalogue />
         </section>
      </>
   );
}
