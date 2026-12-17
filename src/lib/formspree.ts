/**
 * Formspree receives the enquiry and hire booking forms and emails them to
 * the shop, so the site needs no server of its own.
 *
 * SETUP: create a form at https://formspree.io, then replace YOUR_FORM_ID
 * below with its ID (the part after /f/ in the form's endpoint).
 */
export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';

/** True once the placeholder above has been replaced with a real form ID. */
export function isFormspreeConfigured(endpoint: string = FORMSPREE_ENDPOINT): boolean {
   return !endpoint.includes('YOUR_FORM_ID');
}

/** What happened when a form was sent. */
export type SendResult = { ok: true } | { ok: false; message: string };

/** Formspree's JSON reply when it rejects a submission. */
interface FormspreeErrorReply {
   errors?: { message?: string }[];
}

/**
 * Sends a form to Formspree in the background (no page reload). Asking for
 * JSON makes Formspree reply with a status instead of its own thank-you page.
 */
export async function sendToFormspree(form: HTMLFormElement): Promise<SendResult> {
   if (!isFormspreeConfigured()) {
      return {
         ok: false,
         message:
            'This form isn’t connected yet, so nothing was sent. Please call or email us instead.',
      };
   }

   try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
         method: 'POST',
         body: new FormData(form),
         headers: { Accept: 'application/json' },
      });
      if (response.ok) return { ok: true };

      const reply = (await response.json().catch(() => null)) as FormspreeErrorReply | null;
      const details = reply?.errors?.map((error) => error.message).filter(Boolean).join(' ');
      return {
         ok: false,
         message: details || 'Sorry, your message couldn’t be sent. Please try again, or call or email us.',
      };
   } catch {
      return {
         ok: false,
         message: 'Sorry, we couldn’t reach the server. Check your connection and try again.',
      };
   }
}
