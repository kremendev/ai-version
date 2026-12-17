const poundsFormatter = new Intl.NumberFormat('en-GB', {
   style: 'currency',
   currency: 'GBP',
   maximumFractionDigits: 0,
});

/** Formats whole pounds for display, e.g. 1099 → "£1,099". */
export function formatPrice(pounds: number): string {
   return poundsFormatter.format(pounds);
}
