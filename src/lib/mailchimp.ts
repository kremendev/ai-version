/**
 * Mailchimp settings for the newsletter form.
 *
 * SETUP: in Mailchimp, open Audience → Signup forms → Embedded forms and copy
 * the values from the generated code:
 * - the form's action URL → MAILCHIMP_ACTION_URL
 * - the hidden anti-bot field name (starts with b_) → MAILCHIMP_BOT_FIELD
 * - if GDPR fields are on, the marketing permission checkbox name
 *   (looks like gdpr[12345]) → MAILCHIMP_CONSENT_FIELD
 */
export const MAILCHIMP_ACTION_URL =
   'https://YOUR-ACCOUNT.us1.list-manage.com/subscribe/post?u=YOUR_U_ID&id=YOUR_LIST_ID';

export const MAILCHIMP_BOT_FIELD = 'b_YOUR_U_ID_YOUR_LIST_ID';

export const MAILCHIMP_CONSENT_FIELD = 'gdpr[YOUR_GDPR_ID]';

/** True once the placeholder URL has been replaced with a real one. */
export function isMailchimpConfigured(actionUrl: string = MAILCHIMP_ACTION_URL): boolean {
   return !actionUrl.includes('YOUR-ACCOUNT');
}
