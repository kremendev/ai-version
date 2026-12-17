import Link from 'next/link';
import { business, formatAddress } from '@/data/business';
import { legalNav, mainNav } from '@/data/navigation';
import { logos } from '@/data/images';
import { HoursList } from '@/components/HoursList';
import { OpenStatus } from '@/components/OpenStatus';
import { Picture } from '@/components/Picture';
import { NewsletterForm } from '@/components/forms/NewsletterForm';
import styles from './SiteFooter.module.css';

/**
 * Dark footer on every page: contact details, opening hours, every page
 * link (so the site is still easy to get around with JavaScript off),
 * the newsletter sign-up and the privacy policy link.
 */
export function SiteFooter() {
   const year = new Date().getFullYear();

   return (
      <footer className={`section-dark ${styles.footer}`}>
         <div className={`container ${styles.grid}`}>
            <section className={styles.brand} aria-labelledby="footer-visit">
               <Picture
                  name={logos.white.name}
                  alt="Highland Wheelhouse"
                  desktop={logos.white.desktop}
                  widths={logos.white.widths}
                  sizes="200px"
                  phone={logos.white.phone}
                  className={styles.logo}
               />
               <h2 id="footer-visit" className={styles.heading}>
                  Visit us
               </h2>
               <address className={styles.address}>
                  {formatAddress(', ')}
                  <br />
                  <a href={business.phone.href}>{business.phone.display}</a>
                  <br />
                  <a href={`mailto:${business.email}`}>{business.email}</a>
               </address>
            </section>

            <section aria-labelledby="footer-hours">
               <h2 id="footer-hours" className={styles.heading}>
                  Opening hours
               </h2>
               <OpenStatus onDark />
               <HoursList onDark />
            </section>

            <nav id="footer-nav" aria-labelledby="footer-pages">
               <h2 id="footer-pages" className={styles.heading}>
                  Pages
               </h2>
               <ul className={styles.links}>
                  <li>
                     <Link href="/">Home</Link>
                  </li>
                  {[...mainNav, ...legalNav].map((link) => (
                     <li key={link.href}>
                        <Link href={link.href}>{link.label}</Link>
                     </li>
                  ))}
               </ul>
            </nav>

            <section aria-labelledby="footer-newsletter" className={styles.newsletter}>
               <h2 id="footer-newsletter" className={styles.heading}>
                  Newsletter
               </h2>
               <p className={styles.intro}>Trail news, new bikes and offers by email.</p>
               <NewsletterForm />
            </section>
         </div>

         <div className={`container ${styles.bottom}`}>
            <p>
               © {year} {business.name}
            </p>
            <p>
               <Link href="/privacy-policy/">Privacy policy</Link>. This site uses no cookies.
            </p>
         </div>
      </footer>
   );
}
