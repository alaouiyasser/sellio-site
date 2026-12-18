import { CONTENT } from '@/lib/i18n';
import PageShell, { PageHead } from '../PageShell';
import FaqList from '../FaqList';
import Icon from '../Icon';
import { SUPPORT_WA } from '@/lib/site';
import { getPrices, priceTokens, fillPrices } from '@/lib/prices';

export default async function FaqPage({ locale = 'fr' }) {
  // Billing answers carry the prices read at build time (lib/prices.js).
  const t = fillPrices(CONTENT[locale].faq, priceTokens(await getPrices(), locale === 'ar' ? 'درهم' : 'DH'));
  // FAQPage structured data, from the same texts as the page.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: t.groups.flatMap((g) => g.items.map((it) => ({
      '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a },
    }))),
  };
  return (
    <PageShell locale={locale} path="/faq">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHead eyebrow={t.eyebrow} title={t.title} sub={t.sub} small />
      <section className="section section--top0">
        <div className="container container--narrow">
          <FaqList groups={t.groups} />
          <div className="card faq__more">
            <div>
              <h3>{t.more.title}</h3>
              <p>{t.more.text}</p>
            </div>
            <a href={SUPPORT_WA} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
              <Icon name="message" size={18} /> {t.more.cta}
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
