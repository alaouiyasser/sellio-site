import { confidentialite } from '@/lib/content/fr-legal';
import LegalDoc from '@/components/LegalDoc';

export const metadata = { title: confidentialite.meta.title, description: confidentialite.meta.description, alternates: { canonical: '/confidentialite' } };

export default function Confidentialite() { return <LegalDoc doc={confidentialite} />; }
