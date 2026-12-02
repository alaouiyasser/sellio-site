import FaqPage from '@/components/pages/FaqPage';
import { CONTENT } from '@/lib/i18n';

const t = CONTENT.fr.faq;
export const metadata = { title: t.meta.title, description: t.meta.description, alternates: { canonical: '/faq', languages: { fr: '/faq', ar: '/ar/faq', 'ar-MA': '/ma/faq' } } };

export default function Page() { return <FaqPage locale="fr" />; }
