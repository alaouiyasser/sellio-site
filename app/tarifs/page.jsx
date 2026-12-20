import TarifsPage, { tarifsContent } from '@/components/pages/TarifsPage';

// Prices are read again from the API every 5 minutes (lib/prices.js REVALIDATE_S): a change in the founder admin shows here by itself.
export const revalidate = 300;

// Title and description carry the prices read at build time (lib/prices.js).
export async function generateMetadata() {
  const { t } = await tarifsContent('fr');
  return { title: t.meta.title, description: t.meta.description, alternates: { canonical: '/tarifs', languages: { fr: '/tarifs', ar: '/ar/tarifs', 'ar-MA': '/ma/tarifs' } } };
}

export default function Page() { return <TarifsPage locale="fr" />; }
