import type { RefObject } from 'react';
import styles from './Form.module.css';

interface ErrorSummaryProps {
   /** id of the form, so two forms on one page never share ids */
   formId: string;
   /** Field id → message, in the order the fields appear */
   errors: [fieldId: string, message: string][];
   summaryRef: RefObject<HTMLDivElement | null>;
}

/**
 * List of everything to fix, shown at the top of the form after a failed
 * submit. It takes focus so screen readers announce it, and each item links
 * to its field (the GOV.UK error summary pattern).
 */
export function ErrorSummary({ formId, errors, summaryRef }: ErrorSummaryProps) {
   if (errors.length === 0) return null;

   return (
      <div ref={summaryRef} id={`${formId}-error-summary`} className={styles.summary} tabIndex={-1} role="alert">
         <h2>There is a problem</h2>
         <ul>
            {errors.map(([fieldId, message]) => (
               <li key={fieldId}>
                  <a href={`#${fieldId}`}>{message}</a>
               </li>
            ))}
         </ul>
      </div>
   );
}
