import type { Metadata } from 'next';
import Link from 'next/link';
import { images } from '@/data/images';
import { mainNav } from '@/data/navigation';
import { Picture } from '@/components/Picture';

export const metadata: Metadata = {
   title: 'Page not found',
   description: 'This page doesn’t exist. Find bike hire, servicing, bikes on offer and trails from the links here.',
};

/**
 * 404 page. Next.js saves it as out/404.html, which GitHub Pages shows for
 * any missing address. Its links include the base path, so they work at
 * any depth (the old site's 404 broke on nested addresses).
 */
export default function NotFound() {
   return (
      <section className="section">
         <div className="container split">
            <div className="stack">
               <p className="eyebrow">Error 404</p>
               <h1>Lost on the trail?</h1>
               <p className="lead">We can’t find that page. It may have moved, or the address may be wrong.</p>
               <ul className="check-list">
                  <li>
                     <Link href="/">Home page</Link>
                  </li>
                  {mainNav.map((link) => (
                     <li key={link.href}>
                        <Link href={link.href}>{link.label}</Link>
                     </li>
                  ))}
               </ul>
            </div>
            <Picture {...images.riderMeadow} className="rounded-photo" />
         </div>
      </section>
   );
}
