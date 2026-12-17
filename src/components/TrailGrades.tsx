import { trails } from '@/data/trails';
import styles from './TrailGrades.module.css';

/**
 * The trail grades as cards: grade name and difficulty in words (never
 * colour alone), what the trail is like, who it suits and which hire bike
 * to take.
 */
export function TrailGrades() {
   return (
      <ul className={styles.list}>
         {trails.map((trail) => (
            <li key={trail.id} id={`trail-${trail.id}`} className={styles.card}>
               <div className={styles.head}>
                  <span className={styles.marker} style={{ background: trail.colour }} aria-hidden="true" />
                  <h3 className={styles.name}>{trail.name}</h3>
                  <span className="badge">{trail.difficulty}</span>
               </div>
               <p>{trail.description}</p>
               <dl className={styles.facts}>
                  <div>
                     <dt>Good for</dt>
                     <dd>{trail.goodFor}</dd>
                  </div>
                  <div>
                     <dt>Hire bike</dt>
                     <dd>{trail.hireBike}</dd>
                  </div>
               </dl>
            </li>
         ))}
      </ul>
   );
}
