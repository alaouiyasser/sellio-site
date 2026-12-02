import HomePage from '@/components/pages/HomePage';

export const metadata = { alternates: { canonical: '/', languages: { fr: '/', ar: '/ar', 'ar-MA': '/ma' } } };

export default function Home() { return <HomePage locale="fr" />; }
