/**
 * Adds the GitHub Pages base path (/ai-version) to a file in public/.
 * next/link adds it to page links by itself, but plain <img>, <source> and
 * <a href> tags that point at files do not.
 *
 * @example asset('/images/gallery/trail-map.svg') // '/ai-version/images/gallery/trail-map.svg'
 */
export function asset(path: string): string {
   return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`;
}
