import type { ImageSize } from '@/types/content';
import { asset } from '@/lib/asset';

interface PictureProps {
   /** File name without width and extension, e.g. "hero-forest-trail" */
   name: string;
   alt: string;
   desktop: ImageSize;
   /** A separate crop for phones (screens up to 767px) */
   phone?: ImageSize;
   /** true for the main photo at the top of a page: loads first, never lazily */
   priority?: boolean;
   className?: string;
   /** Photo folder inside public/images when it isn't desktop/ and phone/ */
   folder?: string;
}

/**
 * Responsive photo. Browsers pick AVIF when they can and fall back to WebP;
 * phones get their own smaller crop when one exists. width and height stop
 * the page jumping while the photo loads.
 */
export function Picture({ name, alt, desktop, phone, priority = false, className, folder }: PictureProps) {
   const desktopPath = folder ? `/images/${folder}/${name}-${desktop.width}w` : `/images/desktop/${name}-${desktop.width}w`;
   const phonePath = phone ? `/images/phone/${name}-${phone.width}w` : null;

   return (
      <picture className={className}>
         {phonePath && phone && (
            <>
               <source
                  media="(max-width: 767px)"
                  type="image/avif"
                  srcSet={asset(`${phonePath}.avif`)}
                  width={phone.width}
                  height={phone.height}
               />
               <source
                  media="(max-width: 767px)"
                  type="image/webp"
                  srcSet={asset(`${phonePath}.webp`)}
                  width={phone.width}
                  height={phone.height}
               />
            </>
         )}
         <source type="image/avif" srcSet={asset(`${desktopPath}.avif`)} />
         {/* A plain <img> on purpose: the site is static, so next/image can't resize at request time */}
         <img
            src={asset(`${desktopPath}.webp`)}
            alt={alt}
            width={desktop.width}
            height={desktop.height}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            decoding="async"
         />
      </picture>
   );
}
