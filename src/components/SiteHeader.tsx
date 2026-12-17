'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, type KeyboardEvent } from 'react';
import { mainNav } from '@/data/navigation';
import { logos } from '@/data/images';
import { Picture } from '@/components/Picture';
import styles from './SiteHeader.module.css';

/** Removes a trailing slash so "/bikes/" and "/bikes" match. */
function normalise(path: string): string {
   return path.length > 1 ? path.replace(/\/$/, '') : path;
}

/**
 * Sticky site header: logo, main menu and the "Book a bike" button.
 * On phones the menu sits behind a Menu button (a disclosure: the button
 * says whether it's open, and Escape closes it). On wider screens the
 * links are always shown. aria-current marks the page you're on.
 */
export function SiteHeader() {
   const pathname = normalise(usePathname() ?? '/');
   const [open, setOpen] = useState(false);

   /** Closes the phone menu with Escape and puts focus back on the button. */
   function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
      if (event.key === 'Escape' && open) {
         setOpen(false);
         document.getElementById('menu-button')?.focus();
      }
   }

   return (
      <header className={styles.header} onKeyDown={handleKeyDown}>
         <div className={`container ${styles.bar}`}>
            <Link href="/" className={styles.logo} onClick={() => setOpen(false)}>
               <Picture
                  name={logos.colour.name}
                  alt="Highland Wheelhouse home"
                  desktop={logos.colour.desktop}
                  widths={logos.colour.widths}
                  sizes="171px"
                  phone={logos.colour.phone}
                  priority
               />
            </Link>

            <button
               id="menu-button"
               type="button"
               className={styles.menuButton}
               aria-expanded={open}
               aria-controls="site-menu"
               onClick={() => setOpen((isOpen) => !isOpen)}
            >
               <span className={styles.menuIcon} data-open={open} aria-hidden="true" />
               Menu
            </button>

            <nav id="site-menu" aria-label="Main" className={styles.nav} data-open={open}>
               <ul className={styles.links}>
                  {mainNav.map((link) => {
                     const isCurrent = normalise(link.href) === pathname;
                     return (
                        <li key={link.href}>
                           <Link
                              href={link.href}
                              className={styles.link}
                              aria-current={isCurrent ? 'page' : undefined}
                              onClick={() => setOpen(false)}
                           >
                              {link.label}
                           </Link>
                        </li>
                     );
                  })}
               </ul>
               <Link
                  href="/bike-hire/#booking"
                  className={`button button-primary ${styles.cta}`}
                  onClick={() => setOpen(false)}
               >
                  Book a bike
               </Link>
            </nav>
         </div>
      </header>
   );
}
