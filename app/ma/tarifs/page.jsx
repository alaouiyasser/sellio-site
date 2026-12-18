import TarifsPage, { tarifsContent } from '@/components/pages/TarifsPage';

// Title and description carry the prices read at build time (lib/prices.js).
export async function generateMetadata() {
  const { t } = await tarifsContent('ma');
  return { title: t.meta.title, description: t.meta.description, alternates: { canonical: '/ma/tarifs' } };
}

export default function Page() { return <TarifsPage locale="ma" />; }
