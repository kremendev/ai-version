import Link from 'next/link';
import { business } from '@/data/business';
import { directionsUrl } from '@/lib/map-links';
import styles from './MobileActionBar.module.css';

/**
 * Bar fixed to the bottom of the screen on phones, in easy reach of the
 * thumb: call the shop, get directions, or book a bike. Hidden on wider
 * screens, where the header already shows these.
 */
export function MobileActionBar() {
   return (
      <nav className={styles.bar} aria-label="Quick actions">
         <a className={styles.action} href={business.phone.href}>
            <PhoneIcon />
            Call
         </a>
         <a className={styles.action} href={directionsUrl()}>
            <PinIcon />
            Directions
         </a>
         <Link className={`${styles.action} ${styles.primary}`} href="/bike-hire/#booking">
            <BikeIcon />
            Book
         </Link>
      </nav>
   );
}

/** Phone handset icon (decorative: the link text says "Call"). */
function PhoneIcon() {
   return (
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
         <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
      </svg>
   );
}

/** Map pin icon (decorative). */
function PinIcon() {
   return (
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
         <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
         <circle cx="12" cy="10" r="3" />
      </svg>
   );
}

/** Bicycle icon (decorative). */
function BikeIcon() {
   return (
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
         <circle cx="5.5" cy="17.5" r="3.5" />
         <circle cx="18.5" cy="17.5" r="3.5" />
         <path d="M15 6h2l3 11.5M5.5 17.5 9 10h7l-4 7.5H5.5M9 10 7.5 6.5H6" />
      </svg>
   );
}
