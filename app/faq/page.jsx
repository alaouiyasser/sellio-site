import FaqPage from '@/components/pages/FaqPage';
import { CONTENT } from '@/lib/i18n';

// Prices are read again from the API every 5 minutes (lib/prices.js REVALIDATE_S): a change in the founder admin shows here by itself.
export const revalidate = 300;

const t = CONTENT.fr.faq;
export const metadata = { title: t.meta.title, description: t.meta.description, alternates: { canonical: '/faq', languages: { fr: '/faq', ar: '/ar/faq', 'ar-MA': '/ma/faq' } } };

export default function Page() { return <FaqPage locale="fr" />; }
