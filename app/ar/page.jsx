import HomePage from '@/components/pages/HomePage';
import { CONTENT } from '@/lib/i18n';

const m = CONTENT.ar.meta;
export const metadata = { title: m.title, description: m.description, alternates: { canonical: '/ar' } };

export default function Page() { return <HomePage locale="ar" />; }
