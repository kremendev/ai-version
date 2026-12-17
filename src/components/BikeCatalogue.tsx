'use client';

import { useState } from 'react';
import type { BikeCategory } from '@/types/content';
import { bikeCategories, bikes, priceBands } from '@/data/bikes';
import { BikeCard } from '@/components/BikeCard';
import styles from './BikeCatalogue.module.css';

type CategoryChoice = BikeCategory | 'all';

/**
 * All bikes on offer, with filters for type and price. The filters are
 * radio buttons, so they work with a keyboard and screen readers, and the
 * "Showing 3 of 6 bikes" line is announced when the results change.
 * With JavaScript off, every bike is shown.
 */
export function BikeCatalogue() {
   const [category, setCategory] = useState<CategoryChoice>('all');
   const [bandId, setBandId] = useState('any');

   const band = priceBands.find((item) => item.id === bandId);
   const visible = bikes.filter((bike) => {
      const typeMatches = category === 'all' || bike.category === category;
      const priceMatches = !band || (bike.price >= band.min && (band.max === null || bike.price <= band.max));
      return typeMatches && priceMatches;
   });

   /** Clears both filters. */
   function showAll() {
      setCategory('all');
      setBandId('any');
   }

   return (
      <>
         {/* A group, not a form: the filters apply at once, so there is nothing to submit */}
         <div className={styles.filters} role="group" aria-label="Filter bikes">
            <fieldset className={styles.group}>
               <legend className={styles.legend}>Type</legend>
               <div className={styles.chips}>
                  {[{ id: 'all' as const, label: 'All types' }, ...bikeCategories].map((option) => (
                     <label key={option.id} className={styles.chip}>
                        <input
                           type="radio"
                           name="type"
                           value={option.id}
                           checked={category === option.id}
                           onChange={() => setCategory(option.id)}
                        />
                        {option.label}
                     </label>
                  ))}
               </div>
            </fieldset>

            <fieldset className={styles.group}>
               <legend className={styles.legend}>Price</legend>
               <div className={styles.chips}>
                  {[{ id: 'any', label: 'Any price' }, ...priceBands].map((option) => (
                     <label key={option.id} className={styles.chip}>
                        <input
                           type="radio"
                           name="price"
                           value={option.id}
                           checked={bandId === option.id}
                           onChange={() => setBandId(option.id)}
                        />
                        {option.label}
                     </label>
                  ))}
               </div>
            </fieldset>
         </div>

         <p className={styles.count} role="status">
            Showing {visible.length} of {bikes.length} bikes
         </p>

         {visible.length > 0 ? (
            <ul className={styles.grid}>
               {visible.map((bike) => (
                  <li key={bike.id}>
                     <BikeCard bike={bike} headingLevel={2} showSpecs />
                  </li>
               ))}
            </ul>
         ) : (
            <div className={styles.empty}>
               <p>No bikes match both filters.</p>
               <button type="button" className="button button-outline" onClick={showAll}>
                  Show all bikes
               </button>
            </div>
         )}
      </>
   );
}
