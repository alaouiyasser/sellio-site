const BASE = 'https://sellioagency.com';
export default function sitemap() {
  return ['', '/tarifs', '/faq', '/securite', '/cgu', '/confidentialite'].map((p) => ({ url: `${BASE}${p}`, lastModified: new Date('2026-12-02') }));
}
