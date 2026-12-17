'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { bikes } from '@/data/bikes';
import { FORMSPREE_ENDPOINT } from '@/lib/formspree';
import {
   MAX_MESSAGE_LENGTH,
   checkEmail,
   checkMaxLength,
   checkPhone,
   checkRequired,
   readText,
   type FieldErrors,
} from '@/lib/validation';
import { ErrorSummary } from './ErrorSummary';
import { Field } from './Field';
import { StatusMessage } from './StatusMessage';
import { useFormspreeForm } from './useFormspreeForm';
import styles from './Form.module.css';

const FORM_ID = 'enquiry';

/** Fields in the order they appear, so the error summary lists them in that order. */
type EnquiryField = 'name' | 'email' | 'phone' | 'topic' | 'message';
const FIELD_ORDER: EnquiryField[] = ['name', 'email', 'phone', 'topic', 'message'];

const TOPICS = [
   { value: 'General question', label: 'General question' },
   { value: 'Bikes on offer', label: 'A bike on offer' },
   { value: 'Servicing', label: 'Servicing' },
   { value: 'Bike hire', label: 'Bike hire' },
];

/** Topic picked when a link opens the form with ?topic=… */
const TOPIC_FROM_LINK: Record<string, string> = {
   bikes: 'Bikes on offer',
   servicing: 'Servicing',
   hire: 'Bike hire',
};

/** Checks every enquiry field and returns the problems found. */
export function validateEnquiry(data: FormData): FieldErrors<EnquiryField> {
   const message = readText(data, 'message');
   const errors: FieldErrors<EnquiryField> = {
      name:
         checkRequired(readText(data, 'name'), 'Enter your name.') ??
         checkMaxLength(readText(data, 'name'), 100, 'Your name'),
      email: checkEmail(readText(data, 'email')),
      phone: checkPhone(readText(data, 'phone'), false),
      topic: checkRequired(readText(data, 'topic'), 'Choose what your enquiry is about.'),
      message:
         checkRequired(message, 'Enter your message.') ??
         checkMaxLength(message, MAX_MESSAGE_LENGTH, 'Your message'),
   };
   // Keep only the fields that have a problem
   return Object.fromEntries(Object.entries(errors).filter(([, value]) => value)) as FieldErrors<EnquiryField>;
}

/**
 * Enquiry form on the Contact page, sent to the shop through Formspree.
 * Links like /contact/?bike=cube-kid-240 or ?topic=servicing fill in the
 * topic (and the message, for a bike) to save the visitor typing.
 */
export function EnquiryForm() {
   const { hydrated, errors, status, summaryRef, statusRef, handleChange, handleSubmit } = useFormspreeForm(
      validateEnquiry,
      'Thanks, your message has been sent. We’ll reply by email, usually within one working day.',
   );
   const topicRef = useRef<HTMLSelectElement>(null);
   const messageRef = useRef<HTMLTextAreaElement>(null);

   // Fill in the topic and message from the link the visitor followed
   useEffect(() => {
      const params = new URLSearchParams(window.location.search);
      const bike = bikes.find((item) => item.id === params.get('bike'));
      const topic = bike ? 'Bikes on offer' : TOPIC_FROM_LINK[params.get('topic') ?? ''];
      if (topic && topicRef.current) topicRef.current.value = topic;
      if (bike && messageRef.current && messageRef.current.value === '') {
         messageRef.current.value = `I’d like to ask about the ${bike.name}.`;
      }
   }, []);

   const summaryErrors = FIELD_ORDER.filter((field) => errors[field]).map(
      (field) => [`${FORM_ID}-${field}`, errors[field]!] as [string, string],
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

         <input type="hidden" name="_subject" value="New enquiry from the website" />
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
               hint="Only if you’d like us to call you back."
               error={errors.phone}
               optional
            >
               {(control) => <input {...control} name="phone" type="tel" autoComplete="tel" />}
            </Field>
            <Field id={`${FORM_ID}-topic`} label="What is it about?" error={errors.topic}>
               {(control) => (
                  // Not `required`: a topic is always chosen, and HTML only allows required on a select with an empty first option
                  <select {...control} ref={topicRef} name="topic" defaultValue="General question">
                     {TOPICS.map((topic) => (
                        <option key={topic.value} value={topic.value}>
                           {topic.label}
                        </option>
                     ))}
                  </select>
               )}
            </Field>
         </div>

         <Field
            id={`${FORM_ID}-message`}
            label="Your message"
            hint={`Up to ${MAX_MESSAGE_LENGTH.toLocaleString('en-GB')} characters.`}
            error={errors.message}
         >
            {(control) => (
               <textarea {...control} ref={messageRef} name="message" rows={6} required maxLength={MAX_MESSAGE_LENGTH} />
            )}
         </Field>

         <p className={styles.footnote}>
            We only use your details to reply to you. See our <Link href="/privacy-policy/">privacy policy</Link>.
         </p>

         <div>
            <button type="submit" className="button button-secondary" disabled={status.kind === 'sending'}>
               Send message
            </button>
         </div>

         <StatusMessage status={status} statusRef={statusRef} />
      </form>
   );
}
