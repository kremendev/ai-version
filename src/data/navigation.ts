/** One link in the main menu or the footer. href is relative to the site root. */
export interface NavLink {
   href: string;
   label: string;
}

/** Main menu, in the order the header shows it. */
export const mainNav: NavLink[] = [
   { href: '/bikes/', label: 'Bikes' },
   { href: '/bike-hire/', label: 'Bike hire' },
   { href: '/servicing/', label: 'Servicing' },
   { href: '/trails/', label: 'Trails' },
   { href: '/contact/', label: 'Contact' },
];

/** Extra links that only appear in the footer. */
export const legalNav: NavLink[] = [{ href: '/privacy-policy/', label: 'Privacy policy' }];
