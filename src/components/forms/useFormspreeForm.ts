'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import { sendToFormspree } from '@/lib/formspree';
import type { FieldErrors } from '@/lib/validation';

/** Where a form is up to after the visitor presses Send. */
export type FormStatus =
   | { kind: 'idle' }
   | { kind: 'sending' }
   | { kind: 'sent'; message: string }
   | { kind: 'failed'; message: string };

/** No-op subscription: the "has the page loaded in a browser" value never changes. */
const subscribeNever = () => () => {};

/**
 * false in the built HTML and during hydration, true once React runs in
 * the browser. Used to turn off the browser's own validation only when our
 * TypeScript checks are ready to take over.
 */
export function useIsHydrated(): boolean {
   return useSyncExternalStore(
      subscribeNever,
      () => true,
      () => false,
   );
}

/**
 * Shared logic for the Formspree forms.
 *
 * - Without JavaScript the form posts straight to Formspree, and the
 *   browser checks the required/type/min attributes.
 * - With JavaScript, `validate` runs first. Errors show in an error summary
 *   (which takes focus) and next to each field, and they update as the
 *   visitor fixes them. A valid form is sent with fetch, with no page reload.
 */
export function useFormspreeForm<Field extends string>(
   validate: (data: FormData) => FieldErrors<Field>,
   successMessage: string,
) {
   const hydrated = useIsHydrated();
   const [errors, setErrors] = useState<FieldErrors<Field>>({});
   const [hasTried, setHasTried] = useState(false);
   const [status, setStatus] = useState<FormStatus>({ kind: 'idle' });
   const [focusRequest, setFocusRequest] = useState<{ target: 'summary' | 'status'; count: number }>({
      target: 'summary',
      count: 0,
   });
   const summaryRef = useRef<HTMLDivElement>(null);
   const statusRef = useRef<HTMLDivElement>(null);

   // Move focus after React has drawn the summary or status message
   useEffect(() => {
      if (focusRequest.count === 0) return;
      const target = focusRequest.target === 'summary' ? summaryRef.current : statusRef.current;
      target?.focus();
   }, [focusRequest]);

   /** Asks for focus to move to the summary or the status once they render. */
   function requestFocus(target: 'summary' | 'status') {
      setFocusRequest((previous) => ({ target, count: previous.count + 1 }));
   }

   /** After the first failed try, re-checks the form as the visitor types. */
   function handleChange(event: FormEvent<HTMLFormElement>) {
      if (hasTried) setErrors(validate(new FormData(event.currentTarget)));
   }

   /** Validates, then sends the form to Formspree. */
   async function handleSubmit(event: FormEvent<HTMLFormElement>) {
      event.preventDefault();
      const form = event.currentTarget;
      const found = validate(new FormData(form));
      setErrors(found);
      setHasTried(true);

      if (Object.keys(found).length > 0) {
         setStatus({ kind: 'idle' });
         requestFocus('summary');
         return;
      }

      setStatus({ kind: 'sending' });
      const result = await sendToFormspree(form);
      if (result.ok) {
         form.reset();
         setHasTried(false);
         setStatus({ kind: 'sent', message: successMessage });
      } else {
         setStatus({ kind: 'failed', message: result.message });
      }
      requestFocus('status');
   }

   return { hydrated, errors, status, summaryRef, statusRef, handleChange, handleSubmit };
}
