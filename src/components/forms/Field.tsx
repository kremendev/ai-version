import type { ReactNode } from 'react';
import styles from './Form.module.css';

/** Props passed to the input, select or textarea inside a Field. */
export interface ControlProps {
   id: string;
   className?: string;
   'aria-describedby'?: string;
   'aria-invalid'?: true;
}

interface FieldProps {
   id: string;
   label: string;
   hint?: string;
   error?: string;
   optional?: boolean;
   /** Renders the control and spreads the given props onto it */
   children: (control: ControlProps) => ReactNode;
}

/**
 * One labelled form field. It links the hint and error text to the control
 * with aria-describedby, and sets aria-invalid when there's an error, so
 * screen readers read them out with the field.
 */
export function Field({ id, label, hint, error, optional = false, children }: FieldProps) {
   const hintId = hint ? `${id}-hint` : undefined;
   const errorId = error ? `${id}-error` : undefined;
   const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

   return (
      <div className={styles.field}>
         <label className={styles.label} htmlFor={id}>
            {label}
            {optional && <span className={styles.optional}> (optional)</span>}
         </label>
         {hint && (
            <p id={hintId} className={styles.hint}>
               {hint}
            </p>
         )}
         {error && <FieldError id={errorId!} message={error} />}
         {children({
            id,
            className: styles.control,
            'aria-describedby': describedBy,
            'aria-invalid': error ? true : undefined,
         })}
      </div>
   );
}

/** Error text shown above a field; "Error:" is read out but not shown. */
export function FieldError({ id, message }: { id: string; message: string }) {
   return (
      <p id={id} className={styles.error}>
         <span className="visually-hidden">Error: </span>
         {message}
      </p>
   );
}
