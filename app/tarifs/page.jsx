import TarifsPage from '@/components/pages/TarifsPage';
import { CONTENT } from '@/lib/i18n';

const t = CONTENT.fr.tarifs;
export const metadata = { title: t.meta.title, description: t.meta.description, alternates: { canonical: '/tarifs', languages: { fr: '/tarifs', ar: '/ar/tarifs', 'ar-MA': '/ma/tarifs' } } };

export default function Page() { return <TarifsPage locale="fr" />; }
