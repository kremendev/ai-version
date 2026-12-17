import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { SITE_URL, business } from '@/data/business';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { MobileActionBar } from '@/components/MobileActionBar';
import './globals.css';

/* Brand fonts, served from this site (no requests to Google). next/font
   preloads them and sizes the fallback font to match, so text doesn't jump. */
const poppins = localFont({
   src: [
      { path: '../fonts/poppins-500.woff2', weight: '500', style: 'normal' },
      { path: '../fonts/poppins-600.woff2', weight: '600', style: 'normal' },
      { path: '../fonts/poppins-700.woff2', weight: '700', style: 'normal' },
   ],
   variable: '--font-poppins',
   display: 'swap',
});

const openSauce = localFont({
   src: [
      { path: '../fonts/open-sauce-sans-400.woff', weight: '400', style: 'normal' },
      { path: '../fonts/open-sauce-sans-600.woff2', weight: '600', style: 'normal' },
   ],
   variable: '--font-open-sauce',
   display: 'swap',
});

/** Defaults for every page. Each page sets its own title and description. */
export const metadata: Metadata = {
   metadataBase: new URL(`${SITE_URL}/`),
   title: {
      default: `${business.name}: bike hire, sales and servicing in the Highlands`,
      template: `%s | ${business.name}`,
   },
   description:
      'Bike hire from £18, servicing from £30 and bikes on offer, at the trailhead in Wilderness Forest, Fort Coe. Open 7 days.',
   openGraph: {
      type: 'website',
      locale: 'en_GB',
      siteName: business.name,
      images: [
         {
            url: '/images/desktop/hero-forest-trail-1379w.webp',
            width: 1379,
            height: 1034,
            alt: 'A rider on a forest trail',
         },
      ],
   },
};

export const viewport: Viewport = {
   themeColor: '#2e574b',
};

/**
 * Shell shared by every page: skip link, header, the page itself in <main>,
 * footer, and the quick-action bar on phones.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
   return (
      <html lang="en-GB" className={`${poppins.variable} ${openSauce.variable}`}>
         <body>
            <a className="skip-link" href="#main">
               Skip to main content
            </a>
            <SiteHeader />
            <main id="main" tabIndex={-1}>
               {children}
            </main>
            <SiteFooter />
            <MobileActionBar />
         </body>
      </html>
   );
}
