/**
 * Form checks shared by the enquiry, hire booking and newsletter forms.
 * The HTML attributes (required, type="email", min, max) do the same checks
 * when JavaScript is off; these functions give clearer messages when it's on.
 * Every function returns an error message, or undefined when the value is fine.
 */

/** Field name → error message. Only fields with a problem are present. */
export type FieldErrors<Field extends string = string> = Partial<Record<Field, string>>;

/** Something@something.something, with no spaces. Kept loose on purpose. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Longest text we accept in a message box. */
export const MAX_MESSAGE_LENGTH = 2000;

/** Checks that a field has something in it other than spaces. */
export function checkRequired(value: string, message: string): string | undefined {
   return value.trim() === '' ? message : undefined;
}

/** Checks an email address that the visitor has to give. */
export function checkEmail(value: string): string | undefined {
   if (value.trim() === '') return 'Enter your email address.';
   if (!EMAIL_PATTERN.test(value.trim())) {
      return 'Enter an email address in the right format, like name@example.com.';
   }
   return undefined;
}

/**
 * Checks a phone number. Spaces, dashes and brackets are allowed; it must
 * have 10 to 15 digits, with an optional + at the start.
 */
export function checkPhone(value: string, required: boolean): string | undefined {
   const trimmed = value.trim();
   if (trimmed === '') return required ? 'Enter your phone number.' : undefined;
   const compact = trimmed.replace(/[\s()-]/g, '');
   if (!/^\+?\d{10,15}$/.test(compact)) {
      return 'Enter a phone number with 10 to 15 digits, like 01234 567890.';
   }
   return undefined;
}

/** Checks a text box isn't longer than the limit. */
export function checkMaxLength(value: string, max: number, label: string): string | undefined {
   return value.length > max ? `${label} must be ${max} characters or fewer.` : undefined;
}

/**
 * Checks a hire date in YYYY-MM-DD form: it must be today or later, and no
 * more than 180 days ahead. ISO dates compare correctly as plain strings.
 */
export function checkHireDate(value: string, today: string, lastDay: string): string | undefined {
   if (value === '') return 'Choose the date you want to hire the bikes.';
   if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return 'Enter the date as day, month and year.';
   if (value < today) return 'The hire date must be today or in the future.';
   if (value > lastDay) return 'We take hire requests up to 6 months ahead.';
   return undefined;
}

/** Checks a whole number is in range, e.g. how many bikes to hire. */
export function checkWholeNumber(value: string, min: number, max: number, label: string): string | undefined {
   const number = Number(value);
   if (value.trim() === '' || !Number.isInteger(number) || number < min || number > max) {
      return `${label} must be a whole number from ${min} to ${max}.`;
   }
   return undefined;
}

/** Today's date in the UK as YYYY-MM-DD, plus a number of days. */
export function ukDate(daysAhead = 0, now: Date = new Date()): string {
   const shifted = new Date(now.getTime() + daysAhead * 24 * 60 * 60 * 1000);
   // en-CA formats dates as YYYY-MM-DD
   return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(shifted);
}

/** Reads a text field from FormData as a string ('' when missing). */
export function readText(data: FormData, name: string): string {
   const value = data.get(name);
   return typeof value === 'string' ? value : '';
}
