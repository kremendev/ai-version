'use client';

import { useSyncExternalStore } from 'react';
import { getOpenStatus } from '@/lib/opening-hours';
import styles from './OpenStatus.module.css';

/** Re-checks the time once a minute so the status stays right on a page left open. */
function subscribe(onChange: () => void) {
   const timer = window.setInterval(onChange, 60_000);
   return () => window.clearInterval(timer);
}

/** The status line for this minute (a string, so React can compare snapshots). */
function getSnapshot(): string {
   const { isOpen, message } = getOpenStatus();
   return `${isOpen ? 'open' : 'closed'}|${message}`;
}

/** The built HTML can't know the time, so nothing is shown until the page loads in the browser. */
function getServerSnapshot(): string {
   return '';
}

/**
 * "Open now, closes at 18:00" style status, worked out in UK time.
 * The space for it is kept in CSS so the page doesn't jump when it appears.
 */
export function OpenStatus({ onDark = false }: { onDark?: boolean }) {
   const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
   const [state, message] = snapshot.split('|');

   return (
      <p className={`${styles.status} ${onDark ? styles.onDark : ''}`} data-state={state || undefined}>
         {message && (
            <>
               <span className={styles.dot} aria-hidden="true" />
               {message}
            </>
         )}
      </p>
   );
}
