'use client';

import Link from 'next/link';
import { useState, useSyncExternalStore } from 'react';
import { hireDurations, hirePrices, hireRules } from '@/data/prices';
import type { HireBikeId, HireDurationId } from '@/types/content';
import { FORMSPREE_ENDPOINT } from '@/lib/formspree';
import { formatPrice } from '@/lib/format';
import {
   MAX_MESSAGE_LENGTH,
   checkEmail,
   checkHireDate,
   checkMaxLength,
   checkPhone,
   checkRequired,
   checkWholeNumber,
   readText,
   ukDate,
   type FieldErrors,
} from '@/lib/validation';
import { ErrorSummary } from './ErrorSummary';
import { Field, FieldError } from './Field';
import { StatusMessage } from './StatusMessage';
import { useFormspreeForm } from './useFormspreeForm';
import styles from './Form.module.css';

const FORM_ID = 'booking';
const MAX_BIKES = 10;
/** How far ahead a hire can be requested */
const MAX_DAYS_AHEAD = 180;

type BookingField = 'name' | 'email' | 'phone' | 'date' | 'bike' | 'duration' | 'bikes' | 'notes' | 'rules';
const FIELD_ORDER: BookingField[] = ['name', 'email', 'phone', 'date', 'bike', 'duration', 'bikes', 'notes', 'rules'];

/** Field ids used by the error summary links. Radio groups link to their first option. */
function fieldId(field: BookingField): string {
   if (field === 'duration') return `${FORM_ID}-duration-${hireDurations[0]?.id}`;
   return `${FORM_ID}-${field}`;
}

/** Checks every booking field and returns the problems found. */
export function validateBooking(data: FormData): FieldErrors<BookingField> {
   const notes = readText(data, 'notes');
   const errors: FieldErrors<BookingField> = {
      name:
         checkRequired(readText(data, 'name'), 'Enter your name.') ??
         checkMaxLength(readText(data, 'name'), 100, 'Your name'),
      email: checkEmail(readText(data, 'email')),
      phone: checkPhone(readText(data, 'phone'), true),
      date: checkHireDate(readText(data, 'hire_date'), ukDate(0), ukDate(MAX_DAYS_AHEAD)),
      bike: hirePrices.some((item) => item.bike === readText(data, 'bike'))
         ? undefined
         : 'Choose the type of bike you want to hire.',
      duration: hireDurations.some((item) => item.label === readText(data, 'duration'))
         ? undefined
         : 'Choose how long you want the bikes for.',
      bikes: checkWholeNumber(readText(data, 'number_of_bikes'), 1, MAX_BIKES, 'Number of bikes'),
      notes: checkMaxLength(notes, MAX_MESSAGE_LENGTH, 'Your notes'),
      rules: data.get('agree_hire_rules') ? undefined : 'Confirm that you’ve read the hire rules.',
   };
   return Object.fromEntries(Object.entries(errors).filter(([, value]) => value)) as FieldErrors<BookingField>;
}

/**
 * First and last dates a hire can be requested for, as "YYYY-MM-DD|YYYY-MM-DD".
 * Read only in the browser: the built HTML has no "today". A string keeps
 * the snapshot comparable, so React doesn't re-render for nothing.
 */
function useHireDateRange(): { first?: string; last?: string } {
   const range = useSyncExternalStore(
      () => () => {},
      () => `${ukDate(0)}|${ukDate(MAX_DAYS_AHEAD)}`,
      () => '',
   );
   const [first, last] = range ? range.split('|') : [];
   return { first, last };
}

/**
 * Hire booking request on the Bike hire page. It shows a price estimate
 * as the visitor chooses, and sends the request to the shop through
 * Formspree. Nothing is paid online: the shop confirms by email.
 */
