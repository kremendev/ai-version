import { business } from '@/data/business';
import styles from './HoursList.module.css';

/** Opening hours as a description list: day range, then times. */
export function HoursList({ onDark = false }: { onDark?: boolean }) {
   return (
      <dl className={`${styles.list} ${onDark ? styles.onDark : ''}`}>
         {business.hours.map((line) => (
            <div key={line.label} className={styles.row}>
               <dt>{line.label}</dt>
               <dd>
                  <time>{line.opens}</time> to <time>{line.closes}</time>
               </dd>
            </div>
         ))}
      </dl>
   );
}
