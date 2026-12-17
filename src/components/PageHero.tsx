import type { ReactNode } from 'react';

interface PageHeroProps {
   eyebrow: string;
   title: string;
   /** Intro paragraph under the heading */
   children?: ReactNode;
}

/** Heading block at the top of every page except Home: eyebrow, h1 and intro. */
export function PageHero({ eyebrow, title, children }: PageHeroProps) {
   return (
      <div className="page-hero container">
         <p className="eyebrow">{eyebrow}</p>
         <h1>{title}</h1>
         {children && <div className="lead">{children}</div>}
      </div>
   );
}
