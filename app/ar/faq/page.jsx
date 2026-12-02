import FaqPage from '@/components/pages/FaqPage';
import { CONTENT } from '@/lib/i18n';

const t = CONTENT.ar.faq;
export const metadata = { title: t.meta.title, description: t.meta.description, alternates: { canonical: '/ar/faq' } };

export default function Page() { return <FaqPage locale="ar" />; }
