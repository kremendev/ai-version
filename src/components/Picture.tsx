import type { ImageSize } from '@/types/content';
import { asset } from '@/lib/asset';

interface PictureProps {
   /** File name without width and extension, e.g. "hero-forest-trail" */
   name: string;
   alt: string;
   desktop: ImageSize;
   /** Smaller desktop widths that also exist as files, e.g. [720] */
   widths?: readonly number[];
   /** How wide the photo shows on screen, so the browser can pick a width from `widths` */
   sizes?: string;
   /** A separate crop for phones (screens up to 767px) */
   phone?: ImageSize;
   /** true for the main photo at the top of a page: loads first, never lazily */
   priority?: boolean;
   className?: string;
}

/**
 * Responsive photo. Browsers pick AVIF when they can and fall back to WebP;
 * phones get their own crop when one exists, and wider screens pick the
 * smallest width that is still sharp. width and height stop the page jumping
 * while the photo loads.
 */
export function Picture({ name, alt, desktop, widths = [], sizes, phone, priority = false, className }: PictureProps) {
   // With extra widths, HTML wants every source in the picture to use width descriptors ("720w")
   // with a sizes hint. Without them, each source is just one plain file.
   const responsive = widths.length > 0;
   const desktopSizes = responsive ? (sizes ?? '100vw') : undefined;
   /** One format's desktop files: "file-720w.avif 720w, file-1379w.avif 1379w", or just the file. */
   const desktopSrcSet = (format: 'avif' | 'webp') =>
      responsive
         ? [...widths, desktop.width]
              .map((width) => `${asset(`/images/desktop/${name}-${width}w.${format}`)} ${width}w`)
              .join(', ')
         : asset(`/images/desktop/${name}-${desktop.width}w.${format}`);
   const phonePath = phone ? asset(`/images/phone/${name}-${phone.width}w`) : null;
   /** The phone file; in a responsive picture sizes equal to its own width keeps it at 1x, as before. */
   const phoneSrcSet = (format: 'avif' | 'webp') =>
      responsive && phone ? `${phonePath}.${format} ${phone.width}w` : `${phonePath}.${format}`;
   const phoneSizes = responsive && phone ? `${phone.width}px` : undefined;

   return (
      <picture className={className}>
         {phonePath && phone && (
            <>
               <source
                  media="(max-width: 767px)"
                  type="image/avif"
                  srcSet={phoneSrcSet('avif')}
                  sizes={phoneSizes}
                  width={phone.width}
                  height={phone.height}
               />
               <source
                  media="(max-width: 767px)"
                  type="image/webp"
                  srcSet={phoneSrcSet('webp')}
                  sizes={phoneSizes}
                  width={phone.width}
                  height={phone.height}
               />
            </>
         )}
         <source type="image/avif" srcSet={desktopSrcSet('avif')} sizes={desktopSizes} />
         {/* A plain <img> on purpose: the site is static, so next/image can't resize at request time */}
         <img
            src={asset(`/images/desktop/${name}-${desktop.width}w.webp`)}
            srcSet={responsive ? desktopSrcSet('webp') : undefined}
            sizes={desktopSizes}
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
