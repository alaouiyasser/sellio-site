import TarifsPage, { tarifsContent } from '@/components/pages/TarifsPage';

// Title and description carry the prices read at build time (lib/prices.js).
export async function generateMetadata() {
  const { t } = await tarifsContent('fr');
  return { title: t.meta.title, description: t.meta.description, alternates: { canonical: '/tarifs', languages: { fr: '/tarifs', ar: '/ar/tarifs', 'ar-MA': '/ma/tarifs' } } };
}

export default function Page() { return <TarifsPage locale="fr" />; }
