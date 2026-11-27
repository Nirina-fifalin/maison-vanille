import { MAISON } from '@/lib/maison';

const SITE_URL = 'https://maison-vanille-navy.vercel.app';

/**
 * Données structurées schema.org de la boutique (type Bakery, sous-type de
 * LocalBusiness), présentes sur toutes les pages. Les valeurs reprennent
 * exactement celles affichées sur le site.
 */
const BAKERY = {
  '@context': 'https://schema.org',
  '@type': 'Bakery',
  '@id': `${SITE_URL}/#maison-vanille`,
  name: MAISON.name,
  description:
    'Pâtisserie et viennoiserie à Ankorondrano, Antananarivo. Crèmes et brioches parfumées à la vanille Bourbon de la région SAVA.',
  url: SITE_URL,
  telephone: '+261341234567',
  priceRange: '2 000 Ar – 7 500 Ar',
  servesCuisine: ['Pâtisserie', 'Viennoiserie'],
  hasMenu: `${SITE_URL}/carte`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: MAISON.address,
    addressLocality: 'Antananarivo',
    postalCode: '101',
    addressCountry: 'MG',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '06:30',
      closes: '18:30',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Sunday',
      opens: '07:00',
      closes: '13:00',
    },
  ],
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      // Contenu statique défini ci-dessus, aucune donnée saisie par un visiteur
      dangerouslySetInnerHTML={{ __html: JSON.stringify(BAKERY).replace(/</g, '\\u003c') }}
    />
  );
}
