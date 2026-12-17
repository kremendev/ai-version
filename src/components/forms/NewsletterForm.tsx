'use client';

import Link from 'next/link';
import { useRef, useState, type FormEvent } from 'react';
import {
   MAILCHIMP_ACTION_URL,
   MAILCHIMP_BOT_FIELD,
   MAILCHIMP_CONSENT_FIELD,
   isMailchimpConfigured,
} from '@/lib/mailchimp';
import { checkEmail, readText } from '@/lib/validation';
import { useIsHydrated } from './useFormspreeForm';
import { FieldError } from './Field';
import formStyles from './Form.module.css';
import styles from './NewsletterForm.module.css';

const FORM_ID = 'newsletter';

/**
 * Newsletter sign-up, sent to Mailchimp (not Formspree). Signing up needs
 * the visitor's clear consent, so the checkbox is required and links to
 * the privacy policy. Mailchimp's confirmation page opens in a new tab.
 */
export function NewsletterForm() {
   const hydrated = useIsHydrated();
   const [errors, setErrors] = useState<{ email?: string; consent?: string }>({});
   const [message, setMessage] = useState<{ kind: 'sent' | 'failed'; text: string } | null>(null);
   const emailRef = useRef<HTMLInputElement>(null);
   const consentRef = useRef<HTMLInputElement>(null);

   /** Checks the email and consent; lets the browser post to Mailchimp only if both are fine. */
   function handleSubmit(event: FormEvent<HTMLFormElement>) {
      const data = new FormData(event.currentTarget);
      const found = {
         email: checkEmail(readText(data, 'EMAIL')),
         consent: data.get(MAILCHIMP_CONSENT_FIELD) ? undefined : 'Tick the box to agree to get our emails.',
      };
      setErrors(found);

      if (found.email || found.consent) {
         event.preventDefault();
         setMessage(null);
         (found.email ? emailRef : consentRef).current?.focus();
         return;
      }
      if (!isMailchimpConfigured()) {
         event.preventDefault();
         setMessage({ kind: 'failed', text: 'The newsletter isn’t connected yet, so you haven’t been signed up.' });
         return;
      }
      // Valid: the browser now posts the form to Mailchimp in a new tab
      setMessage({ kind: 'sent', text: 'Mailchimp has opened in a new tab. Follow the steps there to finish signing up.' });
   }

   return (
      <form
         id={`${FORM_ID}-form`}
         className={styles.form}
         action={MAILCHIMP_ACTION_URL}
         method="POST"
         target="_blank"
         noValidate={hydrated}
         onSubmit={handleSubmit}
      >
         <div className={styles.field}>
            <label htmlFor={`${FORM_ID}-email`} className={styles.label}>
               Email address
            </label>
            {errors.email && <FieldError id={`${FORM_ID}-email-error`} message={errors.email} />}
            <input
               ref={emailRef}
               id={`${FORM_ID}-email`}
               className={formStyles.control}
               type="email"
               name="EMAIL"
               autoComplete="email"
               spellCheck={false}
               required
               aria-invalid={errors.email ? true : undefined}
               aria-describedby={errors.email ? `${FORM_ID}-email-error` : undefined}
            />
         </div>

         <div className={styles.field}>
            {errors.consent && <FieldError id={`${FORM_ID}-consent-error`} message={errors.consent} />}
            <label className={formStyles.choice} htmlFor={`${FORM_ID}-consent`}>
               <input
                  ref={consentRef}
                  id={`${FORM_ID}-consent`}
                  type="checkbox"
                  name={MAILCHIMP_CONSENT_FIELD}
                  value="Y"
                  required
                  aria-invalid={errors.consent ? true : undefined}
                  aria-describedby={errors.consent ? `${FORM_ID}-consent-error` : undefined}
               />
               <span>
                  Yes, email me news and offers from Highland Wheelhouse. I can unsubscribe at any time. Read our{' '}
                  <Link href="/privacy-policy/">privacy policy</Link>.
               </span>
            </label>
         </div>

         {/* After the consent box, so keyboard and screen reader users meet it before the button */}
         <button type="submit" className={`button button-primary ${styles.submit}`}>
            Sign up<span className="visually-hidden"> (opens Mailchimp in a new tab)</span>
         </button>

         {/* Mailchimp's own bot trap: must stay empty */}
         <div className={formStyles.trap} aria-hidden="true">
            <label htmlFor={`${FORM_ID}-bot`}>Leave this field empty</label>
            <input
               id={`${FORM_ID}-bot`}
               type="text"
               name={MAILCHIMP_BOT_FIELD}
               tabIndex={-1}
               defaultValue=""
               autoComplete="off"
            />
         </div>

         <p className={styles.message} role="status" data-kind={message?.kind}>
            {message?.text}
         </p>
      </form>
   );
}
