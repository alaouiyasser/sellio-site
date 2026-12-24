import './globals.css';
import { FONT_CLASSES } from './fonts';
import MetaPixel from '../components/MetaPixel';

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
    <html lang="fr" className={FONT_CLASSES}>
      <body>
        {children}
        <MetaPixel />
      </body>
    </html>
  );
}
