import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/data/business';
import { legalNav, mainNav } from '@/data/navigation';

// Built once into out/sitemap.xml (a static export has no server)
export const dynamic = 'force-static';

/** Lists every page for search engines, with full addresses. */
export default function sitemap(): MetadataRoute.Sitemap {
   const paths = ['/', ...mainNav.map((link) => link.href), ...legalNav.map((link) => link.href)];
   return paths.map((path) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: path === '/bikes/' ? 'monthly' : 'yearly',
      priority: path === '/' ? 1 : 0.7,
   }));
}