export function HireBookingForm() {
   const { hydrated, errors, status, summaryRef, statusRef, handleChange, handleSubmit } = useFormspreeForm(
      validateBooking,
      'Thanks, your booking request has been sent. We’ll email you to confirm the bikes are free. Your booking isn’t confirmed until then.',
   );
   const dateRange = useHireDateRange();

   // Choices that feed the price estimate
   const [bikeId, setBikeId] = useState<HireBikeId>('adult-hardtail');
   const [durationId, setDurationId] = useState<HireDurationId>('half-day');
   const [count, setCount] = useState('1');

   const bike = hirePrices.find((item) => item.id === bikeId);
   const duration = hireDurations.find((item) => item.id === durationId);
   const bikesWanted = Number(count);
   const validCount = Number.isInteger(bikesWanted) && bikesWanted >= 1 && bikesWanted <= MAX_BIKES;
   const estimate = bike && validCount ? bike.prices[durationId] * bikesWanted : null;

   const summaryErrors = FIELD_ORDER.filter((field) => errors[field]).map(
      (field) => [fieldId(field), errors[field]!] as [string, string],
   );

   return (
      <form
         id={`${FORM_ID}-form`}
         className={styles.form}
         action={FORMSPREE_ENDPOINT}
         method="POST"
         noValidate={hydrated}
         onSubmit={handleSubmit}
         onChange={handleChange}
      >
         <ErrorSummary formId={FORM_ID} errors={summaryErrors} summaryRef={summaryRef} />

         <input type="hidden" name="_subject" value="New bike hire request from the website" />
         <div className={styles.trap} aria-hidden="true">
            <label htmlFor={`${FORM_ID}-gotcha`}>Leave this field empty</label>
            <input id={`${FORM_ID}-gotcha`} type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
         </div>

         <div className={styles.row}>
            <Field id={`${FORM_ID}-name`} label="Your name" error={errors.name}>
               {(control) => <input {...control} name="name" type="text" autoComplete="name" required maxLength={100} />}
            </Field>
            <Field id={`${FORM_ID}-email`} label="Email address" error={errors.email}>
               {(control) => (
                  <input {...control} name="email" type="email" autoComplete="email" spellCheck={false} required />
               )}
            </Field>
         </div>

         <div className={styles.row}>
            <Field
               id={`${FORM_ID}-phone`}
               label="Phone number"
               hint="So we can reach you on the day."
               error={errors.phone}
            >
               {(control) => <input {...control} name="phone" type="tel" autoComplete="tel" required />}
            </Field>
            <Field
               id={`${FORM_ID}-date`}
               label="Hire date"
               hint="Up to 6 months ahead."
               error={errors.date}
            >
               {(control) => <input {...control} name="hire_date" type="date" required min={dateRange.first} max={dateRange.last} />}
            </Field>
         </div>

         <div className={styles.row}>
            <Field id={`${FORM_ID}-bike`} label="Type of bike" error={errors.bike}>
               {(control) => (
                  // Not `required`: a bike is always chosen, and HTML only allows required on a select with an empty first option
                  <select
                     {...control}
                     name="bike"
                     value={bike?.bike}
                     onChange={(event) => {
                        const chosen = hirePrices.find((item) => item.bike === event.target.value);
                        if (chosen) setBikeId(chosen.id);
                     }}
                  >
                     {hirePrices.map((item) => (
                        <option key={item.id} value={item.bike}>
                           {item.bike} (from {formatPrice(item.prices['half-day'])})
                        </option>
                     ))}
                  </select>
               )}
            </Field>
            <Field
               id={`${FORM_ID}-bikes`}
               label="Number of bikes"
               hint={`1 to ${MAX_BIKES}. For more, call us.`}
               error={errors.bikes}
            >
               {(control) => (
                  <input
                     {...control}
                     name="number_of_bikes"
                     type="number"
                     inputMode="numeric"
                     min={1}
                     max={MAX_BIKES}
                     step={1}
                     required
                     value={count}
                     onChange={(event) => setCount(event.target.value)}
                  />
               )}
            </Field>
         </div>

         <fieldset aria-describedby={errors.duration ? `${FORM_ID}-duration-error` : undefined}>
            <legend className={styles.legend}>How long for?</legend>
            {errors.duration && <FieldError id={`${FORM_ID}-duration-error`} message={errors.duration} />}
            <div className={styles.choices}>
               {hireDurations.map((item) => (
                  <label key={item.id} className={`${styles.choice} ${styles.choiceCard}`} htmlFor={`${FORM_ID}-duration-${item.id}`}>
                     <input
                        id={`${FORM_ID}-duration-${item.id}`}
                        type="radio"
                        name="duration"
                        value={item.label}
                        required
                        checked={durationId === item.id}
                        onChange={() => setDurationId(item.id)}
                     />
                     <span>
                        <strong>{item.label}</strong>
                        {bike && <span className={styles.hint}> {formatPrice(bike.prices[item.id])} per bike</span>}
                     </span>
                  </label>
               ))}
            </div>
         </fieldset>

         <Field
            id={`${FORM_ID}-notes`}
            label="Anything else we should know?"
            hint="For example, riders’ heights so we can pick the right frame sizes."
            error={errors.notes}
            optional
         >
            {(control) => <textarea {...control} name="notes" rows={4} maxLength={MAX_MESSAGE_LENGTH} />}
         </Field>

         <div className={styles.field}>
            {errors.rules && <FieldError id={`${FORM_ID}-rules-error`} message={errors.rules} />}
            <label className={styles.choice} htmlFor={`${FORM_ID}-rules`}>
               <input
                  id={`${FORM_ID}-rules`}
                  type="checkbox"
                  name="agree_hire_rules"
                  value="yes"
                  required
                  aria-describedby={`${FORM_ID}-rules-list${errors.rules ? ` ${FORM_ID}-rules-error` : ''}`}
                  aria-invalid={errors.rules ? true : undefined}
               />
               <span>I’ve read the hire rules:</span>
            </label>
            <ul id={`${FORM_ID}-rules-list`} className={`check-list ${styles.hint}`}>
               {hireRules.map((rule) => (
                  <li key={rule}>{rule}</li>
               ))}
            </ul>
         </div>

         {/* Live estimate: read out when it changes, but never sent as a price */}
         <output className="note" htmlFor={`${FORM_ID}-bike ${FORM_ID}-bikes`} aria-live="polite">
            {estimate !== null && duration && bike ? (
               <>
                  <strong>Estimated cost: {formatPrice(estimate)}</strong> for {bikesWanted} × {bike.bike},{' '}
                  {duration.label.toLowerCase()}. Nothing is paid online. We’ll confirm the price when we confirm
                  your booking.
               </>
            ) : (
               <>Choose a bike, a hire length and from 1 to {MAX_BIKES} bikes to see an estimate.</>
            )}
         </output>

         <p className={styles.footnote}>
            We only use your details to manage your booking. See our{' '}
            <Link href="/privacy-policy/">privacy policy</Link>.
         </p>

         <div>
            <button type="submit" className="button button-primary" disabled={status.kind === 'sending'}>
               Send booking request
            </button>
         </div>

         <StatusMessage status={status} statusRef={statusRef} />
      </form>
   );
}
