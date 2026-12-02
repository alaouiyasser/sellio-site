import { cgu } from '@/lib/content/fr-legal';
import LegalDoc from '@/components/LegalDoc';

export const metadata = { title: cgu.meta.title, description: cgu.meta.description, alternates: { canonical: '/cgu' } };

export default function Cgu() { return <LegalDoc doc={cgu} />; }
