'use client';

import { useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { galleryPhotos } from '@/data/trails';
import { asset } from '@/lib/asset';
import styles from './TrailGallery.module.css';

/** Paths to a gallery photo's files at a given width, e.g. trail-red-640w. */
function photoPath(name: string, width: number, format: 'avif' | 'webp'): string {
   return asset(`/images/gallery/${name}-${width}w.${format}`);
}

/**
 * Trail photo gallery. Thumbnails are links to the full-size photos, so
 * they still work with JavaScript off. With JavaScript, a link opens the
 * photo in a native <dialog>: it keeps focus inside, Escape closes it,
 * the arrow keys and buttons move between photos, and focus goes back to
 * the thumbnail you came from.
 */
export function TrailGallery() {
   const dialogRef = useRef<HTMLDialogElement>(null);
   const openerRef = useRef<HTMLElement | null>(null);
   const [index, setIndex] = useState(0);
   const photo = galleryPhotos[index];
   const total = galleryPhotos.length;

   /** Opens the dialog at one photo instead of following the link. */
   function openAt(event: MouseEvent<HTMLAnchorElement>, photoIndex: number) {
      event.preventDefault();
      openerRef.current = event.currentTarget;
      setIndex(photoIndex);
      dialogRef.current?.showModal();
   }

   /** Moves to the next (1) or previous (-1) photo, wrapping round. */
   function step(direction: 1 | -1) {
      setIndex((current) => (current + direction + total) % total);
   }

   /** Left and right arrow keys move between photos while the dialog is open. */
   function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
   }

   /** Puts focus back on the thumbnail that opened the dialog. */
   function handleClose() {
      openerRef.current?.focus();
   }

   /** Clicking the dark backdrop (outside the photo panel) closes the dialog. */
   function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
      if (event.target === dialogRef.current) dialogRef.current.close();
   }

   return (
      <>
         <ul className={styles.grid}>
            {galleryPhotos.map((item, photoIndex) => (
               <li key={item.name}>
                  <a
                     className={styles.thumb}
                     href={photoPath(item.name, item.full.width, 'webp')}
                     onClick={(event) => openAt(event, photoIndex)}
                  >
                     <picture>
                        <source type="image/avif" srcSet={photoPath(item.name, item.thumb.width, 'avif')} />
                        <img
                           src={photoPath(item.name, item.thumb.width, 'webp')}
                           alt={item.alt}
                           width={item.thumb.width}
                           height={item.thumb.height}
                           loading="lazy"
                           decoding="async"
                        />
                     </picture>
                     <span className={styles.caption}>{item.caption}</span>
                  </a>
               </li>
            ))}
         </ul>

         <dialog
            ref={dialogRef}
            className={styles.dialog}
            aria-labelledby="gallery-title"
            onKeyDown={handleKeyDown}
            onClose={handleClose}
            onClick={handleBackdropClick}
         >
            {photo && (
               <div className={styles.panel}>
                  <div className={styles.bar}>
                     <h2 id="gallery-title" className={styles.title}>
                        Trail photos <span className={styles.counter}>{index + 1} of {total}</span>
                     </h2>
                     <form method="dialog">
                        <button type="submit" className={styles.close}>
                           Close<span className="visually-hidden"> photo viewer</span>
                        </button>
                     </form>
                  </div>
                  <figure className={styles.figure}>
                     <picture>
                        <source type="image/avif" srcSet={photoPath(photo.name, photo.full.width, 'avif')} />
                        <img
                           src={photoPath(photo.name, photo.full.width, 'webp')}
                           alt={photo.alt}
                           width={photo.full.width}
                           height={photo.full.height}
                        />
                     </picture>
                     <figcaption aria-live="polite">{photo.caption}</figcaption>
                  </figure>
                  <div className={styles.nav}>
                     <button type="button" className="button button-outline" onClick={() => step(-1)}>
                        Previous<span className="visually-hidden"> photo</span>
                     </button>
                     <button type="button" className="button button-outline" onClick={() => step(1)}>
                        Next<span className="visually-hidden"> photo</span>
                     </button>
                  </div>
               </div>
            )}
         </dialog>
      </>
   );
}
