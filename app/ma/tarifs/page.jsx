import TarifsPage from '@/components/pages/TarifsPage';
import { CONTENT } from '@/lib/i18n';

const t = CONTENT.ma.tarifs;
export const metadata = { title: t.meta.title, description: t.meta.description, alternates: { canonical: '/ma/tarifs' } };

export default function Page() { return <TarifsPage locale="ma" />; }
