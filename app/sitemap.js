const BASE = 'https://www.sellioagency.com';
export default function sitemap() {
  return ['', '/tarifs', '/faq', '/securite', '/cgu', '/confidentialite', '/ar', '/ar/tarifs', '/ar/faq', '/ma', '/ma/tarifs', '/ma/faq'].map((p) => ({ url: `${BASE}${p}`, lastModified: new Date('2026-12-02') }));
}
