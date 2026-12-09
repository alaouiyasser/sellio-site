import { Poppins, Inter, Cairo } from 'next/font/google';
import './globals.css';
import MetaPixel from '../components/MetaPixel';

const poppins = Poppins({ subsets: ['latin'], weight: ['500', '600', '700', '800'], variable: '--font-poppins', display: 'swap' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const cairo = Cairo({ subsets: ['arabic', 'latin'], weight: ['400', '600', '700', '800'], variable: '--font-arabic', display: 'swap' });

export const metadata = {
  metadataBase: new URL('https://www.sellioagency.com'),
  title: 'Sellio | Confirmation COD automatique sur WhatsApp',
  description:
    'Sellio confirme chaque commande COD sur WhatsApp en Darija, français ou arabe, l’envoie à votre transporteur et suit le colis jusqu’à la livraison.',
  openGraph: {
    title: 'Sellio | Confirmation COD automatique sur WhatsApp',
    description: 'Vos commandes confirmées, suivies et livrées. Sans un seul appel.',
    url: 'https://www.sellioagency.com',
    siteName: 'Sellio',
    locale: 'fr_MA',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport = { themeColor: '#1800AD' };

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${poppins.variable} ${inter.variable} ${cairo.variable}`}>
      <body>
        {children}
        <MetaPixel />
      </body>
    </html>
  );
}
