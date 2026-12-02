// Real logos (copied from the dashboard: public/platforms and public/carriers).
// Carriers listed are the ones Sellio connects by API today (delivery.factory.ts AUTO_PUSH_CARRIERS).
export const PLATFORMS = [
  { name: 'YouCan', src: '/logos/platforms/youcan.png' },
  { name: 'Shopify', src: '/logos/platforms/shopify.png' },
  { name: 'WooCommerce', src: '/logos/platforms/woocommerce.png' },
];
const CARRIERS = [
  { name: 'Ozon Express', src: '/logos/carriers/ozon.png' },
  { name: 'Sendit', src: '/logos/carriers/sendit.png' },
  { name: 'Ameex', src: '/logos/carriers/ameex.png' },
  { name: 'Coliix', src: '/logos/carriers/coliix.png' },
];

export default function Marquee({ t }) {
  const items = [...PLATFORMS, ...CARRIERS];
  const row = [...items, ...items, ...items, ...items];
  return (
    <section className="marquee" aria-label={t.title}>
      <p className="marquee__title">{t.title}</p>
      <div className="marquee__viewport">
        <ul className="marquee__track">
          {row.map((l, i) => (
            <li key={i} className="logo-chip" aria-hidden={i >= items.length}>
              <img src={l.src} alt={i < items.length ? l.name : ''} width="36" height="36" loading="lazy" />
              <span>{l.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
