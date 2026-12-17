import type { RefObject } from 'react';
import type { FormStatus } from './useFormspreeForm';
import styles from './Form.module.css';

/** Text shown for each status; "idle" shows nothing. */
function textFor(status: FormStatus): string {
   if (status.kind === 'sending') return 'Sending…';
   if (status.kind === 'sent' || status.kind === 'failed') return status.message;
   return '';
}

/**
 * Live message under a form: "Sending…", then thanks or what went wrong.
 * role="status" makes screen readers announce it without moving focus;
 * the form also moves focus here once sending has finished.
 */
export function StatusMessage({ status, statusRef }: { status: FormStatus; statusRef: RefObject<HTMLDivElement | null> }) {
   return (
      <div ref={statusRef} className={styles.status} data-kind={status.kind} role="status" tabIndex={-1}>
         {textFor(status)}
      </div>
   );
}
