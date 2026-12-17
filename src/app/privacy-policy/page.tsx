import type { Metadata } from 'next';
import { business, formatAddress } from '@/data/business';
import { PageHero } from '@/components/PageHero';
import styles from './privacy.module.css';

export const metadata: Metadata = {
   title: 'Privacy policy',
   description:
      'How Highland Wheelhouse uses the details you send through our forms and newsletter, who else handles them, and your rights under UK GDPR.',
   alternates: { canonical: '/privacy-policy/' },
};

/**
 * Privacy policy for the new site: forms through Formspree, newsletter
 * through Mailchimp, hosting on GitHub Pages and map tiles from
 * OpenStreetMap. A draft for the client to check, not legal advice.
 */
export default function PrivacyPolicyPage() {
   return (
      <>
         <PageHero eyebrow="Legal" title="Privacy policy">
            <p>
               Last updated <time dateTime="2026-12-17">17 December 2026</time>
            </p>
         </PageHero>

         <div className={`container section-tight ${styles.body}`}>
            <p className="note">
               Draft for Highland Wheelhouse to check before the site goes live. Items marked “to confirm” are business
               decisions. This page is not legal advice.
            </p>

            <h2>Who we are</h2>
            <p>
               {business.name}, {formatAddress(', ')}. We decide how your personal data is used, so we are the
               “controller” under UK data protection law (the UK GDPR and the Data Protection Act 2018). Contact us
               about anything on this page at <a href={`mailto:${business.email}`}>{business.email}</a>.
            </p>

            <h2>What we collect and why</h2>
            <ul>
               <li>
                  <strong>Enquiries:</strong> your name, email address, phone number (if you give it), what your
                  enquiry is about and your message, so we can reply. Lawful basis: our legitimate interest in
                  answering people who contact us.
               </li>
               <li>
                  <strong>Hire booking requests:</strong> your name, email address, phone number, hire date, the bikes
                  you want and any notes, so we can check availability and arrange the hire. Lawful basis: steps you
                  ask us to take before a hire agreement.
               </li>
               <li>
                  <strong>Newsletter:</strong> your email address, only if you sign up and tick the consent box.
                  Lawful basis: your consent. You can unsubscribe at any time with the link in every email, or by
                  emailing us.
               </li>
            </ul>
            <p>We don’t sell your data, and we don’t use it for anything else.</p>

            <h2>Who else handles your data</h2>
            <ul>
               <li>
                  <strong>Formspree</strong> (Formspree, Inc., USA) receives the enquiry and hire forms and emails them
                  to us.
               </li>
               <li>
                  <strong>Mailchimp</strong> (Intuit Inc., USA) stores the newsletter list and sends the emails.
               </li>
               <li>
                  <strong>GitHub Pages</strong> (GitHub, Inc., USA) hosts this website and may log visitors’ IP
                  addresses to keep the service secure.
               </li>
               <li>
                  <strong>OpenStreetMap</strong>: when the map on the Contact page loads, your browser downloads map
                  images from the OpenStreetMap Foundation’s servers, which see your IP address. No cookies are set.
               </li>
            </ul>
            <p>
               Formspree, Mailchimp and GitHub are in the USA. They protect transfers from the UK with the UK Extension
               to the EU-US Data Privacy Framework or with contract clauses approved for UK transfers, as described in
               their own privacy notices (to confirm for each provider before launch).
            </p>

            <h2>How long we keep it</h2>
            <ul>
               <li>
                  Enquiries: up to 12 months after our last contact with you (to confirm), unless they lead to a hire.
               </li>
               <li>Hire bookings: as long as we need them for our accounts (to confirm).</li>
               <li>Newsletter: until you unsubscribe.</li>
            </ul>

            <h2>Cookies</h2>
            <p>
               This website sets no cookies and uses no tracking or analytics. Fonts and photos come from this site,
               not from other companies. The “Get directions” and “Open in OpenStreetMap” buttons take you to the
               OpenStreetMap website, which has its own privacy policy.
            </p>

            <h2>Your rights</h2>
            <p>
               You can ask for a copy of your data, ask us to correct or delete it, ask us to limit or stop using it,
               object to us using it, and withdraw your consent at any time. Email us and we’ll answer within one
               month.
            </p>

            <h2>How to complain</h2>
            <p>
               Please tell us first so we can put it right. You can also complain to the Information Commissioner’s
               Office (ICO) at <a href="https://ico.org.uk/make-a-complaint/">ico.org.uk</a> or on 0303 123 1113.
            </p>
         </div>
      </>
   );
}
